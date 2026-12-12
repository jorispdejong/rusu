use std::collections::{BTreeMap, BTreeSet};
use std::path::Path;

use crate::error::Error;
use crate::plans::git;
use crate::plans::history::{self, RenameStep};
use crate::plans::history_reads::{first_commit_for, Commit};
use crate::plans::paths::{self, covered_by};
use crate::plans::tree;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Finding {
    Changed { rel: String, commits: Vec<Commit> },
    Removed { rel: String, commits: Vec<Commit>, renames: Vec<RenameStep> },
    LostStamp { rel: String, stamp: String },
}

impl Finding {
    pub fn rel(&self) -> &str {
        match self {
            Finding::Changed { rel, .. } | Finding::Removed { rel, .. } | Finding::LostStamp { rel, .. } => rel,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Uncovered {
    pub rel: String,
    pub birth: Option<Commit>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Report {
    pub scope_rel: String,
    pub by_md: BTreeMap<String, Vec<Finding>>,
    pub uncovered: Vec<Uncovered>,
}

impl Report {
    pub fn new(scope_rel: &str) -> Report {
        Report {
            scope_rel: scope_rel.to_string(),
            by_md: BTreeMap::new(),
            uncovered: Vec::new(),
        }
    }

    pub fn has_drift(&self) -> bool {
        !self.by_md.is_empty() || !self.uncovered.is_empty()
    }

    pub fn findings_for(&self, md_id: &str) -> &[Finding] {
        self.by_md.get(md_id).map(Vec::as_slice).unwrap_or_default()
    }

    fn add(&mut self, md_id: &str, finding: Finding) {
        self.by_md.entry(md_id.to_string()).or_default().push(finding);
    }
}

type Stamps = BTreeMap<String, BTreeMap<String, String>>;

pub fn build_report(root: &Path) -> Result<Report, Error> {
    let boundary = tree::read_boundary(root)?;
    let stamps = collect_stamps(root)?;
    let mut report = Report::new(tree::PLAN_TREE_DIR);

    let live = git::live_paths(root)?;
    let wanted: BTreeSet<String> = stamps.values().flat_map(|by_md| by_md.values().cloned()).collect();
    let windows = history::windows(root, &wanted)?;

    for (rel, by_md) in &stamps {
        if covered_by(rel, &boundary.exclude) {
            continue;
        }
        let in_include = covered_by(rel, &boundary.include);
        let removed = !live.contains(rel);
        for (md_id, stamp) in by_md {
            let window = windows.get(stamp);
            if removed {
                let finding = match window {
                    None => Finding::Removed {
                        rel: rel.clone(),
                        commits: Vec::new(),
                        renames: Vec::new(),
                    },
                    Some(window) => Finding::Removed {
                        rel: rel.clone(),
                        commits: window.commits_for(rel),
                        renames: window.rename_trail(rel)?,
                    },
                };
                report.add(md_id, finding);
                continue;
            }
            if !in_include {
                continue;
            }
            let Some(window) = window else {
                report.add(
                    md_id,
                    Finding::LostStamp {
                        rel: rel.clone(),
                        stamp: stamp.clone(),
                    },
                );
                continue;
            };
            let commits = window.commits_for(rel);
            if !commits.is_empty() {
                report.add(md_id, Finding::Changed { rel: rel.clone(), commits });
            }
        }
    }

    for rel in tree::in_scope_files(&boundary, root)? {
        if !stamps.contains_key(&rel) {
            let birth = first_commit_for(root, &rel)?;
            report.uncovered.push(Uncovered { rel, birth });
        }
    }

    Ok(report)
}

fn collect_stamps(root: &Path) -> Result<Stamps, Error> {
    let plan_tree = tree::plan_tree(root);
    let mut stamps = Stamps::new();
    if !plan_tree.is_dir() {
        return Ok(stamps);
    }
    let tree_rel = paths::relative(&plan_tree, root)?;
    for coverage_path in tree::coverage_files(&plan_tree)? {
        let folder_rel = paths::relative(coverage_path.parent().unwrap_or(&plan_tree), root)?;
        let subfolder = folder_rel.strip_prefix(&tree_rel).unwrap_or_default().trim_start_matches('/');
        for (md_name, files) in tree::read_json(&coverage_path, "coverage")? {
            let not_a_map = || Error::Refused(format!("{}: key {md_name} is not a file->sha object", coverage_path.display()));
            let files = files.as_object().ok_or_else(not_a_map)?;
            let md_id = if subfolder.is_empty() { md_name.clone() } else { format!("{subfolder}/{md_name}") };
            for (rel, sha) in files {
                let sha = sha.as_text().ok_or_else(not_a_map)?;
                stamps.entry(rel.clone()).or_default().insert(md_id.clone(), sha.to_string());
            }
        }
    }
    Ok(stamps)
}
