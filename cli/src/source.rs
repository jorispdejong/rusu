use std::path::Path;
use std::process::Command;

use crate::error::Error;
use crate::version::Version;

pub fn versions(source: &str) -> Result<Vec<Version>, Error> {
    let output = Command::new("git")
        .args(["ls-remote", "--tags", "--refs", "--", source])
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .map_err(|cause| Error::Git(cause.to_string()))?;
    if !output.status.success() {
        return Err(Error::Git(String::from_utf8_lossy(&output.stderr).trim().to_string()));
    }
    let mut found = parse_tags(&String::from_utf8_lossy(&output.stdout));
    found.sort();
    Ok(found)
}

pub fn newest(source: &str) -> Result<Version, Error> {
    versions(source)?.pop().ok_or_else(|| Error::NoVersions(source.to_string()))
}

pub fn clone(source: &str, version: Version, into: &Path) -> Result<(), Error> {
    let output = Command::new("git")
        .args(["clone", "--quiet", "--depth", "1", "--config", "core.autocrlf=false", "--branch", &version.tag(), "--", source])
        .arg(into)
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .map_err(|cause| Error::Git(cause.to_string()))?;
    if output.status.success() {
        Ok(())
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
