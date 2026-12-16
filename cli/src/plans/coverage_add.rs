use std::collections::BTreeSet;
use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::plans::git;
use crate::plans::json::{self, Value};
use crate::plans::paths::{self, covered_by};
use crate::plans::plan_md;
use crate::plans::tree::{self, Boundary, Entries};

pub const USAGE: &str = "usage: rusu coverage add <plan.md> <path...>\n\nCover these paths under <plan.md>, stamped at HEAD. Run it again on reviewed files to reconcile them. The named files are merged in and every other file is left alone. A folder stands for the files git tracks and does not ignore under it. The add is all-or-nothing.";

struct Expanded {
    files: Vec<String>,
    untracked: Vec<String>,
    ignored: Vec<String>,
    barren: Vec<String>,
}

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &[], USAGE)?;
    let Some((md_arg, path_args)) = parsed.positionals.split_first() else {
        return Err(Error::Usage(USAGE.to_string()));
    };
    if path_args.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }

    let root = git::repo_root(start)?;
    let md_path = plan_md::resolve(md_arg, start, &root)?;
    let md_name = md_path.file_name().map(|name| name.to_string_lossy().to_string()).unwrap_or_default();
    tree::ensure_boundary(&root)?;
    let boundary = tree::read_boundary(&root)?;

    let coverage_path = md_path.with_file_name(tree::COVERAGE_FILENAME);
    let mut manifest = tree::read_json(&coverage_path, "coverage")?;
    reject_orphaned_keys(&manifest, &coverage_path, &root)?;

    let rels = resolve_inputs(path_args, start, &root)?;
    let expanded = expand_to_files(&rels, &root)?;
    if !expanded.untracked.is_empty() {
        return Err(refusal("these files are not git-tracked; commit them first, then cover them:", &expanded.untracked));
    }
    if !expanded.ignored.is_empty() {
        return Err(refusal(
            "git ignores these files, so the boundary never holds them, also when git tracks them; nothing was covered (the add is all-or-nothing). Leave them out, or stop ignoring them. `rusu coverage remove` drops one the plan already covers:",
            &expanded.ignored,
        ));
    }
    if !expanded.barren.is_empty() {
        return Err(refusal(
            "these paths hold no file git knows about, so naming them stamps nothing; nothing was covered (the add is all-or-nothing). Name paths whose files are tracked, then retry:",
            &expanded.barren,
        ));
    }
    let files = expanded.files;
    reject_outside_boundary(&files, &boundary)?;

    let dirty = git::dirty_files(&root, &files)?;
    if !dirty.is_empty() {
        return Err(refusal(
            "these files have uncommitted changes; the stamp records HEAD, which predates them, so stamping now would read as instant drift once they are committed. Commit first, then stamp:",
            &dirty,
        ));
    }

    let head = git::head(&root)?;
    let mut md_map: Entries = match manifest.iter().find(|(name, _)| *name == md_name) {
        None => Vec::new(),
        Some((_, Value::Object(entries))) => entries.clone(),
        Some(_) => return Err(Error::Refused(format!("{}: key {md_name} is not a file->sha object", coverage_path.display()))),
    };
    for rel in &files {
        md_map.retain(|(name, _)| name != rel);
        md_map.push((rel.clone(), json::text(&head)));
    }
    md_map.sort_by(|a, b| a.0.cmp(&b.0));
    manifest.retain(|(name, _)| *name != md_name);
    manifest.push((md_name.clone(), Value::Object(md_map)));
    manifest.sort_by(|a, b| a.0.cmp(&b.0));
    tree::write_json(&coverage_path, manifest)?;

    let short: String = head.chars().take(git::SHORT_SHA_LENGTH).collect();
    Ok(format!(
        "covered {} file(s) under {md_name} -> {} @ {short}\n{}",
        files.len(),
        paths::relative(&coverage_path, &root)?,
        tree::commit_hint(&coverage_path, &root, "Stamp coverage")?
    ))
}

fn resolve_inputs(path_args: &[String], start: &Path, root: &Path) -> Result<Vec<String>, Error> {
    let mut rels = Vec::new();
    for raw in path_args {
        let path = paths::resolve_arg(raw, start, root)?;
        if !path.exists() {
            return Err(Error::Refused(format!("path resolves to nothing on disk: {raw}")));
        }
        let rel = paths::relative(&path, root)?;
        tree::reject_rusu_folder(&rel, raw)?;
        rels.push(rel);
    }
    Ok(rels)
}

fn expand_to_files(rels: &[String], root: &Path) -> Result<Expanded, Error> {
    let tracked: BTreeSet<String> = git::tracked_files(root, rels)?.into_iter().collect();
    let mut untracked: BTreeSet<String> = git::untracked_files(root, rels)?.into_iter().collect();
    for rel in rels {
        if root.join(rel).is_file() && !tracked.contains(rel) && !untracked.contains(rel) {
            untracked.insert(rel.clone());
        }
    }
    let out_of_reach: BTreeSet<String> = git::ignored_tracked_files(root, rels)?.into_iter().collect();
    let ignored: BTreeSet<String> = rels.iter().filter(|rel| out_of_reach.contains(*rel)).cloned().collect();
    let files: Vec<String> = tracked
        .union(&untracked)
        .filter(|file| !covered_by(file, &[tree::RUSU_DIR]) && !out_of_reach.contains(*file))
        .cloned()
        .collect();
    untracked.retain(|file| !covered_by(file, &[tree::RUSU_DIR]));
    let barren: BTreeSet<String> = rels.iter().filter(|rel| !files.iter().any(|file| covered_by(file, &[rel.as_str()]))).cloned().collect();
    Ok(Expanded {
        files,
        untracked: untracked.into_iter().collect(),
        ignored: ignored.into_iter().collect(),
        barren: barren.into_iter().collect(),
    })
}

fn reject_outside_boundary(files: &[String], boundary: &Boundary) -> Result<(), Error> {
    let outside: Vec<String> = files
        .iter()
        .filter(|file| !covered_by(file, &boundary.include) || covered_by(file, &boundary.exclude))
        .cloned()
        .collect();
    if outside.is_empty() {
        return Ok(());
    }
    let mut widen: Vec<String> = outside.iter().filter(|file| !covered_by(file, &boundary.include)).map(|file| format!("--include {file}")).collect();
    widen.extend(
        boundary
            .exclude
            .iter()
            .filter(|entry| outside.iter().any(|file| covered_by(file, &[entry.as_str()])))
            .map(|entry| format!("--remove-exclude {entry}")),
    );
    Err(Error::Refused(format!(
        "these files fall outside the boundary; nothing was covered (the add is all-or-nothing). Widen the boundary, then retry:\n  {}\n\n  rusu boundary set {}",
        outside.join("\n  "),
        widen.join(" ")
    )))
}

fn reject_orphaned_keys(manifest: &Entries, coverage_path: &Path, root: &Path) -> Result<(), Error> {
    let mut names: Vec<&String> = manifest.iter().map(|(name, _)| name).collect();
    names.sort();
    let mut orphans = Vec::new();
    for name in names {
        let plan = coverage_path.with_file_name(name);
        if !plan.exists() {
            orphans.push(paths::relative(&plan, root)?);
        }
    }
    if orphans.is_empty() {
        return Ok(());
    }
    let drops: Vec<String> = orphans.iter().map(|rel| format!("rusu coverage remove {rel}")).collect();
    Err(Error::Refused(format!(
        "{} holds a coverage key for a plan .md that no longer exists; nothing was covered. Drop the orphaned key first, then retry:\n  {}\n\n  {}",
        paths::relative(coverage_path, root)?,
        orphans.join("\n  "),
        drops.join("\n  ")
    )))
}

fn refusal(lead: &str, paths: &[String]) -> Error {
    Error::Refused(format!("{lead}\n  {}", paths.join("\n  ")))
}
