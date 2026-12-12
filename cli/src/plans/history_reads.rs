use std::collections::HashMap;
use std::path::Path;

use crate::error::Error;
use crate::plans::git;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Commit {
    pub sha: String,
    pub subject: String,
    pub file_count: usize,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Rename {
    pub full_sha: String,
    pub sha: String,
    pub src: String,
    pub dst: String,
}

#[derive(Debug, Default)]
pub struct RangeCommits {
    pub commits: HashMap<String, Commit>,
    pub touched: HashMap<String, Vec<String>>,
}

pub fn read_range_commits(root: &Path, span: &str) -> Result<RangeCommits, Error> {
    let mut read = RangeCommits::default();
    let Some(out) = git::run(&["log", "--no-renames", "--name-only", "--format=%x00%H%x00%h%x00%s", span], root)? else {
        return Ok(read);
    };
    let mut full = String::new();
    for line in out.lines() {
        if let Some(header) = line.strip_prefix('\0') {
            let mut parts = header.splitn(3, '\0');
            full = parts.next().unwrap_or_default().to_string();
            let short = parts.next().unwrap_or_default().to_string();
            let subject = parts.next().unwrap_or_default().to_string();
            read.commits.insert(full.clone(), Commit { sha: short, subject, file_count: 0 });
            continue;
        }
        if line.trim().is_empty() || full.is_empty() {
            continue;
        }
        if let Some(commit) = read.commits.get_mut(&full) {
            commit.file_count += 1;
        }
        read.touched.entry(line.to_string()).or_default().push(full.clone());
    }
    Ok(read)
}

pub fn read_range_renames(root: &Path, span: &str) -> Result<Vec<Rename>, Error> {
    let Some(out) = git::run(&["log", "-M", "--name-status", "--format=%x00%H%x00%h", span], root)? else {
        return Ok(Vec::new());
    };
    let mut renames = Vec::new();
    let mut full = String::new();
    let mut short = String::new();
    for line in out.lines() {
        if let Some(header) = line.strip_prefix('\0') {
            let mut parts = header.splitn(2, '\0');
            full = parts.next().unwrap_or_default().to_string();
            short = parts.next().unwrap_or_default().to_string();
            continue;
        }
        let parts: Vec<&str> = line.split('\t').collect();
        if parts.len() == 3 && parts[0].starts_with('R') {
            renames.push(Rename {
                full_sha: full.clone(),
                sha: short.clone(),
                src: parts[1].to_string(),
                dst: parts[2].to_string(),
            });
        }
    }
    Ok(renames)
}

pub fn read_range_parents(root: &Path, span: &str) -> Result<HashMap<String, Vec<String>>, Error> {
    let Some(out) = git::run(&["rev-list", "--parents", span], root)? else {
        return Ok(HashMap::new());
    };
    let mut parents = HashMap::new();
    for line in out.lines() {
        let mut shas = line.split_whitespace().map(str::to_string);
        if let Some(sha) = shas.next() {
            parents.insert(sha, shas.collect());
        }
    }
    Ok(parents)
}

pub fn first_commit_for(root: &Path, relpath: &str) -> Result<Option<Commit>, Error> {
    let Some(out) = git::run(&["log", "--format=%H%x00%h%x00%s", "HEAD", "--", relpath], root)? else {
        return Ok(None);
    };
    let Some(last) = out.lines().last() else {
        return Ok(None);
    };
    let mut parts = last.splitn(3, '\0');
    let full = parts.next().unwrap_or_default();
    let short = parts.next().unwrap_or_default().to_string();
    let subject = parts.next().unwrap_or_default().to_string();
    Ok(Some(Commit {
        sha: short,
        subject,
        file_count: commit_file_count(root, full)?,
    }))
}

fn commit_file_count(root: &Path, full_sha: &str) -> Result<usize, Error> {
    let Some(out) = git::run(&["show", "--name-only", "--format=", "--no-renames", full_sha], root)? else {
        return Ok(0);
    };
    Ok(out.lines().filter(|line| !line.trim().is_empty()).count())
}
