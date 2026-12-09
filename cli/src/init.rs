use std::path::Path;
use std::sync::atomic::{AtomicU32, Ordering};

use crate::engine::{self, FOLDERS, ROOT};
use crate::error::Error;
use crate::files;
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
    let left = result?;
    record::write(&record_path, &Record { source: address.to_string(), version })?;
    let mut text = format!("installed: Rusu {version} from {address}");
    if !left.is_empty() {
        text.push_str("\nleft as the project holds them:");
        for path in left {
            text.push_str(&format!("\n  {path}"));
        }
    }
    Ok(text)
}

fn place(clone: &Path, project: &Path, address: &str, version: Version) -> Result<Vec<String>, Error> {
    engine::require(clone, address, version)?;
    for (from, to) in FOLDERS {
        let target = project.join(to);
        if target.exists() {
            std::fs::remove_dir_all(&target).map_err(|cause| files::io(&target, cause))?;
        }
        files::copy_tree(&clone.join(from), &target)?;
    }
    let mut left = Vec::new();
    let root = clone.join(ROOT);
    for file in files::list(&root)? {
        let target = project.join(&file);
        if !target.exists() {
            files::copy(&root.join(&file), &target)?;
        } else if files::read(&target)? != files::read(&root.join(&file))? {
            left.push(files::slashed(&file));
        }
    }
    Ok(left)
}
