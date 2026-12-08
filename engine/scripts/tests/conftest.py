from pathlib import Path

import pytest

from plans import add_to_coverage, doc_lint, find_plans, mark_cleaned, remove_from_coverage, run_coverage, set_boundary
from plans import cleanup_status as cleanup_status_command
from plans.detector import build_report
from plans.git import git_repo_root
from tests.support import CapturedCommand, Command, Detect, Repo


@pytest.fixture
def repo(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Repo:
    root = tmp_path / "repo"
    root.mkdir()
    r = Repo(root)
    r.git("init")
    r.git("config", "user.email", "test@test.com")
    r.git("config", "user.name", "test")
    r.git("config", "core.autocrlf", "false")
    r.git("commit", "-m", "init", "--allow-empty")
    monkeypatch.chdir(root)
    return r


@pytest.fixture
def add_cov() -> Command:
    return lambda *args: add_to_coverage.main(list(args))


@pytest.fixture
def remove_cov() -> Command:
    return lambda *args: remove_from_coverage.main(list(args))


@pytest.fixture
def boundary() -> Command:
    return lambda *args: set_boundary.main(list(args))


@pytest.fixture
def detect() -> Detect:
    return lambda: build_report(git_repo_root())


@pytest.fixture
def run_cov() -> Command:
    return lambda *args: run_coverage.main(list(args))


@pytest.fixture
def find(capsys: pytest.CaptureFixture[str]) -> CapturedCommand:
    def _run(*args: str) -> tuple[int, str]:
        code = find_plans.main(list(args))
        return code, capsys.readouterr().out

    return _run


@pytest.fixture
def cleanup_status(capsys: pytest.CaptureFixture[str]) -> CapturedCommand:
    def _run(*args: str) -> tuple[int, str]:
        code = cleanup_status_command.main(list(args))
        return code, capsys.readouterr().out

    return _run


@pytest.fixture
def mark(capsys: pytest.CaptureFixture[str]) -> CapturedCommand:
    def _run(*args: str) -> tuple[int, str]:
        code = mark_cleaned.main(list(args))
        captured = capsys.readouterr()
        return code, captured.out + captured.err

    return _run


@pytest.fixture
def lint(capsys: pytest.CaptureFixture[str]) -> CapturedCommand:
    def _run(*args: str) -> tuple[int, str]:
        code = doc_lint.main(list(args))
        return code, capsys.readouterr().out

    return _run
