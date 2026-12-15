use std::path::Path;
use std::process::Command;

use crate::error::Error;
use crate::version::Version;

pub fn versions(source: &str) -> Result<Vec<Version>, Error> {
    let output = Command::new("git")
        .args(["ls-remote", "--tags", "--refs", "--", source])
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .map_err(|cause| Error::Git(cause.to_string()))?;
    if !output.status.success() {
        return Err(Error::Git(String::from_utf8_lossy(&output.stderr).trim().to_string()));
    }
    let mut found = parse_tags(&String::from_utf8_lossy(&output.stdout));
    found.sort();
    Ok(found)
}

pub fn newest(source: &str) -> Result<Version, Error> {
    versions(source)?.pop().ok_or_else(|| Error::NoVersions(source.to_string()))
}

pub fn clone(source: &str, version: Version, into: &Path) -> Result<(), Error> {
    let output = Command::new("git")
        .args(["clone", "--quiet", "--depth", "1", "--config", "core.autocrlf=false", "--branch", &version.tag(), "--", source])
        .arg(into)
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .map_err(|cause| Error::Git(cause.to_string()))?;
    if output.status.success() {
        Ok(())
    } else {
        Err(Error::Git(String::from_utf8_lossy(&output.stderr).trim().to_string()))
    }
}

pub fn clone_whole(source: &str, into: &Path) -> Result<(), Error> {
    let output = Command::new("git")
        .args(["clone", "--quiet", "--no-checkout", "--config", "core.autocrlf=false", "--", source])
        .arg(into)
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .map_err(|cause| Error::Git(cause.to_string()))?;
    if output.status.success() {
        Ok(())
    } else {
        Err(Error::Git(String::from_utf8_lossy(&output.stderr).trim().to_string()))
    }
}

pub fn enclosing_repository(folder: &Path) -> Result<Option<String>, Error> {
    let output = Command::new("git")
        .current_dir(folder)
        .args(["rev-parse", "--absolute-git-dir"])
        .env("LC_ALL", "C")
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .map_err(|cause| Error::Git(cause.to_string()))?;
    if output.status.success() {
        return Ok(Some(String::from_utf8_lossy(&output.stdout).trim().to_string()));
    }
    let cause = String::from_utf8_lossy(&output.stderr).trim().to_string();
    if cause.contains("not a git repository") {
        return Ok(None);
    }
    Err(Error::Git(cause))
}

pub fn checkout(clone: &Path, version: Version) -> Result<(), Error> {
    git(clone, &["checkout", "--quiet", "--force", "--detach", &version.tag()]).map(|_| ())
}

pub fn log(folder: &Path, range: &str, paths: &[String]) -> Result<String, Error> {
    let mut args = vec!["log", "--format=commit %h%n%B", range, "--"];
    args.extend(paths.iter().map(String::as_str));
    git(folder, &args)
}

pub fn git(folder: &Path, args: &[&str]) -> Result<String, Error> {
    let output = Command::new("git")
        .current_dir(folder)
        .args(["-c", "core.quotepath=false"])
        .args(args)
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .map_err(|cause| Error::Git(cause.to_string()))?;
    if output.status.success() {
        Ok(String::from_utf8_lossy(&output.stdout).to_string())
    } else {
        Err(Error::Git(String::from_utf8_lossy(&output.stderr).trim().to_string()))
    }
}

pub fn parse_tags(listing: &str) -> Vec<Version> {
    listing
        .lines()
        .filter_map(|line| line.split_whitespace().nth(1))
        .filter_map(|reference| reference.strip_prefix("refs/tags/"))
        .filter_map(Version::from_tag)
        .collect()
}

#[cfg(test)]
mod tests {
    use super::parse_tags;
    use crate::version::Version;

    #[test]
    fn keeps_only_version_tags() {
        let listing = "aaa\trefs/tags/v0.2.0\nbbb\trefs/tags/nightly\nccc\trefs/tags/v0.10.1\nddd\trefs/heads/main\n";
        assert_eq!(parse_tags(listing), vec![Version::parse("0.2.0").unwrap(), Version::parse("0.10.1").unwrap()]);
    }
}
