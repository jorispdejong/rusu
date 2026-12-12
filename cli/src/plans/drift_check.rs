use std::path::{Path, PathBuf};

use crate::command;
use crate::error::Error;
use crate::files;
use crate::plans::detector::{build_report, Report};
use crate::plans::drift_file::render;
use crate::plans::git;
use crate::plans::paths;
use crate::plans::tree;

pub const USAGE: &str = "usage: rusu drift check [folder] [--verbose]\n\nRun the drift detector over the plan tree and refresh _rusu/plans/DRIFT.md: written when there is drift, deleted when clean. Always prints a one-line result, and fails when it finds drift.\n\n  folder             a folder inside the plan tree; the printed result and the exit code are narrowed to the plans under it\n  --verbose          also print the full findings";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &["--verbose"], USAGE)?;
    if parsed.positionals.len() > 1 {
        return Err(Error::Usage(USAGE.to_string()));
    }
    let root = git::repo_root(start)?;
    let scope = resolve_scope(parsed.positionals.first().map(String::as_str), start, &root)?;

    let report = build_report(&root)?;
    let drift_path = tree::plan_tree(&root).join(tree::DRIFT_FILENAME);
    if report.has_drift() {
        tree::write_text_atomically(&drift_path, &render(&report))?;
    } else if drift_path.exists() {
        std::fs::remove_file(&drift_path).map_err(|cause| files::io(&drift_path, cause))?;
    }

    let scoped = narrow(report, &paths::relative(&scope, &root)?);
    let mut text = result_line(&scoped, &paths::relative(&drift_path, &root)?);
    if !scoped.has_drift() {
        return Ok(text);
    }
    if parsed.has("--verbose") {
        text.push('\n');
        text.push_str(render(&scoped).trim_end());
    }
    Err(Error::Findings(text))
}

fn resolve_scope(folder: Option<&str>, start: &Path, root: &Path) -> Result<PathBuf, Error> {
    let Some(folder) = folder else {
        return Ok(tree::plan_tree(root));
    };
    let scope = paths::resolve_arg(folder, start, root)?;
    if !scope.is_dir() {
        return Err(Error::Refused(format!("not a folder: {folder}")));
    }
    tree::require_inside_plan_tree(&scope, root, folder)?;
    Ok(scope)
}

fn narrow(report: Report, scope_rel: &str) -> Report {
    if scope_rel == report.scope_rel {
        return report;
    }
    let prefix = format!("{}/", &scope_rel[report.scope_rel.len() + 1..]);
    let mut scoped = Report::new(scope_rel);
    scoped.by_md = report.by_md.into_iter().filter(|(md_id, _)| md_id.starts_with(&prefix)).collect();
    scoped
}

fn result_line(report: &Report, drift_rel: &str) -> String {
    if !report.has_drift() {
        return format!("{}/: no drift - every covered file is reconciled.", report.scope_rel);
    }
    let plans = report.by_md.len();
    let noun = if plans == 1 { "plan" } else { "plans" };
    let uncovered = if report.uncovered.is_empty() {
        String::new()
    } else {
        format!(", {} uncovered file(s)", report.uncovered.len())
    };
    format!("{}/: drift in {plans} {noun}{uncovered} - see {drift_rel}", report.scope_rel)
}
