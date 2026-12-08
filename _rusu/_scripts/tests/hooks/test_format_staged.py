import sys
from collections.abc import Callable
from pathlib import Path

import pytest

from hooks import format_staged
from tests.support import Repo

StagedRun = Callable[[str, list[str]], int]

RECORDER = """import pathlib
import sys

with pathlib.Path(sys.argv[1]).open("a") as record:
    record.write(" ".join(sys.argv[2:]) + chr(10))
"""
FAILER = """import sys

sys.exit(3)
"""


def rule(name: str, files: str, command: list[str], under: str | None = None) -> str:
    lines = ["[[staged]]", f'name = "{name}"', f"files = '{files}'", "run = [" + ", ".join(f"'{part}'" for part in command) + "]"]
    if under is not None:
        lines.append(f'under = "{under}"')
    return "\n".join(lines) + "\n\n"


def script(folder: Path, name: str, source: str) -> str:
    path = folder / name
    path.write_text(source, encoding="utf-8")
    return path.as_posix()


def record_command(record: Path) -> list[str]:
    return [Path(sys.executable).as_posix(), script(record.parent, "recorder.py", RECORDER), record.as_posix()]


@pytest.fixture
def staged(repo: Repo, tmp_path: Path) -> StagedRun:
    paths_file = tmp_path / "paths"

    def _run(rules: str, paths: list[str]) -> int:
        repo.write("_rusu/project.toml", rules)
        paths_file.write_text("\n".join(paths) + "\n", encoding="utf-8")
        return format_staged.main([str(paths_file)])

    return _run


def test_a_rule_receives_only_the_paths_it_selects(staged: StagedRun, tmp_path: Path) -> None:
    record = tmp_path / "record"
    rules = rule("python", r"\.py$", record_command(record))

    assert staged(rules, ["src/a.py", "docs/b.md", "src/c.py"]) == 0
    assert record.read_text(encoding="utf-8").split() == ["src/a.py", "src/c.py"]


def test_under_limits_a_rule_to_one_folder(staged: StagedRun, tmp_path: Path) -> None:
    record = tmp_path / "record"
    rules = rule("python", r"\.py$", record_command(record), under="api")

    assert staged(rules, ["api/a.py", "apiary/b.py", "web/c.py"]) == 0
    assert record.read_text(encoding="utf-8").split() == ["api/a.py"]


def test_a_rule_that_selects_nothing_does_not_run(staged: StagedRun, tmp_path: Path) -> None:
    record = tmp_path / "record"
    rules = rule("python", r"\.py$", record_command(record))

    assert staged(rules, ["docs/b.md"]) == 0
    assert not record.exists()


def test_rules_run_in_the_order_they_are_written(staged: StagedRun, tmp_path: Path) -> None:
    record = tmp_path / "record"
    rules = rule("first", r"\.py$", [*record_command(record), "first"]) + rule("second", r"\.py$", [*record_command(record), "second"])

    assert staged(rules, ["a.py"]) == 0
    assert record.read_text(encoding="utf-8").splitlines() == ["first a.py", "second a.py"]


def test_a_failing_rule_fails_the_run_and_stops_later_rules(staged: StagedRun, tmp_path: Path, capsys: pytest.CaptureFixture[str]) -> None:
    record = tmp_path / "record"
    rules = rule("breaks", r"\.py$", [Path(sys.executable).as_posix(), script(tmp_path, "failer.py", FAILER)]) + rule("later", r"\.py$", record_command(record))

    assert staged(rules, ["a.py"]) == 1
    assert "breaks" in capsys.readouterr().err
    assert not record.exists()


def test_no_rules_file_is_a_clean_run(repo: Repo, tmp_path: Path) -> None:
    paths_file = tmp_path / "paths"
    paths_file.write_text("a.py\n", encoding="utf-8")

    assert format_staged.main([str(paths_file)]) == 0


def test_a_rule_without_a_command_is_refused(staged: StagedRun, capsys: pytest.CaptureFixture[str]) -> None:
    assert staged('[[staged]]\nname = "broken"\nfiles = "x"\n', ["a.py"]) == 1
    assert "needs run" in capsys.readouterr().err


def test_a_missing_command_is_reported(staged: StagedRun, capsys: pytest.CaptureFixture[str]) -> None:
    rules = rule("ghost", r"\.py$", ["no-such-command-here"])

    assert staged(rules, ["a.py"]) == 1
    assert "command not found" in capsys.readouterr().err
