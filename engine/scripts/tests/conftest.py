import json
import subprocess
from collections.abc import Callable
from pathlib import Path

import pytest

from plans import add_to_coverage, doc_lint, find_plans, mark_cleaned, remove_from_coverage, run_coverage, set_boundary
from plans import cleanup_status as cleanup_status_command
from plans.detector import Report, build_report
from plans.git import git_repo_root


class Repo:
    def __init__(self, root: Path):
        self.root = root

    def write(self, relpath: str, content: str = "x") -> Path:
        path = self.root / relpath
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")
        return path

    def remove(self, relpath: str) -> None:
        self._git("rm", "-q", "--", relpath)

    def rename(self, src: str, dst: str) -> None:
        (self.root / dst).parent.mkdir(parents=True, exist_ok=True)
        self._git("mv", src, dst)

    def commit(self, message: str = "c") -> str:
        self._git("add", "-A")
        self._git("commit", "-m", message, "--allow-empty")
        return self.head()

    def head(self) -> str:
        return self._git("rev-parse", "HEAD")

    def short(self, ref: str = "HEAD") -> str:
        return self._git("rev-parse", "--short", ref)

    def coverage(self, relfolder: str) -> dict | None:
        return self._read_json(relfolder, "coverage.json")

    def boundary(self) -> dict | None:
        return self._read_json("_rusu/plans", "boundary.json")

    def drift(self) -> str | None:
        path = self.root / "_rusu/plans" / "DRIFT.md"
        return path.read_text(encoding="utf-8") if path.exists() else None

    def _read_json(self, relfolder: str, name: str) -> dict | None:
        path = self.root / relfolder / name
        if not path.exists():
            return None
        return json.loads(path.read_text(encoding="utf-8"))

    def _git(self, *args: str) -> str:
        result = subprocess.run(["git", *args], cwd=self.root, capture_output=True, text=True, check=True)
        return result.stdout.strip()


@pytest.fixture
def repo(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Repo:
    root = tmp_path / "repo"
    root.mkdir()
    r = Repo(root)
    r._git("init")
    r._git("config", "user.email", "test@test.com")
    r._git("config", "user.name", "test")
    r._git("config", "core.autocrlf", "false")
    r._git("commit", "-m", "init", "--allow-empty")
    monkeypatch.chdir(root)
    return r


@pytest.fixture
def add_cov() -> Callable[..., int]:
    return lambda *args: add_to_coverage.main(list(args))


@pytest.fixture
def remove_cov() -> Callable[..., int]:
    return lambda *args: remove_from_coverage.main(list(args))


@pytest.fixture
def boundary() -> Callable[..., int]:
    return lambda *args: set_boundary.main(list(args))


@pytest.fixture
def detect() -> Callable[[], Report]:
    return lambda: build_report(git_repo_root())


@pytest.fixture
def run_cov() -> Callable[..., int]:
    return lambda *args: run_coverage.main(list(args))


@pytest.fixture
def find(capsys: pytest.CaptureFixture[str]) -> Callable[..., tuple[int, str]]:
    def _run(*args: str) -> tuple[int, str]:
        code = find_plans.main(list(args))
        return code, capsys.readouterr().out

    return _run


@pytest.fixture
def cleanup_status(capsys: pytest.CaptureFixture[str]) -> Callable[..., tuple[int, str]]:
    def _run(*args: str) -> tuple[int, str]:
        code = cleanup_status_command.main(list(args))
        return code, capsys.readouterr().out

    return _run


@pytest.fixture
def mark(capsys: pytest.CaptureFixture[str]) -> Callable[..., tuple[int, str]]:
    def _run(*args: str) -> tuple[int, str]:
        code = mark_cleaned.main(list(args))
        captured = capsys.readouterr()
        return code, captured.out + captured.err

    return _run


@pytest.fixture
def lint(capsys: pytest.CaptureFixture[str]) -> Callable[..., tuple[int, str]]:
    def _run(*args: str) -> tuple[int, str]:
        code = doc_lint.main(list(args))
        return code, capsys.readouterr().out

    return _run
