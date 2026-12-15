use crate::plans::detector::{Finding, Report};
use crate::plans::git::SHORT_SHA_LENGTH;
use crate::plans::history_reads::Commit;

const DRIFT_MANUAL: &str = "_rusu/docs/recursive-planning/drift/CODE.md";

pub fn render(report: &Report) -> String {
    let mut lines = vec![
        "# Drift".to_string(),
        String::new(),
        format!("> Reconcile this by following `{DRIFT_MANUAL}`. Never edit `coverage.json` or this file by hand."),
        "> The commands write both, and a stored value is the commit at which a plan and a file last agreed.".to_string(),
        String::new(),
    ];
    for (md_id, findings) in &report.by_md {
        lines.push(format!("## {md_id}"));
        lines.push(String::new());
        for finding in findings {
            lines.extend(finding_lines(finding));
        }
        lines.push(String::new());
    }
    if !report.uncovered.is_empty() {
        lines.push("## Uncovered".to_string());
        lines.push(String::new());
        for uncovered in &report.uncovered {
            lines.push(format!("- {}", uncovered.rel));
            if let Some(birth) = &uncovered.birth {
                lines.push(format!("  {} (born) \"{}\"", birth.sha, birth.subject));
            }
        }
        lines.push(String::new());
    }
    format!("{}\n", lines.join("\n").trim_end())
}

fn finding_lines(finding: &Finding) -> Vec<String> {
    match finding {
        Finding::Changed { rel, commits } => {
            let mut lines = vec![format!("- changed {rel}")];
            lines.extend(commit_lines(commits));
            lines
        }
        Finding::Removed { rel, commits, renames } => {
            let mut lines = vec![format!("- removed {rel}")];
            lines.extend(commit_lines(commits));
            lines.extend(renames.iter().map(|step| format!("  {} rename -> {}", step.sha, step.dst)));
            lines
        }
        Finding::LostStamp { rel, stamp } => {
            let short: String = stamp.chars().take(SHORT_SHA_LENGTH).collect();
            vec![format!("- lost stamp {rel}"), format!("  {short} names no commit in this repository")]
        }
    }
}

fn commit_lines(commits: &[Commit]) -> impl Iterator<Item = String> + '_ {
    commits.iter().map(|commit| {
        let noun = if commit.file_count == 1 { "file" } else { "files" };
        format!("  {} ({} {noun}) \"{}\"", commit.sha, commit.file_count, commit.subject)
    })
}
