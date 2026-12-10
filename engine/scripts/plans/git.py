import os
import subprocess
from collections.abc import Iterator
from pathlib import Path

from plans.errors import CoverageError

SHORT_SHA_LENGTH = 8

_PATHSPEC_CHUNK = 150
_HOOK_PINNED_VARIABLES = ("GIT_DIR", "GIT_WORK_TREE")


def git_repo_root() -> Path:
    try:
        result = subprocess.run(["git", "rev-parse", "--show-toplevel"], cwd=Path.cwd(), capture_output=True, text=True, env=git_discovery_env())
    except FileNotFoundError:
        raise CoverageError("git is not installed or not on PATH")
    if result.returncode != 0:
        raise CoverageError("not inside a git repository")
    return Path(result.stdout.strip()).resolve()


def git_discovery_env() -> dict[str, str]:
    return {key: value for key, value in os.environ.items() if key not in _HOOK_PINNED_VARIABLES}


def git_head(repo_root: Path) -> str:
    out = run_git(["rev-parse", "HEAD"], cwd=repo_root)
    if out is None:
        raise CoverageError("could not resolve HEAD")
    return out


def git_tracked_files(repo_root: Path, relpaths: list[str]) -> list[str]:
    return _list_files(repo_root, ["ls-files", "-z"], relpaths)


def git_ignored_tracked_files(repo_root: Path, relpaths: list[str]) -> list[str]:
    return _list_files(repo_root, ["ls-files", "-z", "--cached", "--ignored", "--exclude-standard"], relpaths)


def git_untracked_files(repo_root: Path, relpaths: list[str]) -> list[str]:
    return _list_files(repo_root, ["ls-files", "-z", "--others", "--exclude-standard"], relpaths)


def git_dirty_files(repo_root: Path, relpaths: list[str]) -> list[str]:
    return sorted(set(_list_files(repo_root, ["diff", "--name-only", "-z", "HEAD"], relpaths)))


def git_live_paths(repo_root: Path) -> set[str]:
    out = run_git(["ls-tree", "-r", "--name-only", "-z", "HEAD"], cwd=repo_root)
    if out is None:
        raise CoverageError("could not list HEAD tree")
    return {part for part in out.split("\0") if part}


def git_known_commits(repo_root: Path, shas: list[str]) -> set[str]:
    known: set[str] = set()
    for chunk in chunked(shas):
        stdin = "".join(f"{sha}^{{commit}}\n" for sha in chunk)
        out = _run_git_input(["cat-file", "--batch-check"], stdin, cwd=repo_root)
        if out is None:
            continue
        for sha, line in zip(chunk, out.splitlines()):
            if not line.endswith(" missing"):
                known.add(sha)
    return known


def chunked(items: list[str]) -> Iterator[list[str]]:
    for start in range(0, len(items), _PATHSPEC_CHUNK):
        yield items[start : start + _PATHSPEC_CHUNK]


def run_git(args: list[str], cwd: Path) -> str | None:
    try:
        result = subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True)
    except FileNotFoundError:
        raise CoverageError("git is not installed or not on PATH")
    if result.returncode != 0:
        return None
    return result.stdout.strip()


def _run_git_input(args: list[str], stdin: str, cwd: Path) -> str | None:
    try:
        result = subprocess.run(["git", *args], cwd=cwd, input=stdin, capture_output=True, text=True)
    except FileNotFoundError:
        raise CoverageError("git is not installed or not on PATH")
    if result.returncode != 0:
        return None
    return result.stdout


def _list_files(repo_root: Path, command: list[str], relpaths: list[str]) -> list[str]:
    files: list[str] = []
    for chunk in chunked(relpaths):
        out = run_git([*command, "--", *chunk], cwd=repo_root)
        if out is None:
            raise CoverageError(f"git {command[0]} failed for {' '.join(chunk)}")
        files.extend(part for part in out.split("\0") if part)
    return files
