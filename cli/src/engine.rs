use std::path::Path;

use crate::error::Error;
use crate::files;
use crate::version::Version;

pub const FOLDERS: [(&str, &str); 2] = [("engine/docs", "_rusu/docs"), ("engine/scripts", "_rusu/_scripts")];
pub const ROOT: &str = "engine/root";
pub const PROMPTS: (&str, &str) = ("library/prompts", "_rusu/prompts");

pub fn require(clone: &Path, address: &str, version: Version) -> Result<(), Error> {
    for (from, _) in FOLDERS {
        if !clone.join(from).is_dir() {
            return Err(Error::NoEngine(address.to_string(), version.to_string(), from.to_string()));
        }
    }
    Ok(())
}

pub fn lay_out(clone: &Path, into: &Path) -> Result<(), Error> {
    for (from, to) in FOLDERS {
        files::copy_tree(&clone.join(from), &into.join(to))?;
    }
    files::copy_tree(&clone.join(ROOT), into)
}

pub fn holds(path: &str) -> bool {
    FOLDERS.iter().any(|(_, folder)| path.starts_with(&format!("{folder}/")))
}
