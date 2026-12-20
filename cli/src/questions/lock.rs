use std::fs::OpenOptions;
use std::io::{ErrorKind, Write};
use std::path::{Path, PathBuf};
use std::time::{Duration, Instant};

use crate::error::Error;
use crate::files;
use crate::questions::store;

pub const LOCK: &str = "_rusu/questions.lock";

const WAIT: Duration = Duration::from_secs(5);
const PAUSE: Duration = Duration::from_millis(5);

pub struct Lock {
    path: PathBuf,
}

impl Drop for Lock {
    fn drop(&mut self) {
        let _ = std::fs::remove_file(&self.path);
    }
}

pub fn hold(root: &Path) -> Result<Lock, Error> {
    hold_waiting(root, WAIT)
}

pub fn hold_waiting(root: &Path, wait: Duration) -> Result<Lock, Error> {
    store::require_rusu(root)?;
    let path = root.join(LOCK);
    let deadline = Instant::now() + wait;
    loop {
        match OpenOptions::new().write(true).create_new(true).open(&path) {
            Ok(mut file) => {
                let _ = writeln!(file, "{}", std::process::id());
                return Ok(Lock { path });
            }
            Err(cause) if held_by_another(&cause) => {
                if Instant::now() >= deadline {
                    return Err(if files::holds(&path) { held(&path, wait) } else { files::io(&path, cause) });
                }
                std::thread::sleep(PAUSE);
            }
            Err(cause) => return Err(files::io(&path, cause)),
        }
    }
}

fn held_by_another(cause: &std::io::Error) -> bool {
    cause.kind() == ErrorKind::AlreadyExists || (cfg!(windows) && cause.kind() == ErrorKind::PermissionDenied)
}

fn held(path: &Path, wait: Duration) -> Error {
    let holder = std::fs::read_to_string(path)
        .ok()
        .map(|text| text.trim().to_string())
        .filter(|pid| !pid.is_empty())
        .map(|pid| format!("process {pid}"))
        .unwrap_or_else(|| "a process that wrote no id".to_string());
    Error::Refused(format!(
        "{LOCK} stayed held for {} seconds, by {holder}. Another rusu questions command writes the questions now, or one that died left the lock behind: when no rusu questions command runs, delete {LOCK} and run the command again",
        wait.as_secs_f64()
    ))
}
