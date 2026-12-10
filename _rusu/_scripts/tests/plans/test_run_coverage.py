import json

import pytest

from tests.support import Command, Repo


@pytest.fixture
def base(repo: Repo, boundary: Command, add_cov: Command) -> Repo:
    repo.write("src/a.py", "a")
    repo.write("src/b.py", "b")
    repo.write("_rusu/plans/plan-a/p.md", "# p")
    repo.commit("init")
    boundary("--include", "src")
    return repo


def test_writes_drift_and_exits_nonzero(base: Repo, add_cov: Command, run_cov: Command) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    base.write("src/a.py", "a2")
    base.commit("edit a")
    rc = run_cov()
    assert rc == 1
    drift = base.drift()
    assert drift is not None
    assert "## plan-a/p.md" in drift
    assert "- changed src/a.py" in drift


def test_clean_root_no_drift_file_and_exit_zero(base: Repo, add_cov: Command, run_cov: Command) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    rc = run_cov()
    assert rc == 0
    assert base.drift() is None


def test_deletes_stale_drift_when_clean(base: Repo, add_cov: Command, run_cov: Command) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    (base.root / "_rusu/plans/DRIFT.md").write_text("stale", encoding="utf-8")
    rc = run_cov()
    assert rc == 0
    assert base.drift() is None


def test_uncovered_block_rendered(base: Repo, add_cov: Command, run_cov: Command) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    rc = run_cov()
    assert rc == 1
    drift = base.drift()
    assert "## Uncovered" in drift
    assert "- src/b.py" in drift
    assert "(born)" in drift


def test_removed_with_rename_rendered(base: Repo, add_cov: Command, run_cov: Command) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    base.rename("src/a.py", "src/a_new.py")
    base.commit("rename a")
    rc = run_cov()
    assert rc == 1
    drift = base.drift()
    assert "- removed src/a.py" in drift
    assert "rename -> src/a_new.py" in drift


def test_file_count_pluralization(base: Repo, add_cov: Command, run_cov: Command) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    base.commit("cover")
    base.write("src/a.py", "a2")
    base.commit("solo")
    drift_rc = run_cov()
    assert drift_rc == 1
    drift = base.drift()
    assert "(1 file)" in drift and "(1 files)" not in drift


def test_unknown_folder_refused(base: Repo, run_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    rc = run_cov("_rusu/plans/ghost")
    assert rc == 1
    assert "not a folder" in capsys.readouterr().err


def test_folder_outside_the_plan_tree_refused(base: Repo, run_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    (base.root / "src").mkdir(exist_ok=True)
    rc = run_cov("src")
    assert rc == 1
    assert "not inside the plan tree" in capsys.readouterr().err


def test_clean_root_prints_no_drift(base: Repo, add_cov: Command, run_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    rc = run_cov()
    assert rc == 0
    assert "no drift" in capsys.readouterr().out


def test_drifted_root_prints_drift_path(base: Repo, add_cov: Command, run_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    base.write("src/a.py", "a2")
    base.commit("edit a")
    rc = run_cov()
    assert rc == 1
    out = capsys.readouterr().out
    assert "drift in 1 plan" in out
    assert "_rusu/plans/DRIFT.md" in out


def test_subfolder_scope_reports_only_that_subtree(repo: Repo, boundary: Command, add_cov: Command, run_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    repo.write("src/a.py", "a")
    repo.write("src/b.py", "b")
    repo.write("_rusu/plans/shell/p.md", "# p")
    repo.write("_rusu/plans/files/q.md", "# q")
    repo.commit("init")
    boundary("--include", "src")
    add_cov("_rusu/plans/shell/p.md", "src/a.py")
    add_cov("_rusu/plans/files/q.md", "src/b.py")
    repo.write("src/b.py", "b2")
    repo.commit("edit b")
    rc = run_cov("_rusu/plans/shell")
    assert rc == 0
    assert "_rusu/plans/shell/: no drift" in capsys.readouterr().out
    assert repo.drift() is not None


def test_subfolder_scope_surfaces_its_own_drift(repo: Repo, boundary: Command, add_cov: Command, run_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    repo.write("src/a.py", "a")
    repo.write("_rusu/plans/shell/p.md", "# p")
    repo.commit("init")
    boundary("--include", "src")
    add_cov("_rusu/plans/shell/p.md", "src/a.py")
    repo.write("src/a.py", "a2")
    repo.commit("edit a")
    rc = run_cov("_rusu/plans/shell")
    assert rc == 1
    assert "_rusu/plans/shell/: drift in 1 plan" in capsys.readouterr().out


def test_lost_stamp_rendered(base: Repo, run_cov: Command) -> None:
    base.write("_rusu/plans/plan-a/coverage.json", json.dumps({"p.md": {"src/a.py": "0" * 40}}))
    base.commit("plant a stamp that names no commit")
    rc = run_cov()
    assert rc == 1
    drift = base.drift()
    assert "- lost stamp src/a.py" in drift
    assert "00000000 names no commit in this repository" in drift
