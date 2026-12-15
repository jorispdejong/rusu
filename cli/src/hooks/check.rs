use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::files;
use crate::hooks::install::{self, HOOK, RETIRED};
use crate::plans::git;

pub const USAGE: &str = "usage: rusu hooks check\n\nCompare the hook of Rusu in this clone with the hook this command carries. A hook that differs, or that this command no longer carries, is named with the command that repairs it. A hook that is absent, or that does not carry the marker of Rusu, is left out.";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &[], USAGE)?;
    if !parsed.positionals.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }
    let hooks_dir = install::hooks_dir(&git::repo_root(start)?)?;
    let mut stale = Vec::new();
    if install::carries(&hooks_dir.join(RETIRED.name), RETIRED.marker) {
        stale.push(RETIRED.name);
    }
    if let Ok(present) = std::fs::read(hooks_dir.join(HOOK.name)) {
        if String::from_utf8_lossy(&present).contains(HOOK.marker) && !files::same(&present, HOOK.source.as_bytes()) {
            stale.push(HOOK.name);
        }
    }
    if stale.is_empty() {
        return Ok(String::new());
    }
    let subject = match stale.as_slice() {
        [one] => format!("the {one} hook of this clone is not the one"),
        many => format!("the {} hooks of this clone are not the ones", many.join(" and ")),
    };
    Err(Error::Refused(format!("{subject} this command carries: run `rusu hooks install`")))
}
