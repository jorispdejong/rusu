import pytest

from tests.support import Command, Repo


def setup_plan(repo: Repo) -> None:
    repo.write("src/a.py", "a")
    repo.write("_rusu/plans/plan-a/p.md", "# p")
    repo.commit("init tree")


def test_include_creates_boundary(repo: Repo, boundary: Command) -> None:
    setup_plan(repo)
    assert boundary("--include", "src") == 0
    assert repo.boundary() == {"include": ["src"], "exclude": []}


def test_include_and_exclude(repo: Repo, boundary: Command) -> None:
    setup_plan(repo)
    repo.write("src/legacy/old.py", "o")
    repo.commit("add legacy")
    assert boundary("--include", "src", "--exclude", "src/legacy") == 0
    assert repo.boundary() == {"include": ["src"], "exclude": ["src/legacy"]}


def test_exclude_under_no_include_refused(repo: Repo, boundary: Command, capsys: pytest.CaptureFixture[str]) -> None:
    setup_plan(repo)
    repo.write("other/x.py", "x")
    repo.commit("add other")
    rc = boundary("--include", "src", "--exclude", "other")
    assert rc == 1
    err = capsys.readouterr().err
    assert "carve nothing" in err and "other" in err
    assert repo.boundary() is None


def test_remove_include(repo: Repo, boundary: Command) -> None:
    setup_plan(repo)
    repo.write("pkg/y.py", "y")
    repo.commit("add pkg")
    boundary("--include", "src", "--include", "pkg")
    assert boundary("--remove-include", "pkg") == 0
    assert repo.boundary()["include"] == ["src"]


def test_remove_include_not_stored_refused(repo: Repo, boundary: Command, capsys: pytest.CaptureFixture[str]) -> None:
    setup_plan(repo)
    boundary("--include", "src")
    rc = boundary("--remove-include", "src/nope")
    assert rc == 1
    assert "not currently stored" in capsys.readouterr().err
    assert repo.boundary()["include"] == ["src"]


def test_remove_exclude_not_stored_refused(repo: Repo, boundary: Command, capsys: pytest.CaptureFixture[str]) -> None:
    setup_plan(repo)
    boundary("--include", "src")
    rc = boundary("--remove-exclude", "src/whatever")
    assert rc == 1
    assert "not currently stored" in capsys.readouterr().err


def test_plan_tree_path_refused(repo: Repo, boundary: Command, capsys: pytest.CaptureFixture[str]) -> None:
    setup_plan(repo)
    rc = boundary("--include", "_rusu/plans/plan-a")
    assert rc == 1
    assert "inside the Rusu folder" in capsys.readouterr().err


def test_nonexistent_path_refused(repo: Repo, boundary: Command, capsys: pytest.CaptureFixture[str]) -> None:
    setup_plan(repo)
    rc = boundary("--include", "ghost")
    assert rc == 1
    assert "path not found" in capsys.readouterr().err


def test_nothing_to_do_refused(repo: Repo, boundary: Command, capsys: pytest.CaptureFixture[str]) -> None:
    setup_plan(repo)
    rc = boundary()
    assert rc == 1
    assert "nothing to do" in capsys.readouterr().err


def test_rusu_folder_path_refused(repo: Repo, boundary: Command, capsys: pytest.CaptureFixture[str]) -> None:
    setup_plan(repo)
    repo.write("_rusu/conventions/python.md", "# python")
    repo.commit("add a convention")
    rc = boundary("--include", "_rusu/conventions")
    assert rc == 1
    assert "inside the Rusu folder" in capsys.readouterr().err
