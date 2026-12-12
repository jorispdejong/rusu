use std::collections::BTreeSet;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};

use crate::error::Error;
use crate::plans::paths;

pub const SHORT_SHA_LENGTH: usize = 8;
pub const HOOK_PINNED_VARIABLES: [&str; 2] = ["GIT_DIR", "GIT_WORK_TREE"];

const PATHSPEC_CHUNK: usize = 150;

pub fn repo_root(start: &Path) -> Result<PathBuf, Error> {
    let mut command = Command::new("git");
    command.args(["rev-parse", "--show-toplevel"]).current_dir(start);
    for variable in HOOK_PINNED_VARIABLES {
        command.env_remove(variable);
    }
    let output = command.output().map_err(|_| missing_git())?;
    if !output.status.success() {
        return Err(Error::Refused("not inside a git repository".to_string()));
    }
    Ok(paths::real(Path::new(String::from_utf8_lossy(&output.stdout).trim())))
}

pub fn head(root: &Path) -> Result<String, Error> {
    run(&["rev-parse", "HEAD"], root)?.ok_or_else(|| Error::Refused("could not resolve HEAD".to_string()))
}

pub fn tracked_files(root: &Path, relpaths: &[String]) -> Result<Vec<String>, Error> {
    list_files(root, &["ls-files", "-z"], relpaths)
}

pub fn ignored_tracked_files(root: &Path, relpaths: &[String]) -> Result<Vec<String>, Error> {
    list_files(root, &["ls-files", "-z", "--cached", "--ignored", "--exclude-standard"], relpaths)
}

pub fn untracked_files(root: &Path, relpaths: &[String]) -> Result<Vec<String>, Error> {
    list_files(root, &["ls-files", "-z", "--others", "--exclude-standard"], relpaths)
}

pub fn dirty_files(root: &Path, relpaths: &[String]) -> Result<Vec<String>, Error> {
    let files: BTreeSet<String> = list_files(root, &["diff", "--name-only", "-z", "HEAD"], relpaths)?.into_iter().collect();
    Ok(files.into_iter().collect())
}

pub fn live_paths(root: &Path) -> Result<BTreeSet<String>, Error> {
    let out = run(&["ls-tree", "-r", "--name-only", "-z", "HEAD"], root)?.ok_or_else(|| Error::Refused("could not list HEAD tree".to_string()))?;
    Ok(out.split('\0').filter(|part| !part.is_empty()).map(str::to_string).collect())
}

pub fn known_commits(root: &Path, shas: &[String]) -> Result<BTreeSet<String>, Error> {
    let mut known = BTreeSet::new();
    for chunk in chunked(shas) {
        let stdin = chunk.iter().map(|sha| format!("{sha}^{{commit}}")).collect::<Vec<_>>().join("\n") + "\n";
        let Some(out) = run_with_input(&["cat-file", "--batch-check"], &stdin, root)? else {
            continue;
        };
        for (sha, line) in chunk.iter().zip(out.lines()) {
            if !line.ends_with(" missing") {
                known.insert(sha.clone());
            }
        }
    }
    Ok(known)
}

pub fn chunked(items: &[String]) -> std::slice::Chunks<'_, String> {
    items.chunks(PATHSPEC_CHUNK)
}

pub fn run<S: AsRef<str>>(args: &[S], cwd: &Path) -> Result<Option<String>, Error> {
    let output = Command::new("git")
        .args(args.iter().map(AsRef::as_ref))
        .current_dir(cwd)
        .env_remove(HOOK_PINNED_VARIABLES[0])
        .env_remove(HOOK_PINNED_VARIABLES[1])
        .output()
        .map_err(|_| missing_git())?;
    if !output.status.success() {
        return Ok(None);
    }
    Ok(Some(String::from_utf8_lossy(&output.stdout).trim().to_string()))
}

fn run_with_input(args: &[&str], stdin: &str, cwd: &Path) -> Result<Option<String>, Error> {
    let mut child = Command::new("git")
        .args(args)
        .current_dir(cwd)
        .env_remove(HOOK_PINNED_VARIABLES[0])
        .env_remove(HOOK_PINNED_VARIABLES[1])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .spawn()
        .map_err(|_| missing_git())?;
    let text = stdin.to_string();
    let pipe = child.stdin.take();
    let writer = std::thread::spawn(move || {
        if let Some(mut pipe) = pipe {
            let _ = pipe.write_all(text.as_bytes());
        }
    });
    let output = child.wait_with_output().map_err(|cause| Error::Git(cause.to_string()))?;
    let _ = writer.join();
    if !output.status.success() {
        return Ok(None);
    }
    Ok(Some(String::from_utf8_lossy(&output.stdout).to_string()))
}

fn list_files(root: &Path, command: &[&str], relpaths: &[String]) -> Result<Vec<String>, Error> {
    let mut files = Vec::new();
    for chunk in chunked(relpaths) {
        let mut args: Vec<&str> = command.to_vec();
        args.push("--");
        args.extend(chunk.iter().map(String::as_str));
        let out = run(&args, root)?.ok_or_else(|| Error::Refused(format!("git {} failed for {}", command[0], chunk.join(" "))))?;
        files.extend(out.split('\0').filter(|part| !part.is_empty()).map(str::to_string));
    }
    Ok(files)
}

fn missing_git() -> Error {
    Error::Refused("git is not installed or not on PATH".to_string())
}
