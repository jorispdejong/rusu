use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::plans::git;
use crate::plans::json;
use crate::plans::questions;

pub const USAGE: &str = "usage: rusu questions show <id> [--json]\n\nPrint one question in full, with its answer when it has one. The command reads and never writes.\n\n  <id>               the id of the question, such as q-7f3a\n  --json             print the question as one JSON object, with `user` true for a question about this user alone and `pathMissing` true for a path that no longer exists";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &["--json"], USAGE)?;
    let [id] = parsed.positionals.as_slice() else {
        return Err(Error::Usage(USAGE.to_string()));
    };
    let root = git::repo_root(start)?;
    let all = questions::read_all(&root)?;
    let stored = questions::find(&all, id)?;
    if parsed.has("--json") {
        return Ok(json::render(&questions::shown_value(stored, &root)));
    }
    Ok(questions::shown_text(stored, &root))
}
