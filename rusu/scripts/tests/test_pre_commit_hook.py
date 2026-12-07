import os
import subprocess
import time
from pathlib import Path

import pytest

HOOK_SOURCE = Path(__file__).resolve().parent.parent / "hooks" / "pre-commit"
FORMATTING_STARTED = ".formatting-started"

UV_STUB = f"""#!/bin/sh
touch "{FORMATTING_STARTED}"
sleep "${{STUB_FORMAT_DELAY:-0}}"
"""


@pytest.fixture
def hooked(repo, tmp_path: Path):
    for name in ("a1.txt", "a2.txt", "b1.txt", "base.txt"):
        repo.write(name, "v0\n")
    repo.write("rusu/scripts/project.toml", "")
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


def commit(repo, message: str, delay: str = "0", background: bool = False):
    env = {**os.environ, "PATH": repo.stub_path, "STUB_FORMAT_DELAY": delay}
    args = ["git", "commit", "-m", message]
    if background:
        return subprocess.Popen(args, cwd=repo.root, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    return subprocess.run(args, cwd=repo.root, env=env, capture_output=True, text=True)


def committed_paths(repo) -> list[str]:
    out = repo._git("show", "--name-only", "--format=", "HEAD")
    return sorted(path for path in out.splitlines() if path)


def wait_for_formatting(repo, timeout: float = 20.0) -> None:
    marker = repo.root / FORMATTING_STARTED
    deadline = time.time() + timeout
    while time.time() < deadline:
        if marker.exists():
            time.sleep(0.2)
            return
        time.sleep(0.02)
    raise AssertionError("the staged-file rules never started")


def test_ordinary_commit_is_untouched(hooked):
    hooked.write("a1.txt", "changed\n")
    hooked._git("add", "a1.txt")

    assert commit(hooked, "solo").returncode == 0
    assert committed_paths(hooked) == ["a1.txt"]


def test_the_project_rules_run_over_the_staged_files(hooked):
    hooked.write("a1.txt", "changed\n")
    hooked._git("add", "a1.txt")

    assert commit(hooked, "solo").returncode == 0
    assert (hooked.root / FORMATTING_STARTED).exists()


def test_no_rules_file_skips_the_project_rules(hooked):
    hooked._git("rm", "-q", "rusu/scripts/project.toml")

    assert commit(hooked, "drop rules").returncode == 0
    assert not (hooked.root / FORMATTING_STARTED).exists()


def test_staged_deletion_still_commits(hooked):
    hooked._git("rm", "-q", "base.txt")

    assert commit(hooked, "delete").returncode == 0
    assert committed_paths(hooked) == ["base.txt"]


@pytest.mark.parametrize("target", ["directory", "a1.txt", "missing"])
def test_staged_symlink_keeps_its_target(hooked, target):
    (hooked.root / "directory").mkdir()
    (hooked.root / "link").symlink_to(target, target_is_directory=target == "directory")
    hooked._git("add", "link")
    staged_entry = hooked._git("ls-files", "--stage", "link")

    result = commit(hooked, "add symlink")

    assert result.returncode == 0, result.stderr
    assert hooked._git("ls-files", "--stage", "link") == staged_entry
    assert hooked._git("show", "HEAD:link") == target


def test_unstaged_file_does_not_replace_staged_symlink(hooked):
    link = hooked.root / "link"
    link.symlink_to("a1.txt")
    hooked._git("add", "link")
    link.unlink()
    hooked.write("link", "unstaged\n")

    result = commit(hooked, "add symlink")

    assert result.returncode == 0, result.stderr
    assert hooked._git("show", "HEAD:link") == "a1.txt"
    assert link.read_text() == "unstaged\n"


def test_a_concurrent_add_cannot_join_the_commit(hooked):
    hooked.write("a1.txt", "mine\n")
    hooked.write("b1.txt", "theirs\n")
    hooked._git("add", "a1.txt")

    proc = commit(hooked, "mine", delay="3", background=True)
    wait_for_formatting(hooked)
    hooked._git("add", "b1.txt")
    out = proc.communicate()[0]

    assert proc.returncode != 0
    assert "index changed while this commit was being prepared" in out
    assert "b1.txt" in out
    assert hooked._git("log", "--oneline", "-1").endswith("base")


def test_an_aborted_commit_loses_no_staging(hooked):
    hooked.write("a1.txt", "mine\n")
    hooked.write("b1.txt", "theirs\n")
    hooked._git("add", "a1.txt")

    proc = commit(hooked, "mine", delay="3", background=True)
    wait_for_formatting(hooked)
    hooked._git("add", "b1.txt")
    proc.communicate()

    staged = sorted(path for path in hooked._git("diff", "--cached", "--name-only").splitlines() if path)
    assert staged == ["a1.txt", "b1.txt"]


def test_a_concurrent_unstage_cannot_shrink_the_commit(hooked):
    hooked.write("a1.txt", "mine\n")
    hooked.write("a2.txt", "mine too\n")
    hooked._git("add", "a1.txt", "a2.txt")

    proc = commit(hooked, "mine", delay="3", background=True)
    wait_for_formatting(hooked)
    hooked._git("restore", "--staged", "a2.txt")
    proc.communicate()

    assert proc.returncode != 0
    assert hooked._git("log", "--oneline", "-1").endswith("base")


def test_retrying_after_an_abort_commits_exactly_the_authors_set(hooked):
    hooked.write("a1.txt", "mine\n")
    hooked.write("b1.txt", "theirs\n")
    hooked._git("add", "a1.txt")

    proc = commit(hooked, "mine", delay="3", background=True)
    wait_for_formatting(hooked)
    hooked._git("add", "b1.txt")
    proc.communicate()

    hooked._git("restore", "--staged", "b1.txt")
    assert commit(hooked, "retry").returncode == 0
    assert committed_paths(hooked) == ["a1.txt"]
