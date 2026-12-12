use std::path::Path;

use crate::error::Error;
use crate::hooks::glob::Glob;
use crate::hooks::toml::{self, Table, Value};
use crate::plans::paths;

pub const PROJECT_RULES_FILE: &str = "_rusu/project.toml";

const STAGED_TABLE: &str = "staged";

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct StagedRule {
    pub name: String,
    pub files: Glob,
    pub under: Option<String>,
    pub run: Vec<String>,
}

impl StagedRule {
    pub fn select(&self, paths: &[String]) -> Vec<String> {
        paths
            .iter()
            .filter(|path| self.files.matches(path) && self.under.as_ref().is_none_or(|under| paths::covered_by(path, &[under])))
            .cloned()
            .collect()
    }
}

pub fn read_staged_rules(root: &Path) -> Result<Vec<StagedRule>, Error> {
    let rules_path = root.join(PROJECT_RULES_FILE);
    if !rules_path.exists() {
        return Ok(Vec::new());
    }
    let text = std::fs::read_to_string(&rules_path).map_err(|cause| Error::Io(PROJECT_RULES_FILE.to_string(), cause.to_string()))?;
    let document = toml::parse(&text).map_err(|cause| Error::Refused(format!("{PROJECT_RULES_FILE} is not valid TOML ({cause})")))?;
    document.array(STAGED_TABLE).iter().enumerate().map(|(index, entry)| parse_rule(entry, index + 1)).collect()
}

fn parse_rule(entry: &Table, position: usize) -> Result<StagedRule, Error> {
    let place = format!("{PROJECT_RULES_FILE}: [[{STAGED_TABLE}]] entry {position}");
    let refuse = |reason: String| Err(Error::Refused(format!("{place} {reason}")));
    let name = match toml::get(entry, "name") {
        Some(Value::String(name)) if !name.is_empty() => name.clone(),
        _ => return refuse("needs a name".to_string()),
    };
    let Some(Value::String(files)) = toml::get(entry, "files") else {
        return refuse(format!("({name}) needs files, a glob over repo-relative paths"));
    };
    let run = match toml::get(entry, "run") {
        Some(Value::Strings(run)) if run.first().is_some_and(|command| !command.is_empty()) => run.clone(),
        _ => return refuse(format!("({name}) needs run, a non-empty list of command parts")),
    };
    let under = match toml::get(entry, "under") {
        None => None,
        Some(Value::String(under)) if under.is_empty() => None,
        Some(Value::String(under)) => Some(under.trim_matches('/').to_string()),
        Some(Value::Strings(_)) => return refuse(format!("({name}) has an under that is not a path")),
    };
    if files.contains('\\') || files.starts_with('^') || files.ends_with('$') {
        return refuse(format!("({name}) has a regular expression in files ({files}); files is a glob such as *.py"));
    }
    Ok(StagedRule {
        name,
        files: Glob::new(files),
        under,
        run,
    })
}
