use std::path::{Path, PathBuf};

use crate::error::Error;
use crate::plans::paths;
use crate::plans::tree;

pub const README_FILENAME: &str = "README.md";

pub fn resolve(md_arg: &str, start: &Path, root: &Path) -> Result<PathBuf, Error> {
    let md_path = validate_arg(md_arg, start, root)?;
    if !md_path.exists() {
        return Err(Error::Refused(format!("plan .md not found: {md_arg}")));
    }
    Ok(md_path)
}

pub fn validate_arg(md_arg: &str, start: &Path, root: &Path) -> Result<PathBuf, Error> {
    let md_path = paths::resolve_arg(md_arg, start, root)?;
    if !paths::is_within(&md_path, root) {
        return Err(Error::Refused(format!("plan .md is outside the repository: {md_arg}")));
    }
    if md_path.extension().is_none_or(|extension| extension != "md") {
        return Err(Error::Refused(format!("not a .md file: {md_arg}")));
    }
    if md_path.file_name().is_some_and(|name| name == README_FILENAME) {
        return Err(Error::Refused(format!("a README.md covers no code (it is pure coordination): {md_arg}; name a plan .md instead")));
    }
    tree::require_inside_plan_tree(&md_path, root, md_arg)?;
    Ok(md_path)
}
