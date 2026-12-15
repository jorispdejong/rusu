use std::path::Path;
use std::sync::atomic::{AtomicU32, Ordering};

use crate::engine::{self, ENTRY, IMPORT, IMPORT_LINE, PROMPTS, ROOT};
use crate::error::Error;
use crate::files;
use crate::hooks;
use crate::record::{self, Record};
use crate::source;
use crate::version::Version;

static RUNS: AtomicU32 = AtomicU32::new(0);

pub fn run(project: &Path, args: &[String]) -> Result<String, Error> {
    let address = match args {
        [] => crate::HOME.to_string(),
        [flag, address] if flag == "--source" => address.clone(),
        _ => return Err(Error::Usage("usage: rusu init [--source <address>]".to_string())),
    };
    execute(project, &address)
}

pub fn execute(project: &Path, address: &str) -> Result<String, Error> {
    if !project.join(".git").exists() {
        return Err(Error::NoRepository(project.display().to_string()));
    }
    let record_path = project.join(record::RECORD_PATH);
    if record_path.is_file() {
        return Err(Error::Installed(record::read(&record_path)?.version.to_string()));
    }
    let version = source::newest(address)?;
    let clone = std::env::temp_dir().join(format!("rusu-init-{}-{}", std::process::id(), RUNS.fetch_add(1, Ordering::SeqCst)));
    let result = source::clone(address, version, &clone).and_then(|()| place(&clone, project, address, version));
    files::remove_tree(&clone);
    let placed = result?;
    let hook = hooks::install::run(project, &[]);
    record::write(&record_path, &Record { source: address.to_string(), version })?;
    let mut text = format!("installed: Rusu {version} from {address}");
    if placed.is_import_added {
        text.push_str(&format!("\nadded the line {IMPORT_LINE} to {IMPORT}"));
    }
    if let Err(cause) = hook {
        text.push_str(&format!("\nthe git hook is not installed: {cause}"));
    }
    if !placed.left.is_empty() {
        text.push_str("\nleft as the project holds them:");
        for path in placed.left {
            text.push_str(&format!("\n  {path}"));
        }
    }
    Ok(text)
}

struct Placed {
    left: Vec<String>,
    is_import_added: bool,
}

fn place(clone: &Path, project: &Path, address: &str, version: Version) -> Result<Placed, Error> {
    engine::require(clone, address, version)?;
    for (from, to) in engine::held(clone) {
        let target = project.join(to);
        if target.exists() {
            std::fs::remove_dir_all(&target).map_err(|cause| files::io(&target, cause))?;
        }
        files::copy_tree(&clone.join(from), &target)?;
    }
    let is_import_added = clone.join(ROOT).join(IMPORT).is_file() && add_import(project)?;
    let mut left = place_absent(&clone.join(ROOT), project, Path::new(""))?;
    left.extend(place_absent(&clone.join(PROMPTS.0), project, Path::new(PROMPTS.1))?);
    left.retain(|path| path != IMPORT || project.join(IMPORT).is_symlink());
    Ok(Placed { left, is_import_added })
}

fn add_import(project: &Path) -> Result<bool, Error> {
    let target = project.join(IMPORT);
    if !target.exists() {
        return Ok(false);
    }
    let present = files::read(&target)?;
    let entry = std::fs::read(project.join(ENTRY)).unwrap_or_default();
    if files::same(&present, &entry) {
        std::fs::remove_file(&target).map_err(|cause| files::io(&target, cause))?;
        return Ok(false);
    }
    if target.is_symlink() {
        return Ok(false);
    }
    if String::from_utf8_lossy(&present).lines().any(|line| line.trim() == IMPORT_LINE) {
        return Ok(false);
    }
    let mut text = format!("{IMPORT_LINE}\n\n").into_bytes();
    text.extend(present);
    files::write(&target, &text)?;
    Ok(true)
}

fn place_absent(from: &Path, project: &Path, into: &Path) -> Result<Vec<String>, Error> {
    let mut left = Vec::new();
    for file in files::list(from)? {
        let path = into.join(&file);
        let target = project.join(&path);
        if !target.exists() {
            files::copy(&from.join(&file), &target)?;
        } else if files::read(&target)? != files::read(&from.join(&file))? {
            left.push(files::slashed(&path));
        }
    }
    Ok(left)
}
