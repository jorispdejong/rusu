use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU32, Ordering};

use crate::check;
use crate::engine::{self, PROMPTS, ROOT, SETUP, STARTERS};
use crate::error::Error;
use crate::files;
use crate::hooks::install::{self, HOOK};
use crate::json::{self, Value};
use crate::record::{self, Record};
use crate::setup;
use crate::source;
use crate::user;
use crate::version::Version;

pub const USAGE: &str = "usage: rusu init [--source <address> | --finish]";
pub const WORKSPACE: &str = SETUP.1;

const TARGET: &str = "rusu.toml";
const UNSETTLED: &str = "rusu";
const ORIGINALS: &str = "project";
const TEMPLATES: &str = "templates";
const RUSU: &str = "_rusu";

static RUNS: AtomicU32 = AtomicU32::new(0);

struct Conflict {
    name: String,
    needed: Vec<u8>,
    present: Option<Vec<u8>>,
}

pub fn run(project: &Path, args: &[String]) -> Result<String, Error> {
    match args {
        [] => execute(project, crate::HOME, Version::parse(crate::binary_version())),
        [flag] if flag == "--finish" => finish(project),
        [flag, address] if flag == "--source" => execute(project, address, Version::parse(crate::binary_version())),
        _ => Err(Error::Usage(USAGE.to_string())),
    }
}

pub fn execute(project: &Path, address: &str, binary: Option<Version>) -> Result<String, Error> {
    let has_repository = project.join(".git").exists();
    if !has_repository {
        if let Some(repository) = source::enclosing_repository(project)? {
            return Err(Error::InsideRepository(project.display().to_string(), repository));
        }
    }
    let record_path = project.join(record::RECORD_PATH);
    if record_path.is_file() {
        if setup::is_open(project) {
            let status = setup::go_on(project)?;
            if user::is_missing(project) {
                return Ok(format!("{status}\n{}", user::set_up(project)?));
            }
            return Ok(status);
        }
        if setup::remove_pointer(project)? {
            return Ok(format!("no setup is open, so its line is removed from {}", engine::ENTRY));
        }
        if user::is_missing(project) {
            return user::set_up(project);
        }
        return Err(Error::Installed(record::read(&record_path)?.version.to_string()));
    }
    let workspace = project.join(WORKSPACE);
    if workspace.join(TARGET).is_file() {
        return go_on(project, &workspace);
    }
    files::remove_tree(&workspace);
    let version = source::newest(address)?;
    check::refuse_older(binary, version)?;
    let target = Record { source: address.to_string(), version };
    let clone = std::env::temp_dir().join(format!("rusu-init-{}-{}", std::process::id(), RUNS.fetch_add(1, Ordering::SeqCst)));
    let result = source::clone(address, version, &clone).and_then(|()| {
        engine::require(&clone, address, version)?;
        if !has_repository {
            source::git(project, &["init", "--quiet"])?;
        }
        install(&clone, project, &target)
    });
    files::remove_tree(&clone);
    let text = result?;
    if has_repository {
        return Ok(text);
    }
    Ok(format!("created a git repository in {}\n{text}", project.display()))
}

pub fn finish(project: &Path) -> Result<String, Error> {
    let workspace = project.join(WORKSPACE);
    if project.join(record::RECORD_PATH).is_file() {
        if setup::is_open(project) {
            return setup::finish(project);
        }
    } else if workspace.join(TARGET).is_file() {
        return Err(Error::Refused(status(project, &workspace)?));
    }
    Err(Error::Refused(format!("no setup is open in {}", project.display())))
}

fn go_on(project: &Path, workspace: &Path) -> Result<String, Error> {
    if !unsettled(workspace)?.is_empty() {
        setup::place_pointer(project)?;
        return status(project, workspace);
    }
    complete(project, workspace, Vec::new())
}

fn install(clone: &Path, project: &Path, target: &Record) -> Result<String, Error> {
    place_engine(clone, project)?;
    let left = place_absent(&clone.join(PROMPTS.0), project, Path::new(PROMPTS.1))?;
    let mut conflicts = place_root(&clone.join(ROOT), project)?;
    match hook_conflict(project)? {
        Some(conflict) => conflicts.push(conflict),
        None => {
            install::run(project, &[])?;
        }
    }
    let workspace = project.join(WORKSPACE);
    open(&workspace, &conflicts, clone, target)?;
    if conflicts.is_empty() {
        return complete(project, &workspace, left);
    }
    setup::place_pointer(project)?;
    Ok(format!("{}{}", status(project, &workspace)?, kept(&left)))
}

fn place_engine(clone: &Path, project: &Path) -> Result<(), Error> {
    for (from, to) in engine::held(clone) {
        let target = project.join(to);
        if target.exists() {
            std::fs::remove_dir_all(&target).map_err(|cause| files::io(&target, cause))?;
        }
        files::copy_tree(&clone.join(from), &target)?;
    }
    Ok(())
}

fn place_root(from: &Path, project: &Path) -> Result<Vec<Conflict>, Error> {
    let mut conflicts = Vec::new();
    for path in files::list(from)? {
        let target = project.join(&path);
        if path.starts_with(RUSU) || !files::holds(&target) {
            files::copy(&from.join(&path), &target)?;
            continue;
        }
        let needed = files::read(&from.join(&path))?;
        let present = if target.exists() { Some(files::read(&target)?) } else { None };
        let is_settled = present.as_ref().is_some_and(|present| carries(&path, present, &needed)) || imports_by_link(project, &path);
        if !is_settled {
            conflicts.push(Conflict {
                name: files::slashed(&path),
                needed,
                present,
            });
        }
    }
    Ok(conflicts)
}

fn carries(path: &Path, present: &[u8], needed: &[u8]) -> bool {
    let present = String::from_utf8_lossy(present);
    let needed = String::from_utf8_lossy(needed);
    if path.extension().is_some_and(|extension| extension == "json") {
        return match (json::parse(&present), json::parse(&needed)) {
            (Ok(present), Ok(needed)) => has_settings(&present, &needed),
            _ => false,
        };
    }
    let present: Vec<&str> = present.lines().map(str::trim_end).collect();
    let needed: Vec<&str> = needed.trim_end().lines().map(str::trim_end).collect();
    needed.is_empty() || present.windows(needed.len()).any(|lines| lines == needed)
}

fn has_settings(present: &Value, needed: &Value) -> bool {
    match (present.as_object(), needed.as_object()) {
        (Some(_), Some(entries)) => entries.iter().all(|(key, value)| present.get(key).is_some_and(|held| has_settings(held, value))),
        _ => present == needed,
    }
}

fn imports_by_link(project: &Path, path: &Path) -> bool {
    path == Path::new(engine::IMPORT) && project.join(path).is_symlink() && project.join(path).canonicalize().ok() == project.join(engine::ENTRY).canonicalize().ok()
}

fn hook_conflict(project: &Path) -> Result<Option<Conflict>, Error> {
    let path = hook_path(project)?;
    if !files::holds(&path) {
        return Ok(None);
    }
    let present = if path.exists() { Some(files::read(&path)?) } else { None };
    if present.as_ref().is_some_and(|present| String::from_utf8_lossy(present).contains(HOOK.marker)) {
        return Ok(None);
    }
    let needed: Vec<&str> = HOOK.source.lines().filter(|line| !line.contains(HOOK.marker)).collect();
    Ok(Some(Conflict {
        name: HOOK.name.to_string(),
        needed: format!("{}\n", needed.join("\n")).into_bytes(),
        present,
    }))
}

fn hook_path(project: &Path) -> Result<PathBuf, Error> {
    Ok(install::hooks_dir(project)?.join(HOOK.name))
}

fn open(workspace: &Path, conflicts: &[Conflict], clone: &Path, target: &Record) -> Result<(), Error> {
    for conflict in conflicts {
        files::write(&workspace.join(UNSETTLED).join(&conflict.name), &conflict.needed)?;
        if let Some(present) = &conflict.present {
            files::write(&workspace.join(ORIGINALS).join(&conflict.name), present)?;
        }
    }
    files::copy_tree(&clone.join(STARTERS.0), &workspace.join(TEMPLATES))?;
    files::copy_tree(&clone.join(SETUP.0), workspace)?;
    record::write(&workspace.join(TARGET), target)
}

fn complete(project: &Path, workspace: &Path, mut left: Vec<String>) -> Result<String, Error> {
    let target = record::read(&workspace.join(TARGET))?;
    left.extend(place_absent(&workspace.join(TEMPLATES), project, Path::new(STARTERS.1))?);
    let installed = format!("installed: Rusu {} from {}{}", target.version, target.source, kept(&left));
    if !setup::is_open(project) {
        record::write(&project.join(record::RECORD_PATH), &target)?;
        files::remove_tree(workspace);
        return Ok(installed);
    }
    setup::place_pointer(project)?;
    record::write(&project.join(record::RECORD_PATH), &target)?;
    for folder in [UNSETTLED, ORIGINALS, TEMPLATES] {
        files::remove_tree(&workspace.join(folder));
    }
    let held = workspace.join(TARGET);
    std::fs::remove_file(&held).map_err(|cause| files::io(&held, cause))?;
    Ok(format!("{installed}\n{}", setup::status(project)?))
}

fn status(project: &Path, workspace: &Path) -> Result<String, Error> {
    let version: Version = record::read(&workspace.join(TARGET))?.version;
    let names = unsettled(workspace)?;
    if names.is_empty() {
        return Ok(format!("an install of Rusu {version} is open, and every file is settled: run `rusu init`"));
    }
    Ok(format!(
        "an install of Rusu {version} is open, because the project already holds these files:{}\n{}",
        listed(project, &names)?,
        instruction()
    ))
}

fn unsettled(workspace: &Path) -> Result<Vec<String>, Error> {
    Ok(files::list(&workspace.join(UNSETTLED))?.iter().map(|path| files::slashed(path)).collect())
}

fn listed(project: &Path, names: &[String]) -> Result<String, Error> {
    let mut text = String::new();
    for name in names {
        text.push_str(&format!("\n  {name}"));
        if name == HOOK.name {
            text.push_str(&format!(", at {}", hook_path(project)?.display()));
        }
    }
    Ok(text)
}

fn instruction() -> String {
    format!(
        "{WORKSPACE}/{UNSETTLED}/ holds what Rusu needs in each, and {WORKSPACE}/{ORIGINALS}/ holds a copy of what the project had.\nWhat Rusu needs is added to the file, and the project's own content stays in it. CLAUDE.md needs one line, @AGENTS.md, beside its own lines. The text of Rusu stands above the rest in AGENTS.md, and below the rest in the git hook.\nSettle each file with the user in the project itself, then delete it from {WORKSPACE}/{UNSETTLED}/. Run `rusu init` when none is left."
    )
}

fn kept(paths: &[String]) -> String {
    if paths.is_empty() {
        return String::new();
    }
    format!("\nleft as the project holds them:\n  {}", paths.join("\n  "))
}

fn place_absent(from: &Path, project: &Path, into: &Path) -> Result<Vec<String>, Error> {
    let mut left = Vec::new();
    for file in files::list(from)? {
        let path = into.join(&file);
        let target = project.join(&path);
        if !files::holds(&target) {
            files::copy(&from.join(&file), &target)?;
        } else if !target.exists() || !files::same(&files::read(&from.join(&file))?, &files::read(&target)?) {
            left.push(files::slashed(&path));
        }
    }
    Ok(left)
}
