use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::git;
use crate::json::{self, Value};
use crate::paths::{self, covered_by};
use crate::plans::plan_path;
use crate::questions::store::{self, Stored};

pub const USAGE: &str = "usage: rusu questions list [--under <path> | --no-path] [--open | --answered] [--json]\n\nPrint one line per question of _rusu/questions.json and _rusu/user/questions.json, in the order of the ids: the id, whether it is open or answered, the plan it blocks or a dash, and its header. The command reads and never writes.\n\n  --under <path>     keep the questions whose path is this plan folder or plan file, or lies beneath it\n  --no-path          keep the questions without a path, which no plan leads to\n  --open             keep the questions without an answer\n  --answered         keep the questions with an answer\n  --json             print a JSON list of the questions in full, as `rusu questions show --json` prints one";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &["--under"], &["--no-path", "--open", "--answered", "--json"], USAGE)?;
    if !parsed.positionals.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }
    if parsed.has("--open") && parsed.has("--answered") {
        return Err(Error::Refused("--open and --answered exclude each other: give one of them, or neither for every question".to_string()));
    }
    if parsed.has("--no-path") && parsed.value("--under").is_some() {
        return Err(Error::Refused(
            "--under and --no-path exclude each other: give --under for the questions of a plan, or --no-path for the questions without a path".to_string(),
        ));
    }
    let root = git::repo_root(start)?;
    let under = match parsed.value("--under") {
        Some(raw) => Some(under(raw, start, &root)?),
        None => None,
    };
    let all = store::read_all(&root)?;
    let shown: Vec<&Stored> = all
        .iter()
        .filter(|stored| match &under {
            Some(prefix) => stored.question.path.as_deref().is_some_and(|path| covered_by(path, &[prefix])),
            None => true,
        })
        .filter(|stored| !parsed.has("--no-path") || stored.question.path.is_none())
        .filter(|stored| !parsed.has("--open") || stored.question.answer.is_none())
        .filter(|stored| !parsed.has("--answered") || stored.question.answer.is_some())
        .collect();
    if parsed.has("--json") {
        return Ok(json::render(&Value::List(shown.iter().map(|stored| store::shown_value(stored, &root)).collect())));
    }
    if shown.is_empty() {
        return Ok(if all.is_empty() { "no questions".to_string() } else { "no question matches".to_string() });
    }
    Ok(store::listed_text(&shown, &root))
}

fn under(raw: &str, start: &Path, root: &Path) -> Result<String, Error> {
    let resolved = paths::resolve_arg(raw, start, root)?;
    if !paths::is_within(&resolved, root) {
        return Err(Error::Refused(format!(
            "--under {raw} lies outside the repository ({}): give a plan folder or plan file of this repository, such as {}",
            root.display(),
            plan_path::example()
        )));
    }
    Ok(plan_path::without_readme(&paths::relative(&resolved, root)?))
}
