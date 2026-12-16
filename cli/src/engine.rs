use std::path::Path;

use crate::error::Error;
use crate::files;
use crate::version::Version;

pub const MANUALS: &str = "engine/docs";
pub const FOLDERS: [(&str, &str); 2] = [(MANUALS, "_rusu/docs"), ("engine/scripts", "_rusu/_scripts")];
pub const ROOT: &str = "engine/root";
pub const RUNBOOK: &str = "_rusu/docs/SET_UP_THIS_PROJECT.md";
pub const ENTRY: &str = "AGENTS.md";
pub const ENTRY_TITLE: &str = "# This project runs on Rusu";
pub const IMPORT: &str = "CLAUDE.md";
pub const PROMPTS: (&str, &str) = ("library/prompts", "_rusu/prompts");
pub const STARTERS: (&str, &str) = ("starter-files", "_rusu");
pub const SETUP: (&str, &str) = ("setup", "_rusu/.init");

pub fn require(clone: &Path, address: &str, version: Version) -> Result<(), Error> {
    if clone.join(MANUALS).is_dir() {
        return Ok(());
    }
    Err(Error::NoEngine(address.to_string(), version.to_string(), MANUALS.to_string()))
}

pub fn held(clone: &Path) -> Vec<(&'static str, &'static str)> {
    FOLDERS.into_iter().filter(|(from, _)| clone.join(from).is_dir()).collect()
}

pub fn lay_out(clone: &Path, into: &Path) -> Result<(), Error> {
    for (from, to) in held(clone) {
        files::copy_tree(&clone.join(from), &into.join(to))?;
    }
    files::copy_tree(&clone.join(ROOT), into)
}

pub fn holds(path: &str) -> bool {
    FOLDERS.iter().any(|(_, folder)| path.starts_with(&format!("{folder}/")))
}
