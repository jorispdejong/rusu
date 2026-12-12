use std::collections::BTreeMap;
use std::path::{Path, PathBuf};

use crate::command;
use crate::error::Error;
use crate::plans::cleanup::{self, Slice, Status, ROOT_AREA};
use crate::plans::git;
use crate::plans::paths;
use crate::plans::tree::{self, PLAN_TREE_DIR};

pub const USAGE: &str = "usage: rusu cleanup status [--under <folder>] [--pick] [--verbose]\n\nReport the cleanup state of every plan folder in the plan tree: never cleaned, stale (changed since its ledger entry), clean, or deferred. The command reads and never writes. Use --pick to get the next area to clean and its work list, children before parents.\n\n  --under <folder>   limit the scan to one folder of the plan tree (default: all of _rusu/plans/)\n  --pick             print the chosen area and its ordered work list; with --under, that folder is the area\n  --verbose          list every plan folder, not just the rollup per area";

const CHANGED_SHOWN: usize = 6;

type Areas<'a> = BTreeMap<String, Vec<&'a Slice>>;

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &["--under"], &["--pick", "--verbose"], USAGE)?;
    if !parsed.positionals.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }
    let root = git::repo_root(start)?;
    let scan_root = resolve_scan_root(parsed.value("--under"), start, &root)?;
    let root_rel = paths::relative(&scan_root, &root)?;
    let slices = cleanup::collect_slices(&scan_root, &root)?;

    let mut by_area = Areas::new();
    for slice in &slices {
        by_area.entry(cleanup::area_of(&slice.folder_rel, &root_rel)).or_default().push(slice);
    }

    let mut lines = if parsed.has("--pick") && cleanup::is_whole_tree(&scan_root, &root) {
        pick(&by_area, &root_rel)
    } else if parsed.has("--pick") {
        directed_pick(&slices, &root_rel)
    } else if parsed.has("--verbose") {
        every_slice(&by_area, &slices, &root_rel)
    } else {
        rollup(&by_area, &slices, &root_rel)
    };
    lines.extend(orphans(&root)?);
    Ok(lines.join("\n"))
}

fn resolve_scan_root(under: Option<&str>, start: &Path, root: &Path) -> Result<PathBuf, Error> {
    let Some(under) = under else {
        let plan_tree = tree::plan_tree(root);
        if !plan_tree.is_dir() {
            return Err(Error::Refused(format!("no plan tree at {PLAN_TREE_DIR}/")));
        }
        return Ok(plan_tree);
    };
    let scan_root = paths::resolve_arg(under, start, root)?;
    if !scan_root.is_dir() {
        return Err(Error::Refused(format!("not a folder: {under}")));
    }
    tree::require_inside_plan_tree(&scan_root, root, under)?;
    Ok(scan_root)
}

fn rollup(by_area: &Areas, slices: &[Slice], root_rel: &str) -> Vec<String> {
    let mut lines = total(slices, root_rel);
    lines.extend(areas_by_dirt(by_area).into_iter().map(|area| area_line(area, &by_area[area])));
    lines
}

fn every_slice(by_area: &Areas, slices: &[Slice], root_rel: &str) -> Vec<String> {
    let mut lines = total(slices, root_rel);
    for area in areas_by_dirt(by_area) {
        lines.push(area_line(area, &by_area[area]));
        lines.extend(cleanup::work_order(by_area[area].iter().copied()).into_iter().map(|slice| format!("  {}", slice_line(slice))));
        lines.push(String::new());
    }
    lines
}

fn total(slices: &[Slice], root_rel: &str) -> Vec<String> {
    vec![format!("{root_rel}: {} slice(s) - {}", slices.len(), counts_line(slices.iter())), String::new()]
}

fn areas_by_dirt<'a>(by_area: &'a Areas) -> Vec<&'a String> {
    let mut areas: Vec<&String> = by_area.keys().collect();
    areas.sort_by(|a, b| dirty_count(&by_area[*b]).cmp(&dirty_count(&by_area[*a])).then(a.cmp(b)));
    areas
}

fn area_line(area: &str, group: &[&Slice]) -> String {
    format!("{area}  ({} slice(s): {})", group.len(), counts_line(group.iter().copied()))
}

fn pick(by_area: &Areas, root_rel: &str) -> Vec<String> {
    let ranked: Vec<&String> = areas_by_dirt(by_area).into_iter().filter(|area| area.as_str() != ROOT_AREA).collect();
    let root_dirty: Vec<&Slice> = by_area.get(ROOT_AREA).into_iter().flatten().copied().filter(|slice| slice.dirty()).collect();
    let Some(area) = ranked.first().filter(|area| dirty_count(&by_area[area.as_str()]) > 0) else {
        if root_dirty.is_empty() {
            return vec![nothing_to_clean(root_rel)];
        }
        let mut lines = vec![format!("area: {ROOT_AREA}  (1 dirty slice(s); work the list top to bottom)"), String::new()];
        lines.extend(work_list(&root_dirty));
        return lines;
    };
    let dirty: Vec<&Slice> = cleanup::work_order(by_area[area.as_str()].iter().copied()).into_iter().filter(|slice| slice.dirty()).collect();
    let mut lines = vec![format!("area: {area}  ({} dirty slice(s); work the list top to bottom)", dirty.len()), String::new()];
    lines.extend(work_list(&dirty));
    lines
}

fn directed_pick(slices: &[Slice], root_rel: &str) -> Vec<String> {
    let dirty: Vec<&Slice> = cleanup::work_order(slices).into_iter().filter(|slice| slice.dirty()).collect();
    if dirty.is_empty() {
        return vec![nothing_to_clean(root_rel)];
    }
    let mut lines = vec![format!("area: {root_rel} (directed)  ({} dirty slice(s); work the list top to bottom)", dirty.len()), String::new()];
    lines.extend(work_list(&dirty));
    lines
}

fn nothing_to_clean(root_rel: &str) -> String {
    format!("nothing to clean under {root_rel}: every slice is clean or deferred")
}

fn work_list(dirty: &[&Slice]) -> Vec<String> {
    let mut lines = Vec::new();
    for slice in dirty {
        lines.push(slice_line(slice));
        lines.extend(slice.changed.iter().take(CHANGED_SHOWN).map(|file| format!("    changed {file}")));
        if slice.changed.len() > CHANGED_SHOWN {
            lines.push(format!("    ... {} more changed", slice.changed.len() - CHANGED_SHOWN));
        }
        lines.extend(slice.missing.iter().map(|file| format!("    missing {file} (covered but gone at HEAD)")));
    }
    lines
}

fn orphans(root: &Path) -> Result<Vec<String>, Error> {
    let orphans = cleanup::orphan_keys(root, &cleanup::read_ledger(root)?);
    if orphans.is_empty() {
        return Ok(Vec::new());
    }
    Ok(vec![
        String::new(),
        format!(
            "{} ledger entr(ies) name folders that no longer exist ({}); the next mark prunes them",
            orphans.len(),
            orphans.join(", ")
        ),
    ])
}

fn slice_line(slice: &Slice) -> String {
    let kind = if slice.doc_only() {
        "docs-only".to_string()
    } else {
        format!("{} plan(s), {} covered file(s)", slice.plan_md_count, slice.covered.len())
    };
    let mut line = format!("[{}] {}  - {kind}", status_tag(slice), slice.folder_rel);
    let note = slice.mark_text("note").unwrap_or_default();
    if !note.is_empty() && slice.deferred_via.as_ref().is_none_or(|via| *via == slice.key) {
        line.push_str(&format!("\n    note: {note}"));
    }
    line
}

fn status_tag(slice: &Slice) -> String {
    let stale = Status::Stale.name();
    let date = || slice.mark_text("date").unwrap_or("?");
    match slice.status {
        Status::Stale if slice.unresolvable => format!("{stale} (mark unresolvable - its commit is gone from this history)"),
        Status::Stale => {
            let missing = if slice.missing.is_empty() { String::new() } else { format!(", {} missing", slice.missing.len()) };
            format!("{stale} ({} changed{missing})", slice.changed.len())
        }
        Status::Clean if slice.mark.is_some() => format!("{} (marked {}, {})", Status::Clean.name(), date(), slice.mark_text("verdict").unwrap_or("?")),
        Status::Deferred => match &slice.deferred_via {
            Some(via) if *via != slice.key => format!("{} (via {via})", Status::Deferred.name()),
            _ => format!("{} (since {})", Status::Deferred.name(), date()),
        },
        other => other.name().to_string(),
    }
}

fn counts_line<'a>(slices: impl Iterator<Item = &'a Slice>) -> String {
    let mut counts = [0usize; 4];
    for slice in slices {
        counts[Status::ALL.iter().position(|status| *status == slice.status).unwrap_or_default()] += 1;
    }
    Status::ALL
        .iter()
        .zip(counts)
        .map(|(status, count)| format!("{count} {}", status.name()))
        .collect::<Vec<_>>()
        .join(", ")
}

fn dirty_count(slices: &[&Slice]) -> usize {
    slices.iter().filter(|slice| slice.dirty()).count()
}
