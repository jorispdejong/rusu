use std::path::{Path, PathBuf};

use crate::error::Error;

pub fn list(folder: &Path) -> Result<Vec<PathBuf>, Error> {
    let mut found = Vec::new();
    if !folder.is_dir() {
        return Ok(found);
    }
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

pub fn copy(from: &Path, to: &Path) -> Result<(), Error> {
    if let Some(parent) = to.parent() {
        std::fs::create_dir_all(parent).map_err(|cause| io(parent, cause))?;
    }
    std::fs::copy(from, to).map(|_| ()).map_err(|cause| io(to, cause))
}

pub fn copy_tree(from: &Path, to: &Path) -> Result<(), Error> {
    std::fs::create_dir_all(to).map_err(|cause| io(to, cause))?;
    for file in list(from)? {
        copy(&from.join(&file), &to.join(&file))?;
    }
    Ok(())
}

pub fn write(path: &Path, content: &[u8]) -> Result<(), Error> {
    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent).map_err(|cause| io(parent, cause))?;
    }
    std::fs::write(path, content).map_err(|cause| io(path, cause))
}

pub fn write_atomically(path: &Path, text: &str) -> Result<(), Error> {
    let mut name = path.file_name().map(|name| name.to_os_string()).unwrap_or_default();
    name.push(format!(".{}.tmp", std::process::id()));
    let staging = path.with_file_name(name);
    std::fs::write(&staging, text).map_err(|cause| io(&staging, cause))?;
    std::fs::rename(&staging, path).map_err(|cause| io(path, cause))
}

pub fn read(path: &Path) -> Result<Vec<u8>, Error> {
    std::fs::read(path).map_err(|cause| io(path, cause))
}

pub fn holds(path: &Path) -> bool {
    path.symlink_metadata().is_ok()
}

pub fn same(left: &[u8], right: &[u8]) -> bool {
    left == right || without_carriage_returns(left) == without_carriage_returns(right)
}

fn without_carriage_returns(bytes: &[u8]) -> Vec<u8> {
    let mut result = Vec::with_capacity(bytes.len());
    for (index, byte) in bytes.iter().enumerate() {
        if *byte == b'\r' && bytes.get(index + 1) == Some(&b'\n') {
            continue;
        }
        result.push(*byte);
    }
    result
}

pub fn slashed(path: &Path) -> String {
    path.to_string_lossy().replace('\\', "/")
}

pub fn remove_tree(folder: &Path) {
    for file in list(folder).unwrap_or_default() {
        let path = folder.join(file);
        if let Ok(metadata) = std::fs::metadata(&path) {
            let mut permissions = metadata.permissions();
            #[expect(clippy::permissions_set_readonly_false)]
            permissions.set_readonly(false);
            let _ = std::fs::set_permissions(&path, permissions);
        }
    }
    let _ = std::fs::remove_dir_all(folder);
}

pub fn io(path: &Path, cause: std::io::Error) -> Error {
    Error::Io(path.display().to_string(), cause.to_string())
}

#[cfg(test)]
mod tests {
    use super::same;

    #[test]
    fn line_endings_do_not_make_two_texts_differ() {
        assert!(same(b"one\r\ntwo\r\n", b"one\ntwo\n"));
        assert!(!same(b"one\ntwo\n", b"one\nthree\n"));
        assert!(!same(b"one\rtwo", b"onetwo"));
    }
}
