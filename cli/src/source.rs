use std::path::Path;
use std::process::Command;

use crate::error::Error;
use crate::version::Version;

pub fn versions(source: &str) -> Result<Vec<Version>, Error> {
    let listing = output(command().args(["ls-remote", "--tags", "--refs", "--", source]))?;
    let mut found = parse_tags(&listing);
    found.sort();
    Ok(found)
}

pub fn newest(source: &str) -> Result<Version, Error> {
    versions(source)?.pop().ok_or_else(|| Error::NoVersions(source.to_string()))
}

pub fn clone(source: &str, version: Version, into: &Path) -> Result<(), Error> {
    clone_with(&["--depth", "1", "--branch", &version.tag()], source, into)
}

pub fn clone_whole(source: &str, into: &Path) -> Result<(), Error> {
    clone_with(&["--no-checkout"], source, into)
}

pub fn enclosing_repository(folder: &Path) -> Result<Option<String>, Error> {
    match output(command().current_dir(folder).args(["rev-parse", "--absolute-git-dir"]).env("LC_ALL", "C")) {
        Ok(repository) => Ok(Some(repository.trim().to_string())),
        Err(Error::Git(cause)) if cause.contains("not a git repository") => Ok(None),
        Err(error) => Err(error),
    }
}

pub fn checkout(clone: &Path, version: Version) -> Result<(), Error> {
    git(clone, &["checkout", "--quiet", "--force", "--detach", &version.tag()]).map(|_| ())
}

pub fn log(folder: &Path, range: &str, paths: &[String]) -> Result<String, Error> {
    let mut args = vec!["log", "--format=commit %h%n%B", range, "--"];
    args.extend(paths.iter().map(String::as_str));
    git(folder, &args)
}

pub fn git(folder: &Path, args: &[&str]) -> Result<String, Error> {
    output(command().current_dir(folder).args(["-c", "core.quotepath=false"]).args(args))
}

pub fn command() -> Command {
    let mut command = Command::new("git");
    command.env_remove("GIT_DIR").env_remove("GIT_WORK_TREE");
    command
}

fn clone_with(options: &[&str], source: &str, into: &Path) -> Result<(), Error> {
    output(command().args(["clone", "--quiet", "--config", "core.autocrlf=false"]).args(options).args(["--", source]).arg(into)).map(|_| ())
}

fn output(command: &mut Command) -> Result<String, Error> {
    let output = command.output().map_err(|cause| Error::Git(cause.to_string()))?;
    if output.status.success() {
        Ok(String::from_utf8_lossy(&output.stdout).to_string())
    } else {
        Err(Error::Git(String::from_utf8_lossy(&output.stderr).trim().to_string()))
    }
}

pub fn parse_tags(listing: &str) -> Vec<Version> {
    listing
        .lines()
        .filter_map(|line| line.split_whitespace().nth(1))
        .filter_map(|reference| reference.strip_prefix("refs/tags/"))
        .filter_map(Version::from_tag)
        .collect()
}

#[cfg(test)]
mod tests {
    use super::parse_tags;
    use crate::version::Version;

    #[test]
    fn keeps_only_version_tags() {
        let listing = "aaa\trefs/tags/v0.2.0\nbbb\trefs/tags/nightly\nccc\trefs/tags/v0.10.1\nddd\trefs/heads/main\n";
        assert_eq!(parse_tags(listing), vec![Version::parse("0.2.0").unwrap(), Version::parse("0.10.1").unwrap()]);
    }
}
