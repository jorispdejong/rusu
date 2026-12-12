use std::collections::BTreeSet;
use std::path::{Path, PathBuf};

use crate::error::Error;
use crate::files;
use crate::plans::git;
use crate::plans::json::{self, Value};
use crate::plans::paths::{self, covered_by};

pub const RUSU_DIR: &str = "_rusu";
pub const PLAN_TREE_DIR: &str = "_rusu/plans";
pub const COVERAGE_FILENAME: &str = "coverage.json";
pub const BOUNDARY_FILENAME: &str = "boundary.json";
pub const DRIFT_FILENAME: &str = "DRIFT.md";

pub type Entries = Vec<(String, Value)>;

#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct Boundary {
    pub include: Vec<String>,
    pub exclude: Vec<String>,
}

pub fn plan_tree(root: &Path) -> PathBuf {
    root.join(PLAN_TREE_DIR)
}

pub fn require_inside_plan_tree(path: &Path, root: &Path, raw: &str) -> Result<(), Error> {
    if paths::is_within(path, &plan_tree(root)) {
        return Ok(());
    }
    Err(Error::Refused(format!("{raw} is not inside the plan tree ({PLAN_TREE_DIR}/)")))
}

pub fn reject_rusu_folder(rel: &str, raw: &str) -> Result<(), Error> {
    if !covered_by(rel, &[RUSU_DIR]) {
        return Ok(());
    }
    Err(Error::Refused(format!(
        "refusing a path inside the Rusu folder ({RUSU_DIR}/): {raw}; coverage points at the work of the project, never at its plans, manuals or conventions"
    )))
}

pub fn read_json(path: &Path, what: &str) -> Result<Entries, Error> {
    if !path.exists() {
        return Ok(Vec::new());
    }
    let text = std::fs::read_to_string(path).map_err(|cause| files::io(path, cause))?;
    let value = json::parse(&text).map_err(|cause| Error::Refused(format!("{} is not valid JSON ({cause})", path.display())))?;
    match value {
        Value::Object(entries) => Ok(entries),
        _ => Err(Error::Refused(format!("{} is not a JSON object ({what})", path.display()))),
    }
}

pub fn write_json(path: &Path, entries: Entries) -> Result<(), Error> {
    write_text_atomically(path, &format!("{}\n", json::render(&Value::Object(entries))))
}

pub fn write_text_atomically(path: &Path, text: &str) -> Result<(), Error> {
    let mut name = path.file_name().map(|name| name.to_os_string()).unwrap_or_default();
    name.push(format!(".{}.tmp", std::process::id()));
    let staging = path.with_file_name(name);
    std::fs::write(&staging, text).map_err(|cause| files::io(&staging, cause))?;
    std::fs::rename(&staging, path).map_err(|cause| files::io(path, cause))
}

pub fn coverage_files(folder: &Path) -> Result<Vec<PathBuf>, Error> {
    let mut found: Vec<PathBuf> = files::list(folder)?
        .into_iter()
        .filter(|file| file.file_name().is_some_and(|name| name == COVERAGE_FILENAME))
        .map(|file| folder.join(file))
        .collect();
    found.sort();
    Ok(found)
}

pub fn read_boundary(root: &Path) -> Result<Boundary, Error> {
    let path = plan_tree(root).join(BOUNDARY_FILENAME);
    let entries = read_json(&path, "boundary")?;
    Ok(Boundary {
        include: boundary_list(&entries, "include", &path)?,
        exclude: boundary_list(&entries, "exclude", &path)?,
    })
}

pub fn write_boundary(root: &Path, include: &BTreeSet<String>, exclude: &BTreeSet<String>) -> Result<(), Error> {
    let list = |entries: &BTreeSet<String>| Value::List(entries.iter().map(|entry| json::text(entry)).collect());
    write_json(
        &plan_tree(root).join(BOUNDARY_FILENAME),
        vec![("include".to_string(), list(include)), ("exclude".to_string(), list(exclude))],
    )
}

pub fn ensure_boundary(root: &Path) -> Result<(), Error> {
    if plan_tree(root).join(BOUNDARY_FILENAME).exists() {
        return Ok(());
    }
    write_boundary(root, &BTreeSet::new(), &BTreeSet::new())
}

pub fn in_scope_files(boundary: &Boundary, root: &Path) -> Result<BTreeSet<String>, Error> {
    if boundary.include.is_empty() {
        return Ok(BTreeSet::new());
    }
    let ignored: BTreeSet<String> = git::ignored_tracked_files(root, &boundary.include)?.into_iter().collect();
    let mut outside = vec![RUSU_DIR.to_string()];
    outside.extend(boundary.exclude.iter().cloned());
    Ok(git::tracked_files(root, &boundary.include)?
        .into_iter()
        .filter(|rel| !ignored.contains(rel) && !covered_by(rel, &outside))
        .collect())
}

pub fn commit_hint(written: &Path, root: &Path, message: &str) -> Result<String, Error> {
    let rel = paths::relative(written, root)?;
    Ok(format!("next, from {}:\n  git add {rel}\n  git commit -m '{message}' -- {rel}", root.display()))
}

fn boundary_list(entries: &Entries, key: &str, path: &Path) -> Result<Vec<String>, Error> {
    let Some((_, value)) = entries.iter().find(|(name, _)| name == key) else {
        return Ok(Vec::new());
    };
    let refuse = || Error::Refused(format!("{}: key {key} is not a list of paths", path.display()));
    value.as_list().ok_or_else(refuse)?.iter().map(|item| item.as_text().map(str::to_string).ok_or_else(refuse)).collect()
}
