import os
import subprocess
import time
from pathlib import Path

import pytest

from tests.support import Repo

HOOK_SOURCE = Path(__file__).resolve().parents[2] / "hooks" / "pre-commit"
FORMATTING_STARTED = ".formatting-started"

UV_STUB = f"""#!/bin/sh
touch "{FORMATTING_STARTED}"
sleep "${{STUB_FORMAT_DELAY:-0}}"
"""


@pytest.fixture
def hooked(repo: Repo, tmp_path: Path) -> Repo:
    for name in ("a1.txt", "a2.txt", "b1.txt", "base.txt"):
        repo.write(name, "v0\n")
    repo.write("_rusu/project.toml", "")
    repo.commit("base")

    bin_dir = tmp_path / "bin"
    bin_dir.mkdir()
    uv = bin_dir / "uv"
    uv.write_text(UV_STUB, encoding="utf-8", newline="\n")
    uv.chmod(0o755)
    repo.stub_path = f"{bin_dir}{os.pathsep}{os.environ['PATH']}"

    hooks = repo.root / ".git" / "hooks"
    hooks.mkdir(parents=True, exist_ok=True)
    hook = hooks / "pre-commit"
    hook.write_text(HOOK_SOURCE.read_text(encoding="utf-8"), encoding="utf-8", newline="\n")
    hook.chmod(0o755)
    return repo


def commit(repo: Repo, message: str) -> subprocess.CompletedProcess[str]:
    return subprocess.run(["git", "commit", "-m", message], cwd=repo.root, env=commit_env(repo, "0"), capture_output=True, text=True)


def start_commit(repo: Repo, message: str, delay: str) -> subprocess.Popen[str]:
    return subprocess.Popen(["git", "commit", "-m", message], cwd=repo.root, env=commit_env(repo, delay), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)


def commit_env(repo: Repo, delay: str) -> dict[str, str]:
    return {**os.environ, "PATH": repo.stub_path, "STUB_FORMAT_DELAY": delay}


def committed_paths(repo: Repo) -> list[str]:
    out = repo.git("show", "--name-only", "--format=", "HEAD")
    return sorted(path for path in out.splitlines() if path)


def wait_for_formatting(repo: Repo, timeout: float = 20.0) -> None:
    marker = repo.root / FORMATTING_STARTED
    deadline = time.time() + timeout
    while time.time() < deadline:
        if marker.exists():
            time.sleep(0.2)
            return
        time.sleep(0.02)
    raise AssertionError("the staged-file rules never started")


def test_ordinary_commit_is_untouched(hooked: Repo) -> None:
    hooked.write("a1.txt", "changed\n")
    hooked.git("add", "a1.txt")

    assert commit(hooked, "solo").returncode == 0
    assert committed_paths(hooked) == ["a1.txt"]


def test_the_project_rules_run_over_the_staged_files(hooked: Repo) -> None:
    hooked.write("a1.txt", "changed\n")
    hooked.git("add", "a1.txt")

    assert commit(hooked, "solo").returncode == 0
    assert (hooked.root / FORMATTING_STARTED).exists()


def test_no_rules_file_skips_the_project_rules(hooked: Repo) -> None:
    hooked.git("rm", "-q", "_rusu/project.toml")

    assert commit(hooked, "drop rules").returncode == 0
    assert not (hooked.root / FORMATTING_STARTED).exists()


def test_staged_deletion_still_commits(hooked: Repo) -> None:
    hooked.git("rm", "-q", "base.txt")

    assert commit(hooked, "delete").returncode == 0
    assert committed_paths(hooked) == ["base.txt"]


@pytest.mark.parametrize("target", ["directory", "a1.txt", "missing"])
def test_staged_symlink_keeps_its_target(hooked: Repo, target: str) -> None:
    (hooked.root / "directory").mkdir()
    (hooked.root / "link").symlink_to(target, target_is_directory=target == "directory")
    hooked.git("add", "link")
    staged_entry = hooked.git("ls-files", "--stage", "link")

    result = commit(hooked, "add symlink")

    assert result.returncode == 0, result.stderr
    assert hooked.git("ls-files", "--stage", "link") == staged_entry
    assert hooked.git("show", "HEAD:link") == target


def test_unstaged_file_does_not_replace_staged_symlink(hooked: Repo) -> None:
    link = hooked.root / "link"
    link.symlink_to("a1.txt")
    hooked.git("add", "link")
    link.unlink()
    hooked.write("link", "unstaged\n")

    result = commit(hooked, "add symlink")

    assert result.returncode == 0, result.stderr
    assert hooked.git("show", "HEAD:link") == "a1.txt"
    assert link.read_text() == "unstaged\n"


def test_a_concurrent_add_cannot_join_the_commit(hooked: Repo) -> None:
    hooked.write("a1.txt", "mine\n")
    hooked.write("b1.txt", "theirs\n")
    hooked.git("add", "a1.txt")

    proc = start_commit(hooked, "mine", delay="3")
    wait_for_formatting(hooked)
    hooked.git("add", "b1.txt")
    out = proc.communicate()[0]

    assert proc.returncode != 0
    assert "index changed while this commit was being prepared" in out
    assert "b1.txt" in out
    assert hooked.git("log", "--oneline", "-1").endswith("base")


def test_an_aborted_commit_loses_no_staging(hooked: Repo) -> None:
    hooked.write("a1.txt", "mine\n")
    hooked.write("b1.txt", "theirs\n")
    hooked.git("add", "a1.txt")

    proc = start_commit(hooked, "mine", delay="3")
    wait_for_formatting(hooked)
    hooked.git("add", "b1.txt")
    proc.communicate()

    staged = sorted(path for path in hooked.git("diff", "--cached", "--name-only").splitlines() if path)
    assert staged == ["a1.txt", "b1.txt"]


def test_a_concurrent_unstage_cannot_shrink_the_commit(hooked: Repo) -> None:
    hooked.write("a1.txt", "mine\n")
    hooked.write("a2.txt", "mine too\n")
    hooked.git("add", "a1.txt", "a2.txt")

    proc = start_commit(hooked, "mine", delay="3")
    wait_for_formatting(hooked)
    hooked.git("restore", "--staged", "a2.txt")
    proc.communicate()

    assert proc.returncode != 0
    assert hooked.git("log", "--oneline", "-1").endswith("base")


def test_retrying_after_an_abort_commits_exactly_the_authors_set(hooked: Repo) -> None:
    hooked.write("a1.txt", "mine\n")
    hooked.write("b1.txt", "theirs\n")
    hooked.git("add", "a1.txt")

    proc = start_commit(hooked, "mine", delay="3")
    wait_for_formatting(hooked)
    hooked.git("add", "b1.txt")
    proc.communicate()

    hooked.git("restore", "--staged", "b1.txt")
    assert commit(hooked, "retry").returncode == 0
    assert committed_paths(hooked) == ["a1.txt"]
