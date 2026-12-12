use std::path::{Path, PathBuf};
use std::process::Command;

use crate::command;
use crate::error::Error;
use crate::plans::{git, paths};

pub const USAGE: &str = "usage: rusu hooks install\n\nWrite the pre-commit and the post-commit hook this command carries into the hooks folder of this clone. It replaces a hook that carries the marker of Rusu and refuses to replace one that does not.";

pub const PRE_COMMIT: &str = include_str!("pre-commit");
pub const POST_COMMIT: &str = include_str!("post-commit");

pub struct Hook {
    pub name: &'static str,
    pub source: &'static str,
    pub marker: &'static str,
}

pub const HOOKS: [Hook; 2] = [
    Hook {
        name: "pre-commit",
        source: PRE_COMMIT,
        marker: "rusu-pre-commit-hook",
    },
    Hook {
        name: "post-commit",
        source: POST_COMMIT,
        marker: "rusu-post-commit-hook",
    },
];

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &[], USAGE)?;
    if !parsed.positionals.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }
    let hooks_dir = hooks_dir(&git::repo_root(start)?)?;
    std::fs::create_dir_all(&hooks_dir).map_err(|cause| Error::Io(hooks_dir.display().to_string(), cause.to_string()))?;
    let mut lines = Vec::new();
    for hook in &HOOKS {
        lines.push(install_one(hook, &hooks_dir.join(hook.name))?);
    }
    Ok(lines.join("\n"))
}

pub fn install_one(hook: &Hook, destination: &Path) -> Result<String, Error> {
    if !hook.source.contains(hook.marker) {
        return Err(Error::Refused(format!(
            "the {} hook this command carries does not carry its marker '{}'.\nA future re-install would refuse to recognize it as ours.",
            hook.name, hook.marker
        )));
    }
    if destination.exists() {
        let present = std::fs::read(destination).map_err(|cause| Error::Io(destination.display().to_string(), cause.to_string()))?;
        if !String::from_utf8_lossy(&present).contains(hook.marker) {
            return Err(Error::Refused(format!(
                "a different {} hook already exists at {}.\nInspect it and merge by hand, then re-run.",
                hook.name,
                destination.display()
            )));
        }
    }
    std::fs::write(destination, hook.source).map_err(|cause| Error::Io(destination.display().to_string(), cause.to_string()))?;
    make_executable(destination)?;
    Ok(format!("installed {} hook -> {}", hook.name, destination.display()))
}

pub fn hooks_dir(root: &Path) -> Result<PathBuf, Error> {
    let mut command = Command::new("git");
    command.args(["rev-parse", "--git-path", "hooks"]).current_dir(root);
    for variable in git::HOOK_PINNED_VARIABLES {
        command.env_remove(variable);
    }
    let output = command.output().map_err(|_| Error::Refused("git is not installed or not on PATH".to_string()))?;
    if !output.status.success() {
        return Err(Error::Refused("could not locate the git hooks folder".to_string()));
    }
    Ok(paths::real(&root.join(String::from_utf8_lossy(&output.stdout).trim())))
}

#[cfg(unix)]
fn make_executable(path: &Path) -> Result<(), Error> {
    use std::os::unix::fs::PermissionsExt;
    let mut permissions = std::fs::metadata(path).map_err(|cause| Error::Io(path.display().to_string(), cause.to_string()))?.permissions();
    permissions.set_mode(permissions.mode() | 0o111);
    std::fs::set_permissions(path, permissions).map_err(|cause| Error::Io(path.display().to_string(), cause.to_string()))
}

#[cfg(not(unix))]
fn make_executable(_path: &Path) -> Result<(), Error> {
    Ok(())
}
