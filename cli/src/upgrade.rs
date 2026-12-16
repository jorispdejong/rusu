use std::collections::{BTreeMap, BTreeSet};
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicU32, Ordering};

use crate::check;
use crate::engine;
use crate::error::Error;
use crate::files;
use crate::record::{self, Record};
use crate::setup;
use crate::source;
use crate::version::Version;

pub const USAGE: &str = "usage: rusu upgrade [--check [--source <address>] | --finish | --abort]";
pub const WORKSPACE: &str = "_rusu/.upgrade";
pub const MANUAL: &str = "_rusu/docs/UPGRADE.md";

pub const SINCE: &str = "Since the last upgrade";
pub const BEFORE: &str = "Carried from before the last upgrade";

const TARGET: &str = "rusu.toml";
const SWAPPING: &str = "swapping";
const LOCAL_STATE: [&str; 4] = [".venv", "__pycache__", ".pytest_cache", ".ruff_cache"];

static RUNS: AtomicU32 = AtomicU32::new(0);

type Tree = BTreeMap<String, Vec<u8>>;

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    match args.first().map(String::as_str) {
        None => open(start, Version::parse(crate::binary_version())),
        Some("--check") => check::run(start, &args[1..]),
        Some("--finish") if args.len() == 1 => finish(start),
        Some("--abort") if args.len() == 1 => abort(start),
        _ => Err(Error::Usage(USAGE.to_string())),
    }
}

pub fn open(start: &Path, binary: Option<Version>) -> Result<String, Error> {
    let record_path = record::find(start)?;
    let project = project_of(&record_path);
    let workspace = project.join(WORKSPACE);
    if workspace.join(TARGET).is_file() {
        let target = record::read(&workspace.join(TARGET))?.version;
        return Ok(format!("an upgrade to {target} is open: read {WORKSPACE}/UPGRADE.md"));
    }
    if setup::is_open(&project) {
        return Err(Error::Upgrade("the setup of the project is not done: run `rusu init`".to_string()));
    }
    files::remove_tree(&workspace);
    let record = record::read(&record_path)?;
    let newest = source::newest(&record.source)?;
    if newest <= record.version {
        return Ok(format!("up to date: {}", record.version));
    }
    if let Some(binary) = binary {
        if binary < newest {
            return Err(Error::OldBinary(binary.to_string(), newest.to_string()));
        }
    }
    let stage = std::env::temp_dir().join(format!("rusu-upgrade-{}-{}", std::process::id(), RUNS.fetch_add(1, Ordering::SeqCst)));
    let result = prepare(&project, &record_path, &record, newest, &stage);
    files::remove_tree(&stage);
    result
}

pub fn finish(start: &Path) -> Result<String, Error> {
    let record_path = record::find(start)?;
    let project = project_of(&record_path);
    let workspace = project.join(WORKSPACE);
    if !workspace.join(TARGET).is_file() {
        return Err(Error::Upgrade("no upgrade is open".to_string()));
    }
    let target = record::read(&workspace.join(TARGET))?;
    let before = record::read(&record_path)?.version;
    let local = read_tree(&workspace.join("local"))?;
    let mut merged = read_tree(&workspace.join("merged"))?;
    merged.retain(|path, _| !belongs_to_project(path));
    let new = read_tree(&workspace.join("new"))?;
    for (_, folder) in engine::FOLDERS {
        let within = |tree: &Tree| tree.keys().any(|path| path.starts_with(&format!("{folder}/")));
        if within(&new) && !within(&merged) {
            return Err(Error::Upgrade(format!("the merged engine holds no {folder}")));
        }
    }
    if !workspace.join(SWAPPING).exists() {
        let mut roots: BTreeSet<String> = BTreeSet::new();
        for name in ["old", "new"] {
            roots.extend(read_tree(&workspace.join(name))?.into_keys().filter(|path| !engine::holds(path)));
        }
        let live = snapshot(&project, &roots)?;
        let moved = differing(&local, &live);
        if !moved.is_empty() {
            return Err(Error::Upgrade(format!(
                "the project's copy of the engine changed after the upgrade opened, in {}: run `rusu upgrade --abort`, then `rusu upgrade`",
                moved.join(", ")
            )));
        }
        files::write(&workspace.join(SWAPPING), b"")?;
    }
    swap(&workspace.join("merged"), &merged, &local, &project)?;
    record::write(&record_path, &target)?;
    files::remove_tree(&workspace);
    Ok(format!("upgraded: {before} -> {}", target.version))
}

pub fn abort(start: &Path) -> Result<String, Error> {
    let project = project_of(&record::find(start)?);
    let workspace = project.join(WORKSPACE);
    if !workspace.exists() {
        return Err(Error::Upgrade("no upgrade is open".to_string()));
    }
    if workspace.join(SWAPPING).exists() {
        return Err(Error::Upgrade("the merged engine is being swapped in: run `rusu upgrade --finish`".to_string()));
    }
    files::remove_tree(&workspace);
    Ok("aborted: the project's copy of the engine is unchanged".to_string())
}

fn prepare(project: &Path, record_path: &Path, record: &Record, newest: Version, stage: &Path) -> Result<String, Error> {
    let clone = stage.join("clone");
    source::clone_whole(&record.source, &clone)?;
    for (name, version) in [("old", record.version), ("new", newest)] {
        source::checkout(&clone, version)?;
        engine::require(&clone, &record.source, version)?;
        engine::lay_out(&clone, &stage.join(name))?;
    }
    let mut old = read_tree(&stage.join("old"))?;
    let mut new = read_tree(&stage.join("new"))?;
    let roots: BTreeSet<String> = differing(&old, &new).into_iter().filter(|path| !engine::holds(path)).collect();
    for (name, tree) in [("old", &mut old), ("new", &mut new)] {
        let unchanged: Vec<String> = tree.keys().filter(|path| !engine::holds(path) && !roots.contains(*path)).cloned().collect();
        for path in unchanged {
            std::fs::remove_file(stage.join(name).join(&path)).map_err(|cause| files::io(&stage.join(name).join(&path), cause))?;
            tree.remove(&path);
        }
    }
    let local = snapshot(project, &roots)?;
    let fresh = Record {
        source: record.source.clone(),
        version: newest,
    };
    let by_project = differing(&old, &local);
    if by_project.is_empty() {
        swap(&stage.join("new"), &new, &local, project)?;
        record::write(record_path, &fresh)?;
        return Ok(format!("upgraded: {} -> {newest}", record.version));
    }
    std::fs::create_dir_all(stage.join("local")).map_err(|cause| files::io(stage, cause))?;
    for (path, content) in &local {
        files::write(&stage.join("local").join(path), content)?;
    }
    files::copy_tree(&stage.join("new"), &stage.join("merged"))?;
    files::write(&stage.join("source.diff"), diff(stage, "new")?.as_bytes())?;
    files::write(&stage.join("project.diff"), diff(stage, "local")?.as_bytes())?;
    let source_paths: Vec<String> = engine::FOLDERS.iter().map(|(from, _)| from.to_string()).chain([engine::ROOT.to_string()]).collect();
    files::write(
        &stage.join("source-commits.txt"),
        source::log(&clone, &format!("{}..{}", record.version.tag(), newest.tag()), &source_paths)?.as_bytes(),
    )?;
    files::write(&stage.join("project-commits.txt"), project_commits(project, &roots)?.as_bytes())?;
    let by_source = differing(&old, &new);
    files::write(&stage.join("UPGRADE.md"), report(&new, record, newest, &by_source, &by_project).as_bytes())?;
    files::remove_tree(&clone);
    let workspace = project.join(WORKSPACE);
    files::copy_tree(stage, &workspace)?;
    files::write(&workspace.join(".gitignore"), b"*\n")?;
    record::write(&workspace.join(TARGET), &fresh)?;
    Ok(format!(
        "an upgrade to {newest} is open, because the project changed its copy of the engine: read {WORKSPACE}/UPGRADE.md"
    ))
}

fn swap(from: &Path, incoming: &Tree, local: &Tree, project: &Path) -> Result<(), Error> {
    for path in local.keys().filter(|path| !incoming.contains_key(*path)) {
        let target = project.join(path);
        if target.exists() {
            std::fs::remove_file(&target).map_err(|cause| files::io(&target, cause))?;
        }
        let mut folder = target.parent();
        while let Some(current) = folder {
            if current == project || std::fs::remove_dir(current).is_err() {
                break;
            }
            folder = current.parent();
        }
    }
    for path in incoming.keys() {
        let target = project.join(path);
        if target.is_symlink() {
            std::fs::remove_file(&target).map_err(|cause| files::io(&target, cause))?;
        }
        files::copy(&from.join(path), &target)?;
    }
    Ok(())
}

fn snapshot(project: &Path, roots: &BTreeSet<String>) -> Result<Tree, Error> {
    let mut args = vec!["ls-files", "--cached", "--others", "--exclude-standard", "-z", "--"];
    args.extend(engine::FOLDERS.iter().map(|(_, folder)| *folder));
    let listing = source::git(project, &args)?;
    let mut tree = Tree::new();
    for path in listing.split('\0').filter(|path| !path.is_empty()).map(str::to_string).chain(roots.iter().cloned()) {
        let on_disk = project.join(&path);
        if on_disk.is_file() && !belongs_to_project(&path) {
            tree.insert(path, files::read(&on_disk)?);
        }
    }
    let entry = std::fs::read(project.join(engine::ENTRY)).unwrap_or_default();
    if tree.get(engine::IMPORT).is_some_and(|import| files::same(import, &entry)) {
        tree.remove(engine::IMPORT);
    }
    Ok(tree)
}

fn belongs_to_project(path: &str) -> bool {
    path == engine::RUNBOOK || path.split('/').any(|part| LOCAL_STATE.contains(&part) || part.ends_with(".egg-info"))
}

fn read_tree(folder: &Path) -> Result<Tree, Error> {
    let mut tree = Tree::new();
    for file in files::list(folder)? {
        tree.insert(files::slashed(&file), files::read(&folder.join(&file))?);
    }
    Ok(tree)
}

fn differing(left: &Tree, right: &Tree) -> Vec<String> {
    let paths: BTreeSet<&String> = left.keys().chain(right.keys()).collect();
    paths
        .into_iter()
        .filter(|path| match (left.get(*path), right.get(*path)) {
            (Some(one), Some(other)) => !files::same(one, other),
            _ => true,
        })
        .cloned()
        .collect()
}

fn diff(stage: &Path, to: &str) -> Result<String, Error> {
    std::fs::create_dir_all(stage.join(to)).map_err(|cause| files::io(stage, cause))?;
    let output = Command::new("git")
        .current_dir(stage)
        .args([
            "-c",
            "core.autocrlf=false",
            "-c",
            "core.quotepath=false",
            "diff",
            "--no-index",
            "--no-color",
            "--ignore-cr-at-eol",
            "old",
            to,
        ])
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .map_err(|cause| Error::Git(cause.to_string()))?;
    match output.status.code() {
        Some(0) | Some(1) => Ok(String::from_utf8_lossy(&output.stdout).to_string()),
        _ => Err(Error::Git(String::from_utf8_lossy(&output.stderr).trim().to_string())),
    }
}

fn project_commits(project: &Path, roots: &BTreeSet<String>) -> Result<String, Error> {
    let point = source::git(project, &["log", "-1", "--format=%H", "--", record::RECORD_PATH])?;
    let point = point.trim();
    if point.is_empty() {
        return Ok(String::new());
    }
    let paths: Vec<String> = engine::FOLDERS
        .iter()
        .map(|(_, folder)| folder.to_string())
        .chain(roots.iter().cloned())
        .chain([format!(":(exclude){}", engine::RUNBOOK)])
        .collect();
    let since = source::log(project, &format!("{point}..HEAD"), &paths)?;
    let before = source::log(project, point, &paths)?;
    Ok(format!("{SINCE}\n\n{}\n\n{BEFORE}\n\n{}\n", since.trim_end(), before.trim_end()))
}

fn report(new: &Tree, record: &Record, newest: Version, by_source: &[String], by_project: &[String]) -> String {
    let manual = new
        .get(MANUAL)
        .map(|bytes| String::from_utf8_lossy(bytes).trim_end().to_string())
        .unwrap_or_else(|| "# Upgrade".to_string());
    let mut text = format!("{manual}\n\n## This upgrade\n\nThe `rusu upgrade` command wrote this section, and it is never edited by hand.\n\n");
    text.push_str(&format!("The upgrade runs from version {} to version {newest} of `{}`.\n\n", record.version, record.source));
    text.push_str(&format!(
        "- The source's diff is `{WORKSPACE}/source.diff`, and its commits are in `{WORKSPACE}/source-commits.txt`.\n- The project's diff is `{WORKSPACE}/project.diff`, and its commits are in `{WORKSPACE}/project-commits.txt`.\n"
    ));
    for (title, paths) in [("The source changed these files.", by_source), ("The project changed these files.", by_project)] {
        text.push_str(&format!("\n{title}\n\n"));
        for path in paths {
            text.push_str(&format!("- `{path}`\n"));
        }
    }
    text
}

fn project_of(record_path: &Path) -> PathBuf {
    record_path.parent().and_then(Path::parent).map(Path::to_path_buf).unwrap_or_default()
}
