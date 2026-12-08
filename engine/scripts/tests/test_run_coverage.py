import pytest


@pytest.fixture
def base(repo, boundary, add_cov):
    repo.write("src/a.py", "a")
    repo.write("src/b.py", "b")
    repo.write("_rusu/plans/plan-a/p.md", "# p")
    repo.commit("init")
    boundary("--include", "src")
    return repo


def test_writes_drift_and_exits_nonzero(base, add_cov, run_cov):
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    base.write("src/a.py", "a2")
    base.commit("edit a")
    rc = run_cov()
    assert rc == 1
    drift = base.drift()
    assert drift is not None
    assert "## plan-a/p.md" in drift
    assert "- changed src/a.py" in drift


def test_clean_root_no_drift_file_and_exit_zero(base, add_cov, run_cov):
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    rc = run_cov()
    assert rc == 0
    assert base.drift() is None


def test_deletes_stale_drift_when_clean(base, add_cov, run_cov):
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    (base.root / "_rusu/plans/DRIFT.md").write_text("stale", encoding="utf-8")
    rc = run_cov()
    assert rc == 0
    assert base.drift() is None


def test_uncovered_block_rendered(base, add_cov, run_cov):
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    rc = run_cov()
    assert rc == 1
    drift = base.drift()
    assert "## Uncovered" in drift
    assert "- src/b.py" in drift
    assert "(born)" in drift


def test_removed_with_rename_rendered(base, add_cov, run_cov):
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    base.rename("src/a.py", "src/a_new.py")
    base.commit("rename a")
    rc = run_cov()
    assert rc == 1
    drift = base.drift()
    assert "- removed src/a.py" in drift
    assert "rename -> src/a_new.py" in drift


def test_file_count_pluralization(base, add_cov, run_cov):
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    base.commit("cover")
    base.write("src/a.py", "a2")
    base.commit("solo")
    drift_rc = run_cov()
    assert drift_rc == 1
    drift = base.drift()
    assert "(1 file)" in drift and "(1 files)" not in drift


def test_unknown_folder_refused(base, run_cov, capsys):
    rc = run_cov("_rusu/plans/ghost")
    assert rc == 1
    assert "not a folder" in capsys.readouterr().err


def test_folder_outside_the_plan_tree_refused(base, run_cov, capsys):
    (base.root / "src").mkdir(exist_ok=True)
    rc = run_cov("src")
    assert rc == 1
    assert "not inside the plan tree" in capsys.readouterr().err


def test_clean_root_prints_no_drift(base, add_cov, run_cov, capsys):
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    rc = run_cov()
    assert rc == 0
    assert "no drift" in capsys.readouterr().out


def test_drifted_root_prints_drift_path(base, add_cov, run_cov, capsys):
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    base.write("src/a.py", "a2")
    base.commit("edit a")
    rc = run_cov()
    assert rc == 1
    out = capsys.readouterr().out
    assert "drift in 1 plan" in out
    assert "_rusu/plans/DRIFT.md" in out


def test_subfolder_scope_reports_only_that_subtree(repo, boundary, add_cov, run_cov, capsys):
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


def test_subfolder_scope_surfaces_its_own_drift(repo, boundary, add_cov, run_cov, capsys):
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
