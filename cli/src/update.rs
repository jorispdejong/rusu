use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicU32, Ordering};

use crate::error::Error;
use crate::sha256;
use crate::source;
use crate::version::Version;

pub const HOME: &str = "https://github.com/jorispdejong/rusu";

static RUNS: AtomicU32 = AtomicU32::new(0);

pub struct Plan {
    pub source: String,
    pub download_base: String,
    pub target: PathBuf,
    pub current: Version,
}

pub fn run(args: &[String]) -> Result<String, Error> {
    if !args.is_empty() {
        return Err(Error::Usage("usage: rusu update".to_string()));
    }
    let target = std::env::current_exe().map_err(|cause| Error::Io("the path of this command".to_string(), cause.to_string()))?;
    let current = Version::parse(crate::binary_version()).unwrap_or(Version { major: 0, minor: 0, patch: 0 });
    execute(&Plan {
        source: HOME.to_string(),
        download_base: format!("{HOME}/releases/download"),
        target,
        current,
    })
}

pub fn execute(plan: &Plan) -> Result<String, Error> {
    remove_leftover(&plan.target);
    let newest = source::newest(&plan.source)?;
    if newest <= plan.current {
        return Ok(format!("up to date: {}", plan.current));
    }
    let folder = std::env::temp_dir().join(format!("rusu-update-{}-{}", std::process::id(), RUNS.fetch_add(1, Ordering::SeqCst)));
    let result = fetch_and_replace(plan, newest, &folder);
    let _ = std::fs::remove_dir_all(&folder);
    result.map(|()| format!("updated: {} -> {newest}", plan.current))
}

pub fn archive_name() -> String {
    let system = match std::env::consts::OS {
        "macos" => "darwin",
        other => other,
    };
    let chip = match std::env::consts::ARCH {
        "x86_64" => "amd64",
        "aarch64" => "arm64",
        other => other,
    };
    format!("rusu_{system}_{chip}.tar.gz")
}

pub fn binary_name() -> &'static str {
    if cfg!(windows) {
        "rusu.exe"
    } else {
        "rusu"
    }
}

fn fetch_and_replace(plan: &Plan, newest: Version, folder: &Path) -> Result<(), Error> {
    let shown = folder.display().to_string();
    std::fs::create_dir_all(folder).map_err(|cause| Error::Io(shown.clone(), cause.to_string()))?;
    let archive = archive_name();
    let release = format!("{}/{}", plan.download_base, newest.tag());
    download(folder, &format!("{release}/{archive}"), &archive)?;
    download(folder, &format!("{release}/checksums.txt"), "checksums.txt")?;
    let listing = std::fs::read_to_string(folder.join("checksums.txt")).map_err(|cause| Error::Io(shown.clone(), cause.to_string()))?;
    let expected = expected_checksum(&listing, &archive).ok_or_else(|| Error::Update(format!("checksums.txt of {newest} does not list {archive}")))?;
    let bytes = std::fs::read(folder.join(&archive)).map_err(|cause| Error::Io(shown.clone(), cause.to_string()))?;
    let actual = sha256::hex(&bytes);
    if actual != expected {
        return Err(Error::Update(format!("{archive} of {newest} has the checksum {actual}, and checksums.txt lists {expected}")));
    }
    tool(folder, "tar", &["-xzf", &archive])?;
    let fresh = folder.join(binary_name());
    if !fresh.is_file() {
        return Err(Error::Update(format!("{archive} of {newest} holds no {}", binary_name())));
    }
    replace(&plan.target, &fresh)
}

pub fn expected_checksum(listing: &str, archive: &str) -> Option<String> {
    listing.lines().find_map(|line| {
        let mut parts = line.split_whitespace();
        let checksum = parts.next()?;
        let name = parts.next()?.trim_start_matches('*');
        (name == archive).then(|| checksum.to_lowercase())
    })
}

fn download(folder: &Path, address: &str, name: &str) -> Result<(), Error> {
    tool(folder, "curl", &["--fail", "--silent", "--show-error", "--location", "--output", name, address])
}

fn tool(folder: &Path, program: &str, args: &[&str]) -> Result<(), Error> {
    let output = Command::new(program)
        .current_dir(folder)
        .args(args)
        .output()
        .map_err(|cause| Error::Update(format!("`{program}` could not start: {cause}")))?;
    if output.status.success() {
        Ok(())
    } else {
        Err(Error::Update(format!("`{program}` failed: {}", String::from_utf8_lossy(&output.stderr).trim())))
    }
}

fn leftover(target: &Path) -> PathBuf {
    let mut name = target.file_name().map(|name| name.to_os_string()).unwrap_or_default();
    name.push(".old");
    target.with_file_name(name)
}

fn remove_leftover(target: &Path) {
    let _ = std::fs::remove_file(leftover(target));
}

pub fn replace(target: &Path, fresh: &Path) -> Result<(), Error> {
    let shown = target.display().to_string();
    let io = |cause: std::io::Error| Error::Io(shown.clone(), cause.to_string());
    let mut staged_name = target.file_name().map(|name| name.to_os_string()).unwrap_or_default();
    staged_name.push(".new");
    let staged = target.with_file_name(staged_name);
    std::fs::copy(fresh, &staged).map_err(io)?;
    let old = leftover(target);
    let _ = std::fs::remove_file(&old);
    if target.exists() {
        std::fs::rename(target, &old).map_err(io)?;
    }
    if let Err(cause) = std::fs::rename(&staged, target) {
        let _ = std::fs::rename(&old, target);
        let _ = std::fs::remove_file(&staged);
        return Err(io(cause));
    }
    let _ = std::fs::remove_file(&old);
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::{archive_name, expected_checksum};

    #[test]
    fn finds_the_line_of_one_archive() {
        let listing = "AAAA  rusu_linux_amd64.tar.gz\nbbbb *rusu_windows_amd64.tar.gz\ncccc  rusu_windows_amd64.tar.gz.sig\n";
        assert_eq!(expected_checksum(listing, "rusu_linux_amd64.tar.gz"), Some("aaaa".to_string()));
        assert_eq!(expected_checksum(listing, "rusu_windows_amd64.tar.gz"), Some("bbbb".to_string()));
        assert_eq!(expected_checksum(listing, "rusu_darwin_arm64.tar.gz"), None);
    }

    #[test]
    fn names_the_archive_as_a_release_does() {
        let name = archive_name();
        assert!(name.starts_with("rusu_") && name.ends_with(".tar.gz"));
        assert!(["windows", "darwin", "linux"].iter().any(|system| name.contains(system)));
        assert!(name.contains("amd64") || name.contains("arm64"));
    }
}
