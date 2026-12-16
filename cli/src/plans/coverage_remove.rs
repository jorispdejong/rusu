use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::plans::git;
use crate::plans::json::Value;
use crate::plans::paths::{self, covered_by};
use crate::plans::plan_md;
use crate::plans::tree::{self, Entries};

pub const USAGE: &str = "usage: rusu coverage remove <plan.md> [path...]\n\nDrop these paths from the coverage of <plan.md>. It is the only way a file leaves a plan, so no call drops coverage silently. A folder drops every covered file under it. A path that covers nothing under the plan refuses the whole call. With no paths and a deleted <plan.md>, it drops the whole orphaned key.";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &[], USAGE)?;
    let Some((md_arg, path_args)) = parsed.positionals.split_first() else {
        return Err(Error::Usage(USAGE.to_string()));
    };

    let root = git::repo_root(start)?;
    let md_path = plan_md::validate_arg(md_arg, start, &root)?;
    let md_name = md_path.file_name().map(|name| name.to_string_lossy().to_string()).unwrap_or_default();

    let coverage_path = md_path.with_file_name(tree::COVERAGE_FILENAME);
    let coverage_rel = paths::relative(&coverage_path, &root)?;
    let mut manifest = tree::read_json(&coverage_path, "coverage")?;
    let md_map: Entries = match manifest.iter().find(|(name, _)| *name == md_name) {
        Some((_, Value::Object(entries))) if !entries.is_empty() => entries.clone(),
        _ => {
            return Err(Error::Refused(format!(
                "{md_name} covers nothing in {coverage_rel}; nothing to remove (wrong .md, or these paths were never added)"
            )))
        }
    };

    if !md_path.exists() {
        if !path_args.is_empty() {
            return Err(Error::Refused(format!(
                "{md_name} no longer exists on disk; its coverage key can only be dropped whole - re-run with no path arguments to drop it"
            )));
        }
        manifest.retain(|(name, _)| *name != md_name);
        write_sorted(&coverage_path, manifest)?;
        return Ok(format!(
            "dropped the orphaned coverage key for the deleted {md_name} -> {coverage_rel}\n{}",
            tree::commit_hint(&coverage_path, &root, "Stamp coverage")?
        ));
    }

    if path_args.is_empty() {
        return Err(Error::Refused(format!(
            "name the files or folders to drop from {md_name} (it still exists, so coverage is dropped per-path, not wholesale)"
        )));
    }

    let mut targets = Vec::new();
    for raw in path_args {
        targets.push(paths::relative(&paths::resolve_arg(raw, start, &root)?, &root)?);
    }
    targets.sort();
    let strays: Vec<&str> = targets
        .iter()
        .map(String::as_str)
        .filter(|target| !md_map.iter().any(|(file, _)| covered_by(file, &[*target])))
        .collect();
    if !strays.is_empty() {
        return Err(Error::Refused(format!(
            "these paths cover nothing under {md_name}; nothing was dropped (the remove is all-or-nothing):\n  {}\n(wrong .md, or a path that was never added)",
            strays.join("\n  ")
        )));
    }
    let (dropped, kept): (Entries, Entries) = md_map.into_iter().partition(|(file, _)| covered_by(file, &targets));

    manifest.retain(|(name, _)| *name != md_name);
    if !kept.is_empty() {
        let mut kept = kept;
        kept.sort_by(|a, b| a.0.cmp(&b.0));
        manifest.push((md_name.clone(), Value::Object(kept)));
    }
    write_sorted(&coverage_path, manifest)?;

    Ok(format!(
        "dropped {} file(s) from {md_name} -> {coverage_rel}\n{}",
        dropped.len(),
        tree::commit_hint(&coverage_path, &root, "Stamp coverage")?
    ))
}

fn write_sorted(coverage_path: &Path, mut manifest: Entries) -> Result<(), Error> {
    manifest.sort_by(|a, b| a.0.cmp(&b.0));
    tree::write_json(coverage_path, manifest)
}
