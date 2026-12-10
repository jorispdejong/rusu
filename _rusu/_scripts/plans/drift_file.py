from typing import assert_never

from plans.detector import ChangedFinding, Finding, LostStampFinding, RemovedFinding, Report
from plans.git import SHORT_SHA_LENGTH
from plans.history_reads import Commit

_DRIFT_MANUAL = "_rusu/docs/plans/drift/CODE.md"


def render(report: Report) -> str:
    lines = [
        "# Drift",
        "",
        f"> Reconcile this by following `{_DRIFT_MANUAL}`. Never edit `coverage.json` or this file by hand.",
        "> The scripts write both, and a stored value is the commit at which a plan and a file last agreed.",
        "",
    ]
    for md_id in sorted(report.by_md):
        lines.append(f"## {md_id}")
        lines.append("")
        for finding in report.by_md[md_id]:
            lines.extend(_finding_lines(finding))
        lines.append("")
    if report.uncovered:
        lines.append("## Uncovered")
        lines.append("")
        for uncovered in report.uncovered:
            lines.append(f"- {uncovered.rel}")
            if uncovered.birth is not None:
                lines.append(f'  {uncovered.birth.sha} (born) "{uncovered.birth.subject}"')
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def _finding_lines(finding: Finding) -> list[str]:
    if isinstance(finding, ChangedFinding):
        return [f"- changed {finding.rel}", *_commit_lines(finding.commits)]
    if isinstance(finding, RemovedFinding):
        lines = [f"- removed {finding.rel}", *_commit_lines(finding.commits)]
        lines.extend(f"  {step.sha} rename -> {step.dst}" for step in finding.renames)
        return lines
    if isinstance(finding, LostStampFinding):
        return [f"- lost stamp {finding.rel}", f"  {finding.stamp[:SHORT_SHA_LENGTH]} names no commit in this repository"]
    assert_never(finding)


def _commit_lines(commits: list[Commit]) -> list[str]:
    return [f'  {commit.sha} ({commit.file_count} {"file" if commit.file_count == 1 else "files"}) "{commit.subject}"' for commit in commits]
