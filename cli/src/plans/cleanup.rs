use std::collections::{BTreeMap, BTreeSet};
use std::path::{Path, PathBuf};

use crate::error::Error;
use crate::files;
use crate::plans::git;
use crate::plans::history;
use crate::plans::json::Value;
use crate::plans::paths;
use crate::plans::plan_md::README_FILENAME;
use crate::plans::tree::{self, COVERAGE_FILENAME, DRIFT_FILENAME};

pub const CLEANUP_FILENAME: &str = "cleanup.json";
pub const ROOT_AREA: &str = "(root)";
pub const CLEANED_VERDICT: &str = "cleaned";
pub const NO_CLEANUP_VERDICT: &str = "no-cleanup-needed";
pub const DEFERRED_VERDICT: &str = "deferred";

const ROOT_KEY: &str = ".";
const EXPIRING_VERDICTS: [&str; 2] = [CLEANED_VERDICT, NO_CLEANUP_VERDICT];

pub type Ledger = BTreeMap<String, Value>;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Status {
    Never,
    Stale,
    Clean,
    Deferred,
}

impl Status {
    pub const ALL: [Status; 4] = [Status::Never, Status::Stale, Status::Clean, Status::Deferred];

    pub fn name(self) -> &'static str {
        match self {
            Status::Never => "never",
            Status::Stale => "stale",
            Status::Clean => "clean",
            Status::Deferred => "deferred",
        }
    }
}

#[derive(Debug, Clone)]
pub struct Slice {
    pub folder_rel: String,
    pub key: String,
    pub own_mds: Vec<String>,
    pub covered: Vec<String>,
    pub plan_md_count: usize,
    pub mark: Option<Value>,
    pub deferred_via: Option<String>,
    pub status: Status,
    pub unresolvable: bool,
    pub changed: Vec<String>,
    pub missing: Vec<String>,
}

impl Slice {
    pub fn doc_only(&self) -> bool {
        self.plan_md_count == 0
    }

    pub fn dirty(&self) -> bool {
        matches!(self.status, Status::Never | Status::Stale)
    }

    pub fn watched_files(&self) -> Vec<String> {
        let mut watched: BTreeSet<String> = self.own_mds.iter().chain(&self.covered).cloned().collect();
        if self.plan_md_count > 0 {
            watched.insert(format!("{}/{COVERAGE_FILENAME}", self.folder_rel));
        }
        watched.into_iter().collect()
    }

    pub fn mark_text(&self, field: &str) -> Option<&str> {
        self.mark.as_ref().and_then(|mark| text_field(mark, field))
    }
}

pub fn text_field<'a>(entry: &'a Value, field: &str) -> Option<&'a str> {
    entry.get(field).and_then(Value::as_text)
}

pub fn verdict_of(entry: &Value) -> Option<&str> {
    text_field(entry, "verdict")
}

pub fn ledger_path(root: &Path) -> PathBuf {
    tree::plan_tree(root).join(CLEANUP_FILENAME)
}

pub fn read_ledger(root: &Path) -> Result<Ledger, Error> {
    let mut ledger = Ledger::new();
    for (key, entry) in tree::read_json(&ledger_path(root), "cleanup ledger")? {
        if entry.as_object().is_some() && entry.get("verdict").is_some_and(truthy) {
            ledger.insert(key, entry);
        } else {
            ledger.remove(&key);
        }
    }
    Ok(ledger)
}

pub fn write_ledger(root: &Path, mut ledger: Ledger) -> Result<Vec<String>, Error> {
    let pruned = orphan_keys(root, &ledger);
    for key in &pruned {
        ledger.remove(key);
    }
    tree::write_json(&ledger_path(root), ledger.into_iter().collect())?;
    Ok(pruned)
}

pub fn orphan_keys(root: &Path, ledger: &Ledger) -> Vec<String> {
    let plan_tree = tree::plan_tree(root);
    ledger
        .keys()
        .filter(|key| !is_plan_folder(&if key.as_str() == ROOT_KEY { plan_tree.clone() } else { plan_tree.join(key) }))
        .cloned()
        .collect()
}

pub fn require_plan_folder(folder: &Path, root: &Path, raw: &str) -> Result<String, Error> {
    if !folder.is_dir() {
        return Err(Error::Refused(format!("plan folder not found: {raw}")));
    }
    tree::require_inside_plan_tree(folder, root, raw)?;
    let folder_rel = paths::relative(folder, root)?;
    if !folder.join(README_FILENAME).exists() {
        return Err(Error::Refused(format!("{folder_rel} has no {README_FILENAME}, so it is not a plan folder")));
    }
    Ok(folder_rel)
}

pub fn slice_key(folder: &Path, root: &Path) -> Result<String, Error> {
    let tree_rel = paths::relative(&tree::plan_tree(root), root)?;
    let folder_rel = paths::relative(folder, root)?;
    if folder_rel == tree_rel {
        return Ok(ROOT_KEY.to_string());
    }
    folder_rel
        .strip_prefix(&format!("{tree_rel}/"))
        .map(str::to_string)
        .ok_or_else(|| Error::Refused(format!("{folder_rel} is not inside the plan tree ({tree_rel}/)")))
}

pub fn deferral_for(key: &str, ledger: &Ledger) -> Option<String> {
    let mut candidates = vec![ROOT_KEY.to_string()];
    if key != ROOT_KEY {
        let parts: Vec<&str> = key.split('/').collect();
        candidates.extend((1..=parts.len()).map(|end| parts[..end].join("/")));
    }
    candidates.into_iter().find(|candidate| ledger.get(candidate).and_then(verdict_of) == Some(DEFERRED_VERDICT))
}

pub fn collect_slices(scan_root: &Path, root: &Path) -> Result<Vec<Slice>, Error> {
    let scan_root = paths::real(scan_root);
    let scan_rel = paths::relative(&scan_root, root)?;
    let ledger = read_ledger(root)?;
    let folders = plan_folders(&scan_root)?;
    if folders.is_empty() {
        return Err(Error::Refused(format!("no plan folders ({README_FILENAME}) found under {scan_rel}")));
    }
    let tracked: BTreeSet<String> = git::tracked_files(root, &[scan_rel])?.into_iter().collect();
    let mut slices = folders.iter().map(|folder| build_slice(folder, root, &tracked, &ledger)).collect::<Result<Vec<_>, _>>()?;
    classify_slices(&mut slices, root)?;
    Ok(slices)
}

pub fn build_slice(folder: &Path, root: &Path, tracked: &BTreeSet<String>, ledger: &Ledger) -> Result<Slice, Error> {
    let folder_rel = paths::relative(folder, root)?;
    let key = slice_key(folder, root)?;
    let prefix = format!("{folder_rel}/");
    let own_mds = tracked
        .iter()
        .filter(|file| file.strip_prefix(&prefix).is_some_and(|rest| !rest.contains('/') && rest.ends_with(".md") && rest != DRIFT_FILENAME))
        .cloned()
        .collect();
    let mut plan_md_count = 0;
    let mut covered = BTreeSet::new();
    let coverage_path = folder.join(COVERAGE_FILENAME);
    if coverage_path.exists() {
        for (_, md_map) in tree::read_json(&coverage_path, "coverage")? {
            if let Some(files) = md_map.as_object() {
                plan_md_count += 1;
                covered.extend(files.iter().map(|(file, _)| file.clone()));
            }
        }
    }
    Ok(Slice {
        folder_rel,
        mark: ledger.get(&key).cloned(),
        deferred_via: deferral_for(&key, ledger),
        key,
        own_mds,
        covered: covered.into_iter().collect(),
        plan_md_count,
        status: Status::Never,
        unresolvable: false,
        changed: Vec::new(),
        missing: Vec::new(),
    })
}

pub fn area_of(slice_rel: &str, root_rel: &str) -> String {
    if slice_rel == root_rel {
        return ROOT_AREA.to_string();
    }
    let tail = slice_rel.get(root_rel.len() + 1..).unwrap_or_default();
    tail.split('/').next().unwrap_or_default().to_string()
}

pub fn work_order<'a>(slices: impl IntoIterator<Item = &'a Slice>) -> Vec<&'a Slice> {
    let mut ordered: Vec<&Slice> = slices.into_iter().collect();
    ordered.sort_by(|a, b| b.folder_rel.cmp(&a.folder_rel));
    ordered
}

pub fn stale_stamps(folder: &Path, root: &Path) -> Result<Vec<String>, Error> {
    let coverage_path = folder.join(COVERAGE_FILENAME);
    if !coverage_path.exists() {
        return Ok(Vec::new());
    }
    let mut stamps: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();
    for (_, md_map) in tree::read_json(&coverage_path, "coverage")? {
        let Some(files) = md_map.as_object() else {
            continue;
        };
        for (file, sha) in files {
            stamps.entry(file.clone()).or_default().insert(sha.as_text().unwrap_or_default().to_string());
        }
    }
    let all_shas: BTreeSet<String> = stamps.values().flatten().cloned().collect();
    let windows = history::windows(root, &all_shas)?;
    Ok(stamps
        .into_iter()
        .filter(|(file, shas)| shas.iter().any(|sha| windows.get(sha).is_none_or(|window| !window.commits_for(file).is_empty())))
        .map(|(file, _)| file)
        .collect())
}

pub fn is_whole_tree(scan_root: &Path, root: &Path) -> bool {
    paths::real(scan_root) == paths::real(&tree::plan_tree(root))
}

fn is_plan_folder(folder: &Path) -> bool {
    folder.is_dir() && folder.join(README_FILENAME).exists()
}

fn plan_folders(root: &Path) -> Result<Vec<PathBuf>, Error> {
    let mut folders = Vec::new();
    if root.join(README_FILENAME).exists() {
        folders.push(root.to_path_buf());
    }
    let mut children: Vec<PathBuf> = std::fs::read_dir(root)
        .map_err(|cause| files::io(root, cause))?
        .map(|entry| entry.map(|entry| entry.path()).map_err(|cause| files::io(root, cause)))
        .collect::<Result<_, _>>()?;
    children.sort();
    for child in children {
        let name = child.file_name().map(|name| name.to_string_lossy().to_string()).unwrap_or_default();
        if child.is_dir() && !name.starts_with('_') && !name.starts_with('.') {
            folders.extend(plan_folders(&child)?);
        }
    }
    Ok(folders)
}

fn expiring_at(slice: &Slice) -> Option<&str> {
    let mark = slice.mark.as_ref()?;
    if !verdict_of(mark).is_some_and(|verdict| EXPIRING_VERDICTS.contains(&verdict)) {
        return None;
    }
    text_field(mark, "at").filter(|at| !at.is_empty())
}

fn classify_slices(slices: &mut [Slice], root: &Path) -> Result<(), Error> {
    let live = git::live_paths(root)?;
    let shas: BTreeSet<String> = slices.iter().filter(|slice| slice.deferred_via.is_none()).filter_map(expiring_at).map(str::to_string).collect();
    let known = git::known_commits(root, &shas.into_iter().collect::<Vec<_>>())?;
    let windows = history::windows(root, &known)?;
    for slice in slices.iter_mut() {
        slice.missing = slice.covered.iter().filter(|file| !live.contains(*file)).cloned().collect();
        if slice.deferred_via.is_some() {
            slice.status = Status::Deferred;
            continue;
        }
        let Some(at) = expiring_at(slice).map(str::to_string) else {
            slice.status = Status::Never;
            continue;
        };
        let Some(window) = windows.get(&at).filter(|_| known.contains(&at)) else {
            slice.status = Status::Stale;
            slice.unresolvable = true;
            continue;
        };
        let mut watched: BTreeSet<String> = slice.watched_files().into_iter().collect();
        if let Some(files) = slice.mark.as_ref().and_then(|mark| mark.get("files")).and_then(Value::as_list) {
            watched.extend(files.iter().filter_map(Value::as_text).map(str::to_string));
        }
        slice.changed = watched.into_iter().filter(|file| !window.commits_for(file).is_empty()).collect();
        slice.status = if slice.changed.is_empty() && slice.missing.is_empty() { Status::Clean } else { Status::Stale };
    }
    Ok(())
}

fn truthy(value: &Value) -> bool {
    match value {
        Value::Null => false,
        Value::Bool(flag) => *flag,
        Value::Number(number) => number.parse::<f64>() != Ok(0.0),
        Value::Text(text) => !text.is_empty(),
        Value::List(items) => !items.is_empty(),
        Value::Object(entries) => !entries.is_empty(),
    }
}
