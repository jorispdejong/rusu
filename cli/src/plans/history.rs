use std::cell::OnceCell;
use std::collections::{BTreeSet, HashMap, HashSet};
use std::path::{Path, PathBuf};
use std::rc::Rc;

use crate::error::Error;
use crate::plans::git;
use crate::plans::history_reads::{read_range_commits, read_range_parents, read_range_renames, Commit, RangeCommits, Rename};

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct RenameStep {
    pub sha: String,
    pub src: String,
    pub dst: String,
}

pub struct RangeRead {
    root: PathBuf,
    span: String,
    commits: RangeCommits,
    renames: OnceCell<Vec<Rename>>,
}

impl RangeRead {
    fn new(root: &Path, span: String) -> Result<RangeRead, Error> {
        let commits = read_range_commits(root, &span)?;
        Ok(RangeRead {
            root: root.to_path_buf(),
            span,
            commits,
            renames: OnceCell::new(),
        })
    }

    fn commits_for(&self, relpath: &str, excluded: &HashSet<String>) -> Vec<Commit> {
        let Some(touching) = self.commits.touched.get(relpath) else {
            return Vec::new();
        };
        touching
            .iter()
            .filter(|full| !excluded.contains(*full))
            .filter_map(|full| self.commits.commits.get(full).cloned())
            .collect()
    }

    fn renames(&self) -> Result<&Vec<Rename>, Error> {
        if let Some(renames) = self.renames.get() {
            return Ok(renames);
        }
        let read = read_range_renames(&self.root, &self.span)?;
        Ok(self.renames.get_or_init(|| read))
    }
}

pub struct Window {
    read: Rc<RangeRead>,
    excluded: HashSet<String>,
}

impl Window {
    pub fn commits_for(&self, relpath: &str) -> Vec<Commit> {
        self.read.commits_for(relpath, &self.excluded)
    }

    pub fn rename_trail(&self, oldpath: &str) -> Result<Vec<RenameStep>, Error> {
        let mut steps = Vec::new();
        let mut current = oldpath.to_string();
        for rename in self.read.renames()?.iter().rev() {
            if self.excluded.contains(&rename.full_sha) {
                continue;
            }
            if rename.src == current {
                steps.push(RenameStep {
                    sha: rename.sha.clone(),
                    src: rename.src.clone(),
                    dst: rename.dst.clone(),
                });
                current = rename.dst.clone();
            }
        }
        Ok(steps)
    }
}

pub fn windows(root: &Path, shas: &BTreeSet<String>) -> Result<HashMap<String, Window>, Error> {
    let mut windows = HashMap::new();
    if shas.is_empty() {
        return Ok(windows);
    }
    let wanted: Vec<String> = shas.iter().cloned().collect();
    let known: Vec<String> = git::known_commits(root, &wanted)?.into_iter().collect();
    let Some(base) = octopus_base(root, &known)? else {
        for sha in known {
            let window = own_window(root, &sha)?;
            windows.insert(sha, window);
        }
        return Ok(windows);
    };
    let span = format!("{base}..HEAD");
    let shared = Rc::new(RangeRead::new(root, span.clone())?);
    let parent_map = read_range_parents(root, &span)?;
    for sha in known {
        let window = if sha == base {
            Window {
                read: Rc::clone(&shared),
                excluded: HashSet::new(),
            }
        } else if parent_map.contains_key(&sha) {
            Window {
                read: Rc::clone(&shared),
                excluded: reachable(&sha, &parent_map),
            }
        } else {
            own_window(root, &sha)?
        };
        windows.insert(sha, window);
    }
    Ok(windows)
}

fn own_window(root: &Path, sha: &str) -> Result<Window, Error> {
    Ok(Window {
        read: Rc::new(RangeRead::new(root, format!("{sha}..HEAD"))?),
        excluded: HashSet::new(),
    })
}

fn octopus_base(root: &Path, shas: &[String]) -> Result<Option<String>, Error> {
    if shas.len() == 1 {
        return git::run(&["rev-parse", "--verify", "--quiet", &format!("{}^{{commit}}", shas[0])], root);
    }
    let mut base: Option<String> = None;
    for chunk in git::chunked(shas) {
        let mut args = vec!["merge-base".to_string(), "--octopus".to_string()];
        args.extend(base.iter().cloned());
        args.extend(chunk.iter().cloned());
        base = git::run(&args, root)?;
        if base.is_none() {
            return Ok(None);
        }
    }
    Ok(base)
}

fn reachable(sha: &str, parent_map: &HashMap<String, Vec<String>>) -> HashSet<String> {
    let mut seen = HashSet::from([sha.to_string()]);
    let mut stack = vec![sha.to_string()];
    while let Some(current) = stack.pop() {
        for parent in parent_map.get(&current).into_iter().flatten() {
            if parent_map.contains_key(parent) && seen.insert(parent.clone()) {
                stack.push(parent.clone());
            }
        }
    }
    seen
}
