use std::collections::BTreeSet;
use std::path::{Path, PathBuf};

use crate::command;
use crate::error::Error;
use crate::git;
use crate::json;
use crate::paths;
use crate::plans::tree;

pub const USAGE: &str = "usage: rusu plans find <term...> [--under <folder>] [--limit <number>]\n\nSearch every coverage.json for the plans whose covered files match the terms, ranked by the strength of the match. A file path matches when it contains a term, whatever the case. The command reads and never writes.\n\n  --under <folder>   search one folder of the plan tree (default: all of _rusu/plans/)\n  --limit <number>   the most plans to print (default: 10)";

const DEFAULT_LIMIT: usize = 10;
const FILES_SHOWN_PER_PLAN: usize = 8;

struct PlanMatch {
    plan_rel: String,
    files: Vec<String>,
    terms: BTreeSet<String>,
}

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &["--under", "--limit"], &[], USAGE)?;
    if parsed.positionals.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }
    let limit = match parsed.value("--limit") {
        Some(raw) => raw.parse::<usize>().map_err(|_| Error::Usage(USAGE.to_string()))?,
        None => DEFAULT_LIMIT,
    };
    let root = git::repo_root(start)?;
    let terms: Vec<String> = parsed.positionals.iter().map(|term| term.to_lowercase()).collect();
    let mut matches = search(&search_dir(parsed.value("--under"), start, &root)?, &root, &terms)?;
    matches.sort_by(|a, b| b.terms.len().cmp(&a.terms.len()).then(b.files.len().cmp(&a.files.len())).then(a.plan_rel.cmp(&b.plan_rel)));
    let total = matches.len();
    matches.truncate(limit);
    Ok(render(&matches, &terms, total))
}

fn search_dir(under: Option<&str>, start: &Path, root: &Path) -> Result<PathBuf, Error> {
    let Some(under) = under else {
        return Ok(tree::plan_tree(root));
    };
    let folder = paths::resolve_arg(under, start, root)?;
    if !folder.is_dir() {
        return Err(Error::Refused(format!("folder not found: {under}")));
    }
    tree::require_inside_plan_tree(&folder, root, under)?;
    Ok(folder)
}

fn search(search_dir: &Path, root: &Path, terms: &[String]) -> Result<Vec<PlanMatch>, Error> {
    let mut matches = Vec::new();
    for coverage_path in tree::coverage_files(search_dir)? {
        for (md_name, files) in json::read_file(&coverage_path, "coverage")? {
            let Some(files) = files.as_object() else {
                continue;
            };
            let plan_rel = paths::relative(&coverage_path.with_file_name(&md_name), root)?;
            matches.extend(match_plan(plan_rel, files.iter().map(|(file, _)| file.as_str()), terms));
        }
    }
    Ok(matches)
}

fn match_plan<'a>(plan_rel: String, files: impl Iterator<Item = &'a str>, terms: &[String]) -> Option<PlanMatch> {
    let mut hit = BTreeSet::new();
    let mut scored: Vec<(usize, &str)> = Vec::new();
    for covered_file in files {
        let lowered = covered_file.to_lowercase();
        let hit_terms: Vec<&String> = terms.iter().filter(|term| lowered.contains(term.as_str())).collect();
        if !hit_terms.is_empty() {
            scored.push((hit_terms.len(), covered_file));
            hit.extend(hit_terms.into_iter().cloned());
        }
    }
    if scored.is_empty() {
        return None;
    }
    scored.sort_by(|a, b| b.0.cmp(&a.0).then(a.1.cmp(b.1)));
    Some(PlanMatch {
        plan_rel,
        files: scored.into_iter().map(|(_, file)| file.to_string()).collect(),
        terms: hit,
    })
}

fn render(matches: &[PlanMatch], terms: &[String], total: usize) -> String {
    if matches.is_empty() {
        return format!("no plans cover files matching: {}", terms.join(" "));
    }
    let mut header = format!("{total} plan(s) match {}", terms.join(" "));
    if matches.len() < total {
        header.push_str(&format!(" (showing top {})", matches.len()));
    }
    let mut lines = vec![header, String::new()];
    for found in matches {
        let missing: Vec<&str> = terms.iter().filter(|term| !found.terms.contains(*term)).map(String::as_str).collect();
        let mut tag = format!("{}/{} terms", found.terms.len(), terms.len());
        if !missing.is_empty() {
            tag.push_str(&format!(", missing {}", missing.join(" ")));
        }
        lines.push(format!("{}  ({tag}, {} file(s))", found.plan_rel, found.files.len()));
        lines.extend(found.files.iter().take(FILES_SHOWN_PER_PLAN).map(|file| format!("  {file}")));
        if found.files.len() > FILES_SHOWN_PER_PLAN {
            lines.push(format!("  ... {} more", found.files.len() - FILES_SHOWN_PER_PLAN));
        }
        lines.push(String::new());
    }
    lines.join("\n")
}
