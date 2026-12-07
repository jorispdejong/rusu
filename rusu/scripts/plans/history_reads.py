from dataclasses import dataclass, field
from pathlib import Path

from plans.git import run_git


@dataclass
class Commit:
    sha: str
    subject: str
    file_count: int


@dataclass
class Rename:
    full_sha: str
    sha: str
    src: str
    dst: str


@dataclass
class RangeCommits:
    commits: dict[str, Commit] = field(default_factory=dict)
    touched: dict[str, list[str]] = field(default_factory=dict)


def read_range_commits(repo_root: Path, span: str) -> RangeCommits:
    read = RangeCommits()
    out = run_git(["log", "--no-renames", "--name-only", "--format=%x00%H%x00%h%x00%s", span], cwd=repo_root)
    if not out:
        return read
    full = ""
    for line in out.splitlines():
        if line.startswith("\0"):
            _empty, full, short, subject = line.split("\0", 3)
            read.commits[full] = Commit(short, subject, 0)
            continue
        if not line.strip() or not full:
            continue
        read.commits[full].file_count += 1
        read.touched.setdefault(line, []).append(full)
    return read


def read_range_renames(repo_root: Path, span: str) -> list[Rename]:
    out = run_git(["log", "-M", "--name-status", "--format=%x00%H%x00%h", span], cwd=repo_root)
    if out is None:
        return []
    renames: list[Rename] = []
    full = ""
    short = ""
    for line in out.splitlines():
        if line.startswith("\0"):
            _empty, full, short = line.split("\0", 2)
            continue
        parts = line.split("\t")
        if parts[0].startswith("R") and len(parts) == 3:
            renames.append(Rename(full, short, parts[1], parts[2]))
    return renames


def read_range_parents(repo_root: Path, span: str) -> dict[str, list[str]]:
    out = run_git(["rev-list", "--parents", span], cwd=repo_root)
    if out is None:
        return {}
    parents: dict[str, list[str]] = {}
    for line in out.splitlines():
        shas = line.split()
        if shas:
            parents[shas[0]] = shas[1:]
    return parents


def git_first_commit_for(repo_root: Path, relpath: str) -> Commit | None:
    out = run_git(["log", "--format=%H%x00%h%x00%s", "HEAD", "--", relpath], cwd=repo_root)
    if not out:
        return None
    full, short, subject = out.splitlines()[-1].split("\0", 2)
    return Commit(short, subject, _commit_file_count(repo_root, full))


def _commit_file_count(repo_root: Path, full_sha: str) -> int:
    out = run_git(["show", "--name-only", "--format=", "--no-renames", full_sha], cwd=repo_root)
    if out is None:
        return 0
    return sum(1 for line in out.splitlines() if line.strip())
