use std::io::ErrorKind;
use std::path::Path;
use std::process::Command;

use crate::command;
use crate::error::Error;
use crate::hooks::project_rules::{self, StagedRule};
use crate::plans::git;

pub const USAGE: &str = "usage: rusu hooks format <paths-file>\n\nRun the staged-file rules of the project from _rusu/project.toml over the listed paths. The command of each rule receives the paths it selects, and a command that fails fails the run.\n\n  <paths-file>       a file that lists paths from the repository root, one per line";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &[], USAGE)?;
    let [paths_file] = parsed.positionals.as_slice() else {
        return Err(Error::Usage(USAGE.to_string()));
    };
    let root = git::repo_root(start)?;
    let text = std::fs::read_to_string(start.join(paths_file)).map_err(|cause| Error::Io(paths_file.clone(), cause.to_string()))?;
    let paths: Vec<String> = text.lines().filter(|line| !line.is_empty()).map(str::to_string).collect();
    for rule in project_rules::read_staged_rules(&root)? {
        if !apply_rule(&rule, &paths, &root)? {
            return Err(Error::Refused(format!("staged-file rule failed: {}", rule.name)));
        }
    }
    Ok(String::new())
}

fn apply_rule(rule: &StagedRule, paths: &[String], root: &Path) -> Result<bool, Error> {
    for chunk in git::chunked(&rule.select(paths)) {
        let status = Command::new(&rule.run[0])
            .args(&rule.run[1..])
            .args(chunk)
            .current_dir(root)
            .status()
            .map_err(|cause| match cause.kind() {
                ErrorKind::NotFound => Error::Refused(format!("staged-file rule {}: command not found: {}", rule.name, rule.run[0])),
                _ => Error::Refused(format!("staged-file rule {}: cannot start {}: {cause}", rule.name, rule.run[0])),
            })?;
        if !status.success() {
            return Ok(false);
        }
    }
    Ok(true)
}
