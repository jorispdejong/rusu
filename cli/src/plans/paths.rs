use std::ffi::OsString;
use std::path::{Component, Path, PathBuf};

use crate::error::Error;

pub const REPO_ROOT_REL: &str = ".";

pub fn real(path: &Path) -> PathBuf {
    let mut current = lexical(path);
    let mut missing: Vec<OsString> = Vec::new();
    loop {
        if let Ok(found) = std::fs::canonicalize(&current) {
            let mut result = plain(found);
            result.extend(missing.iter().rev());
            return result;
        }
        let Some(name) = current.file_name().map(OsString::from) else {
            return lexical(path);
        };
        missing.push(name);
        if !current.pop() {
            return lexical(path);
        }
    }
}

pub fn resolve_arg(raw: &str, start: &Path, root: &Path) -> Result<PathBuf, Error> {
    let path = Path::new(raw);
    if path.is_absolute() {
        return Ok(real(path));
    }
    let from_start = real(&start.join(path));
    let from_root = real(&root.join(path));
    let start_exists = from_start.exists();
    let root_exists = from_root.exists();
    if start_exists && root_exists && from_start != from_root {
        return Err(Error::Refused(format!(
            "ambiguous path '{raw}': it exists both relative to the current directory ({}) and to the repo root ({}). Pass an absolute path to disambiguate.",
            from_start.display(),
            from_root.display()
        )));
    }
    if start_exists {
        return Ok(from_start);
    }
    if root_exists {
        return Ok(from_root);
    }
    if !is_within(&from_root, root) && is_within(&from_start, root) {
        return Ok(from_start);
    }
    Ok(from_root)
}

pub fn relative(path: &Path, root: &Path) -> Result<String, Error> {
    let resolved = real(path);
    let inside = resolved
        .strip_prefix(root)
        .map_err(|_| Error::Refused(format!("{} is outside the repository ({})", resolved.display(), root.display())))?;
    let parts: Vec<String> = inside.components().map(|part| part.as_os_str().to_string_lossy().to_string()).collect();
    if parts.is_empty() {
        return Ok(REPO_ROOT_REL.to_string());
    }
    Ok(parts.join("/"))
}

pub fn is_within(path: &Path, root: &Path) -> bool {
    path.starts_with(root)
}

pub fn covered_by<S: AsRef<str>>(rel: &str, prefixes: &[S]) -> bool {
    prefixes.iter().any(|prefix| {
        let prefix = prefix.as_ref();
        prefix == REPO_ROOT_REL || rel == prefix || rel.strip_prefix(prefix).is_some_and(|rest| rest.starts_with('/'))
    })
}

fn lexical(path: &Path) -> PathBuf {
    let mut result = PathBuf::new();
    for part in path.components() {
        match part {
            Component::CurDir => {}
            Component::ParentDir => {
                if !result.pop() {
                    result.push("..");
                }
            }
            other => result.push(other.as_os_str()),
        }
    }
    result
}

fn plain(path: PathBuf) -> PathBuf {
    let shown = path.to_string_lossy();
    if let Some(rest) = shown.strip_prefix(r"\\?\UNC\") {
        return PathBuf::from(format!(r"\\{rest}"));
    }
    if let Some(rest) = shown.strip_prefix(r"\\?\") {
        return PathBuf::from(rest.to_string());
    }
    path
}

#[cfg(test)]
mod tests {
    use super::covered_by;

    #[test]
    fn a_prefix_covers_itself_and_what_sits_under_it() {
        assert!(covered_by("src/a.rs", &["src"]));
        assert!(covered_by("src", &["src"]));
        assert!(covered_by("anything/at/all", &["."]));
        assert!(!covered_by("src2/a.rs", &["src"]));
        assert!(!covered_by("a/src/b.rs", &["src"]));
        assert!(!covered_by("src/a.rs", &[] as &[&str]));
    }
}
