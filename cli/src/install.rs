use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use crate::error::Error;
use crate::record::{self, Record};
use crate::source;

pub const FOLDERS: [(&str, &str); 3] = [("engine/docs", "_rusu/docs"), ("engine/prompts", "_rusu/prompts"), ("engine/scripts", "_rusu/_scripts")];
pub const ROOT: &str = "engine/root";

static RUNS: AtomicU32 = AtomicU32::new(0);

pub fn run(project: &Path, args: &[String]) -> Result<String, Error> {
    let address = match args {
        [] => crate::HOME.to_string(),
        [flag, address] if flag == "--source" => address.clone(),
        _ => return Err(Error::Usage("usage: rusu install [--source <address>]".to_string())),
    };
    execute(project, &address)
}

pub fn execute(project: &Path, address: &str) -> Result<String, Error> {
    if !project.join(".git").exists() {
        return Err(Error::NoRepository(project.display().to_string()));
    }
    let record_path = project.join(record::RECORD_PATH);
    if record_path.is_file() {
        return Err(Error::Installed(record::read(&record_path)?.version.to_string()));
    }
    let version = source::newest(address)?;
    let clone = std::env::temp_dir().join(format!("rusu-install-{}-{}", std::process::id(), RUNS.fetch_add(1, Ordering::SeqCst)));
    let result = source::clone(address, version, &clone).and_then(|()| place(&clone, project, address, version));
    remove_folder(&clone);
    let left = result?;
    record::write(&record_path, &Record { source: address.to_string(), version })?;
    let mut text = format!("installed: Rusu {version} from {address}");
    if !left.is_empty() {
        text.push_str("\nleft as the project holds them:");
        for path in left {
            text.push_str(&format!("\n  {path}"));
        }
    }
    Ok(text)
}

fn place(clone: &Path, project: &Path, address: &str, version: crate::version::Version) -> Result<Vec<String>, Error> {
    for (from, _) in FOLDERS {
        if !clone.join(from).is_dir() {
            return Err(Error::NoEngine(address.to_string(), version.to_string(), from.to_string()));
        }
    }
    for (from, to) in FOLDERS {
        let target = project.join(to);
        if target.exists() {
            std::fs::remove_dir_all(&target).map_err(|cause| io(&target, cause))?;
        }
        for file in files(&clone.join(from))? {
            write(&clone.join(from).join(&file), &target.join(&file))?;
        }
    }
    let mut left = Vec::new();
    let root = clone.join(ROOT);
    if root.is_dir() {
        for file in files(&root)? {
            let target = project.join(&file);
            if !target.exists() {
                write(&root.join(&file), &target)?;
            } else if read(&target)? != read(&root.join(&file))? {
                left.push(file.to_string_lossy().replace('\\', "/"));
            }
        }
    }
    Ok(left)
}

fn files(folder: &Path) -> Result<Vec<PathBuf>, Error> {
    let mut found = Vec::new();
    let mut pending = vec![PathBuf::new()];
    while let Some(relative) = pending.pop() {
        let current = folder.join(&relative);
        for entry in std::fs::read_dir(&current).map_err(|cause| io(&current, cause))? {
            let entry = entry.map_err(|cause| io(&current, cause))?;
            let path = relative.join(entry.file_name());
            if entry.file_type().map_err(|cause| io(&current, cause))?.is_dir() {
                pending.push(path);
            } else {
                found.push(path);
            }
        }
    }
    found.sort();
    Ok(found)
}

fn write(from: &Path, to: &Path) -> Result<(), Error> {
    if let Some(parent) = to.parent() {
        std::fs::create_dir_all(parent).map_err(|cause| io(parent, cause))?;
    }
    std::fs::copy(from, to).map(|_| ()).map_err(|cause| io(to, cause))
}

fn read(path: &Path) -> Result<Vec<u8>, Error> {
    std::fs::read(path).map_err(|cause| io(path, cause))
}

fn io(path: &Path, cause: std::io::Error) -> Error {
    Error::Io(path.display().to_string(), cause.to_string())
}

fn remove_folder(folder: &Path) {
    for file in files(folder).unwrap_or_default() {
        let path = folder.join(file);
        if let Ok(metadata) = std::fs::metadata(&path) {
            let mut permissions = metadata.permissions();
            #[allow(clippy::permissions_set_readonly_false)]
            permissions.set_readonly(false);
            let _ = std::fs::set_permissions(&path, permissions);
        }
    }
    let _ = std::fs::remove_dir_all(folder);
}
