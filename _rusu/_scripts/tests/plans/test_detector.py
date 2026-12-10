import json

import pytest

from plans.detector import ChangedFinding, Finding, LostStampFinding, RemovedFinding, Report
from tests.support import Command, Detect, Repo

UNKNOWN_COMMIT = "0" * 40


@pytest.fixture
def base(repo: Repo, boundary: Command, add_cov: Command) -> Repo:
    repo.write("src/a.py", "a")
    repo.write("src/b.py", "b")
    repo.write("_rusu/plans/plan-a/p.md", "# p")
    repo.write("_rusu/plans/plan-a/q.md", "# q")
    repo.commit("init")
    boundary("--include", "src")
    return repo


def findings_for(report: Report, md_id: str) -> list[Finding]:
    return report.by_md.get(md_id, [])


def test_clean_no_drift(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    report = detect()
    assert not report.has_drift


def test_changed_carries_commits_and_counts(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    base.commit("cover")
    base.write("src/a.py", "a2")
    base.write("src/b.py", "b2")
    base.commit("two-file edit")
    report = detect()
    changed = [f for f in findings_for(report, "plan-a/p.md") if isinstance(f, ChangedFinding)]
    assert len(changed) == 1
    assert changed[0].rel == "src/a.py"
    assert changed[0].commits[0].file_count == 2


def test_surgical_vs_sweep_counts(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    base.commit("cover")
    base.write("src/a.py", "a2")
    base.commit("surgical")
    base.write("src/a.py", "a3")
    base.write("src/b.py", "b2")
    base.write("src/c.py", "c")
    base.commit("sweep")
    report = detect()
    commits = findings_for(report, "plan-a/p.md")[0].commits
    counts = {c.subject: c.file_count for c in commits}
    assert counts["surgical"] == 1
    assert counts["sweep"] == 3


def test_removed_when_deleted(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    base.remove("src/a.py")
    base.commit("delete a")
    report = detect()
    removed = [f for f in findings_for(report, "plan-a/p.md") if isinstance(f, RemovedFinding)]
    assert len(removed) == 1 and removed[0].rel == "src/a.py"
    assert removed[0].renames == []


def test_removed_with_rename_trail_and_uncovered_endpoint(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    base.rename("src/a.py", "src/a_new.py")
    rename_sha = base.commit("rename a")
    report = detect()
    removed = [f for f in findings_for(report, "plan-a/p.md") if isinstance(f, RemovedFinding)]
    assert len(removed) == 1
    trail = removed[0].renames
    assert len(trail) == 1
    assert trail[0].dst == "src/a_new.py"
    uncov = {u.rel: u for u in report.uncovered}
    assert "src/a_new.py" in uncov
    short = base.short(rename_sha)
    assert uncov["src/a_new.py"].birth.sha == short
    assert trail[0].sha == short


def test_multi_hop_rename_trail(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    base.rename("src/a.py", "src/a2.py")
    base.commit("rename 1")
    base.rename("src/a2.py", "src/a3.py")
    base.commit("rename 2")
    report = detect()
    removed = [f for f in findings_for(report, "plan-a/p.md") if isinstance(f, RemovedFinding)][0]
    dsts = [s.dst for s in removed.renames]
    assert dsts == ["src/a2.py", "src/a3.py"]


def test_content_edit_before_rename_is_visible(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    base.write("src/a.py", "edited")
    base.commit("edit before move")
    base.rename("src/a.py", "src/a_new.py")
    base.commit("move a")
    report = detect()
    removed = [f for f in findings_for(report, "plan-a/p.md") if isinstance(f, RemovedFinding)][0]
    subjects = [c.subject for c in removed.commits]
    assert "edit before move" in subjects


def test_rename_before_stamp_not_in_trail(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/b.py")
    base.rename("src/a.py", "src/a_old.py")
    base.commit("rename old a away")
    base.write("src/a.py", "reborn")
    base.commit("new file at old path")
    add_cov("_rusu/plans/plan-a/q.md", "src/a.py")
    base.remove("src/a.py")
    base.commit("delete reborn a")
    report = detect()
    removed = [f for f in findings_for(report, "plan-a/q.md") if isinstance(f, RemovedFinding)]
    assert len(removed) == 1
    assert removed[0].renames == []
    subjects = [c.subject for c in removed[0].commits]
    assert "delete reborn a" in subjects and "rename old a away" not in subjects


def test_uncovered_in_boundary_file(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    report = detect()
    uncov = {u.rel for u in report.uncovered}
    assert "src/b.py" in uncov
    birth = {u.rel: u.birth for u in report.uncovered}
    assert birth["src/b.py"].subject == "init"


def test_born_and_died_no_finding(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    base.write("src/temp.py", "t")
    base.commit("add temp")
    base.remove("src/temp.py")
    base.commit("remove temp")
    report = detect()
    assert not report.has_drift


def test_overlap_changed_appears_under_both_mds(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    add_cov("_rusu/plans/plan-a/q.md", "src/a.py")
    base.write("src/a.py", "a2")
    base.commit("edit a")
    report = detect()
    p = [f for f in findings_for(report, "plan-a/p.md") if isinstance(f, ChangedFinding)]
    q = [f for f in findings_for(report, "plan-a/q.md") if isinstance(f, ChangedFinding)]
    assert len(p) == 1 and len(q) == 1


def test_overlap_reconciled_independently_per_md(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    add_cov("_rusu/plans/plan-a/q.md", "src/a.py")
    base.write("src/a.py", "a2")
    base.commit("edit a")
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    report = detect()
    p = [f for f in findings_for(report, "plan-a/p.md") if isinstance(f, ChangedFinding)]
    q = [f for f in findings_for(report, "plan-a/q.md") if isinstance(f, ChangedFinding)]
    assert p == []
    assert len(q) == 1 and q[0].rel == "src/a.py"


def test_excluded_file_out_of_scope_no_finding(base: Repo, boundary: Command, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    base.write("src/a.py", "a2")
    base.commit("edit a")
    boundary("--exclude", "src/a.py")
    report = detect()
    changed = [f for fs in report.by_md.values() for f in fs if isinstance(f, ChangedFinding) and f.rel == "src/a.py"]
    assert changed == []
    assert "src/a.py" in base.coverage("_rusu/plans/plan-a")["p.md"]


def test_docs_folder_never_uncovered(base: Repo, add_cov: Command, detect: Detect) -> None:
    base.write("_rusu/plans/plan-a/_docs/ui.md", "# ui rules")
    base.commit("add supporting docs")
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    report = detect()
    assert not report.has_drift
    assert all("_docs/" not in u.rel for u in report.uncovered)


def test_md_id_is_root_relative_with_nesting(repo: Repo, boundary: Command, add_cov: Command, detect: Detect) -> None:
    repo.write("src/a.py", "a")
    repo.write("_rusu/plans/plan-a/deep/p.md", "# p")
    repo.commit("init")
    boundary("--include", "src")
    add_cov("_rusu/plans/plan-a/deep/p.md", "src/a.py")
    repo.write("src/a.py", "a2")
    repo.commit("edit")
    report = detect()
    assert "plan-a/deep/p.md" in report.by_md


def test_root_boundary_leaves_the_rusu_folder_out_of_scope(repo: Repo, boundary: Command, add_cov: Command, detect: Detect) -> None:
    repo.write("src/a.py", "a")
    repo.write("_rusu/plans/plan-a/p.md", "# p")
    repo.write("_rusu/PROJECT.md", "# project")
    repo.write("_rusu/docs/MANUAL.md", "# manual")
    repo.write("_rusu/conventions/python.md", "# python")
    repo.commit("init")
    assert boundary("--include", ".") == 0
    assert add_cov("_rusu/plans/plan-a/p.md", "src/a.py") == 0
    report = detect()
    assert {u.rel for u in report.uncovered} == set()


def test_tracked_file_that_git_ignores_is_out_of_scope(base: Repo, add_cov: Command, detect: Detect) -> None:
    base.write("src/generated/out.py", "out")
    base.commit("track a generated file")
    base.write(".gitignore", "src/generated/\n")
    base.commit("ignore the generated folder")
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    report = detect()
    assert {u.rel for u in report.uncovered} == set()


def test_stamp_that_names_no_commit_is_reported_and_leaves_the_others_judged(base: Repo, add_cov: Command, detect: Detect) -> None:
    add_cov("_rusu/plans/plan-a/q.md", "src/b.py")
    base.write("_rusu/plans/plan-a/coverage.json", json.dumps({"p.md": {"src/a.py": UNKNOWN_COMMIT}, "q.md": base.coverage("_rusu/plans/plan-a")["q.md"]}))
    base.commit("plant a stamp that names no commit")
    base.write("src/b.py", "b2")
    base.commit("edit b")
    report = detect()
    assert findings_for(report, "plan-a/p.md") == [LostStampFinding("src/a.py", UNKNOWN_COMMIT)]
    changed = findings_for(report, "plan-a/q.md")
    assert [finding.rel for finding in changed] == ["src/b.py"]
    assert isinstance(changed[0], ChangedFinding)
