import pytest

from tests.support import Command, Repo


@pytest.fixture
def planned(repo: Repo, boundary: Command) -> Repo:
    repo.write("src/a.py", "a")
    repo.write("_rusu/plans/plan-a/p.md", "# p")
    repo.write("_rusu/engine/scripts/placeholder", "x")
    repo.commit("init")
    boundary("--include", "src")
    return repo


def test_add_resolves_repo_relative_path_from_subdir(planned: Repo, add_cov: Command, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.chdir(planned.root / "_rusu/engine/scripts")
    head = planned.head()
    assert add_cov("_rusu/plans/plan-a/p.md", "src/a.py") == 0
    assert planned.coverage("_rusu/plans/plan-a") == {"p.md": {"src/a.py": head}}


def test_run_coverage_resolves_root_from_subdir(planned: Repo, add_cov: Command, run_cov: Command, monkeypatch: pytest.MonkeyPatch) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    monkeypatch.chdir(planned.root / "_rusu/engine/scripts")
    assert run_cov() == 0
    assert planned.drift() is None


def test_absolute_path_still_works(planned: Repo, add_cov: Command, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.chdir(planned.root / "_rusu/engine/scripts")
    head = planned.head()
    abs_md = str(planned.root / "_rusu/plans" / "plan-a" / "p.md")
    abs_src = str(planned.root / "src" / "a.py")
    assert add_cov(abs_md, abs_src) == 0
    assert planned.coverage("_rusu/plans/plan-a") == {"p.md": {"src/a.py": head}}


def test_cwd_relative_path_still_works(planned: Repo, add_cov: Command) -> None:
    head = planned.head()
    assert add_cov("_rusu/plans/plan-a/p.md", "src/a.py") == 0
    assert planned.coverage("_rusu/plans/plan-a") == {"p.md": {"src/a.py": head}}


def test_deleted_md_resolves_cwd_relatively_from_subdir(planned: Repo, add_cov: Command, remove_cov: Command, monkeypatch: pytest.MonkeyPatch) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    (planned.root / "_rusu/plans" / "plan-a" / "p.md").unlink()
    monkeypatch.chdir(planned.root / "_rusu/engine/scripts")
    assert remove_cov("../../plans/plan-a/p.md") == 0
    assert planned.coverage("_rusu/plans/plan-a") == {}


def test_ambiguous_path_is_an_error(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str], monkeypatch: pytest.MonkeyPatch) -> None:
    sub = planned.root / "_rusu/engine/scripts"
    (sub / "src").mkdir()
    (sub / "src" / "a.py").write_text("different", encoding="utf-8")
    monkeypatch.chdir(sub)
    assert add_cov("_rusu/plans/plan-a/p.md", "src/a.py") == 1
    err = capsys.readouterr().err
    assert "ambiguous path" in err
