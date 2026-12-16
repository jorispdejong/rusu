use std::path::Path;

use crate::engine::{self, SETUP};
use crate::error::Error;
use crate::files;

pub const POINTER: &str = "The setup of this project is not done while `_rusu/.init/` exists. Before any other work, run `rusu init` in the top folder of the project and follow what it prints.";

const REQUIRED: &str = "The project";
const BLANK_PROGRESS: &str = include_str!("../../setup/progress.md");
const BLANK_PROMPT: &str = include_str!("../../setup/set-up-project.md");
const PROMPT: &str = "set-up-project.md";
const PROGRESS: &str = "progress.md";
const PARTS: &str = "## Parts";
const SKIPPED: &str = "-";
const ANSWERED: [&str; 3] = ["x", "X", SKIPPED];

pub fn is_open(project: &Path) -> bool {
    [PROGRESS, PROMPT].iter().any(|name| project.join(SETUP.1).join(name).is_file())
}

pub fn go_on(project: &Path) -> Result<String, Error> {
    for (name, blank) in [(PROGRESS, BLANK_PROGRESS), (PROMPT, BLANK_PROMPT)] {
        let path = project.join(SETUP.1).join(name);
        if !path.is_file() {
            files::write(&path, blank.as_bytes())?;
        }
    }
    place_pointer(project)?;
    status(project)
}

pub fn status(project: &Path) -> Result<String, Error> {
    let open = open_parts(project)?;
    if open.is_empty() {
        return Ok("every part of the setup has its answer: run `rusu init --finish`".to_string());
    }
    Ok(format!(
        "the setup is open: read {}/{PROMPT} and follow it\nthese parts are not done:\n  {}",
        SETUP.1,
        open.join("\n  ")
    ))
}

pub fn finish(project: &Path) -> Result<String, Error> {
    if !project.join(SETUP.1).join(PROGRESS).is_file() {
        return Err(Error::Refused(format!("{}/{PROGRESS} is gone: run `rusu init`, which writes it again", SETUP.1)));
    }
    let open = open_parts(project)?;
    if !open.is_empty() {
        return Err(Error::Refused(format!("these parts of the setup are not done in {}/{PROGRESS}:\n  {}", SETUP.1, open.join("\n  "))));
    }
    remove_pointer(project)?;
    files::remove_tree(&project.join(SETUP.1));
    Ok("the setup is done".to_string())
}

pub fn place_pointer(project: &Path) -> Result<(), Error> {
    let Some(text) = entry(project)? else {
        return Ok(());
    };
    if text.lines().any(is_pointer) {
        return Ok(());
    }
    let mut lines: Vec<&str> = text.split_inclusive('\n').collect();
    let Some(title) = lines.iter().position(|line| line.trim_end() == engine::ENTRY_TITLE) else {
        return Ok(());
    };
    let ending = if lines[title].ends_with("\r\n") { "\r\n" } else { "\n" };
    let pointer = format!("{POINTER}{ending}{ending}");
    lines.insert(title, &pointer);
    files::write(&project.join(engine::ENTRY), lines.concat().as_bytes())
}

pub fn remove_pointer(project: &Path) -> Result<bool, Error> {
    let Some(text) = entry(project)? else {
        return Ok(false);
    };
    let mut lines: Vec<&str> = text.split_inclusive('\n').collect();
    let Some(pointer) = lines.iter().position(|line| is_pointer(line)) else {
        return Ok(false);
    };
    let has_blank_after = lines.get(pointer + 1).is_some_and(|line| line.trim().is_empty());
    lines.drain(pointer..=pointer + usize::from(has_blank_after));
    files::write(&project.join(engine::ENTRY), lines.concat().as_bytes())?;
    Ok(true)
}

fn is_answered(mark: &str, name: &str) -> bool {
    ANSWERED.contains(&mark) && !(mark == SKIPPED && name == REQUIRED)
}

fn is_pointer(line: &str) -> bool {
    line.trim_end() == POINTER
}

fn entry(project: &Path) -> Result<Option<String>, Error> {
    let path = project.join(engine::ENTRY);
    if path.is_symlink() || !path.is_file() {
        return Ok(None);
    }
    Ok(String::from_utf8(files::read(&path)?).ok())
}

fn open_parts(project: &Path) -> Result<Vec<String>, Error> {
    let path = project.join(SETUP.1).join(PROGRESS);
    let text = String::from_utf8_lossy(&files::read(&path)?).into_owned();
    let parts: Vec<(&str, &str)> = text
        .lines()
        .skip_while(|line| line.trim_end() != PARTS)
        .filter_map(|line| line.trim().strip_prefix("- [")?.split_once(']'))
        .collect();
    if parts.is_empty() {
        return Err(Error::Refused(format!("{}/{PROGRESS} lists no part of the setup under `{PARTS}`", SETUP.1)));
    }
    Ok(parts
        .iter()
        .filter(|(mark, name)| !is_answered(mark.trim(), name.trim()))
        .map(|(_, name)| name.trim().to_string())
        .collect())
}
