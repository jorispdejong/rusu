use std::path::{Path, PathBuf};

use crate::error::Error;
use crate::files;
use crate::hooks::install;
use crate::plans::{git, paths};
use crate::record;
use crate::setup;

pub const GUIDE: &str = "_rusu/docs/SET_UP_USER.md";

const FOLDER: &str = "_rusu";
const USER: &str = "_rusu/USER.md";
const DETAILS: &str = "_rusu/user";
const WINDOWS_PRIVILEGE_NOT_HELD: i32 = 1314;

pub fn is_missing(project: &Path) -> bool {
    project.join(record::RECORD_PATH).is_file() && project.join(GUIDE).is_file() && !project.join(USER).exists()
}

pub fn notice(start: &Path) -> Option<String> {
    let project = git::repo_root(start).ok()?;
    if setup::is_open(&project) || !is_missing(&project) {
        return None;
    }
    if main_checkout(&project).is_some_and(|main| main.join(USER).is_file()) {
        return Some(format!(
            "this worktree has no {USER} yet: run `rusu init` in {} before any other work, which links the one of the main checkout",
            project.display()
        ));
    }
    Some(format!("this user is not set up yet: run `rusu init` in {} before any other work", project.display()))
}

pub fn with_notice(result: Result<String, Error>, start: &Path) -> Result<String, Error> {
    match result {
        Ok(text) => Ok(noted(text, start)),
        Err(Error::Findings(text)) => Err(Error::Findings(noted(text, start))),
        other => other,
    }
}

pub fn set_up(project: &Path) -> Result<String, Error> {
    let hook = match install::run(project, &[]) {
        Err(Error::Refused(cause)) => cause,
        other => other?,
    };
    let instruction = format!("this user is not set up yet: read {GUIDE} and follow it");
    let Some(main) = main_checkout(project) else {
        return Ok(format!("{hook}\n{instruction}"));
    };
    if !main.join(USER).is_file() {
        return Ok(format!(
            "{hook}\n{instruction}\nthis is a worktree: write {USER} and {DETAILS}/ in the main checkout, {}, then run `rusu init` here again, which links them",
            main.display()
        ));
    }
    link(&main, project)?;
    Ok(format!("{hook}\nlinked {USER} and {DETAILS}/ to those of {}: read {USER}", main.display()))
}

fn noted(text: String, start: &Path) -> String {
    match notice(start) {
        Some(notice) if text.is_empty() => notice,
        Some(notice) => format!("{text}\n\n{notice}"),
        None => text,
    }
}

fn main_checkout(project: &Path) -> Option<PathBuf> {
    let listed = git::run(&["worktree", "list", "--porcelain"], project).ok()??;
    let main = paths::real(Path::new(listed.lines().next()?.strip_prefix("worktree ")?));
    (main != paths::real(project) && main.join(FOLDER).is_dir()).then_some(main)
}

fn link(main: &Path, project: &Path) -> Result<(), Error> {
    let details = main.join(DETAILS);
    std::fs::create_dir_all(&details).map_err(|cause| files::io(&details, cause))?;
    let own_details = project.join(DETAILS);
    if !own_details.exists() {
        replace_link(&own_details)?;
        link_folder(&details, &own_details).map_err(|cause| link_error(&own_details, cause))?;
    }
    let own_user = project.join(USER);
    replace_link(&own_user)?;
    link_file(&main.join(USER), &own_user).map_err(|cause| link_error(&own_user, cause))
}

fn link_error(path: &Path, cause: std::io::Error) -> Error {
    if cause.raw_os_error() != Some(WINDOWS_PRIVILEGE_NOT_HELD) {
        return files::io(path, cause);
    }
    Error::Refused(format!(
        "Windows does not let this user create the link {}: turn on Developer Mode in the settings of Windows, then run `rusu init` here again",
        path.display()
    ))
}

fn replace_link(path: &Path) -> Result<(), Error> {
    if !path.is_symlink() {
        return Ok(());
    }
    std::fs::remove_file(path)
        .or_else(|cause| std::fs::remove_dir(path).map_err(|_| cause))
        .map_err(|cause| files::io(path, cause))
}

#[cfg(unix)]
fn link_file(from: &Path, to: &Path) -> std::io::Result<()> {
    std::os::unix::fs::symlink(from, to)
}

#[cfg(unix)]
fn link_folder(from: &Path, to: &Path) -> std::io::Result<()> {
    std::os::unix::fs::symlink(from, to)
}

#[cfg(windows)]
fn link_file(from: &Path, to: &Path) -> std::io::Result<()> {
    std::os::windows::fs::symlink_file(from, to)
}

#[cfg(windows)]
fn link_folder(from: &Path, to: &Path) -> std::io::Result<()> {
    std::os::windows::fs::symlink_dir(from, to)
}

#[cfg(test)]
mod tests {
    use std::path::Path;

    use super::{link_error, WINDOWS_PRIVILEGE_NOT_HELD};
    use crate::error::Error;

    #[test]
    fn a_link_windows_refuses_names_the_setting_that_allows_it() {
        let refused = link_error(Path::new("USER.md"), std::io::Error::from_raw_os_error(WINDOWS_PRIVILEGE_NOT_HELD));
        assert!(matches!(&refused, Error::Refused(cause) if cause.contains("USER.md") && cause.contains("Developer Mode")), "{refused}");
        let other = link_error(Path::new("USER.md"), std::io::Error::from_raw_os_error(2));
        assert!(matches!(other, Error::Io(..)));
    }
}
