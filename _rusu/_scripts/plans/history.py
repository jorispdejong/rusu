from dataclasses import dataclass
from pathlib import Path

from plans.git import chunked, git_known_commits, run_git
from plans.history_reads import (
    Commit,
    RangeCommits,
    Rename,
    read_range_commits,
    read_range_parents,
    read_range_renames,
)


@dataclass
class RenameStep:
    sha: str
    src: str
    dst: str


class RangeRead:
    def __init__(self, repo_root: Path, span: str) -> None:
        self._repo_root = repo_root
        self._span = span
        self._commits: RangeCommits = read_range_commits(repo_root, span)
        self._renames: list[Rename] | None = None

    def commits_for(self, relpath: str, excluded: frozenset[str]) -> list[Commit]:
        return [self._commits.commits[full] for full in self._commits.touched.get(relpath, []) if full not in excluded]

    def renames(self) -> list[Rename]:
        if self._renames is None:
            self._renames = read_range_renames(self._repo_root, self._span)
        return self._renames


class Window:
    def __init__(self, read: RangeRead, excluded: frozenset[str]) -> None:
        self._read = read
        self._excluded = excluded

    def commits_for(self, relpath: str) -> list[Commit]:
        return self._read.commits_for(relpath, self._excluded)

    def rename_trail(self, oldpath: str) -> list[RenameStep]:
        steps: list[RenameStep] = []
        current = oldpath
        for rename in reversed(self._read.renames()):
            if rename.full_sha in self._excluded:
                continue
            if rename.src == current:
                steps.append(RenameStep(rename.sha, rename.src, rename.dst))
                current = rename.dst
        return steps


def git_windows(repo_root: Path, shas: set[str]) -> dict[str, Window]:
    if not shas:
        return {}
    known = git_known_commits(repo_root, sorted(shas))
    base = _octopus_base(repo_root, sorted(known))
    if base is None:
        return {sha: _own_window(repo_root, sha) for sha in known}
    span = f"{base}..HEAD"
    shared = RangeRead(repo_root, span)
    parent_map = read_range_parents(repo_root, span)
    windows: dict[str, Window] = {}
    for sha in known:
        if sha == base:
            windows[sha] = Window(shared, frozenset())
        elif sha in parent_map:
            windows[sha] = Window(shared, _reachable(sha, parent_map))
        else:
            windows[sha] = _own_window(repo_root, sha)
    return windows


def _own_window(repo_root: Path, sha: str) -> Window:
    return Window(RangeRead(repo_root, f"{sha}..HEAD"), frozenset())


def _octopus_base(repo_root: Path, shas: list[str]) -> str | None:
    if len(shas) == 1:
        return run_git(["rev-parse", "--verify", "--quiet", shas[0] + "^{commit}"], cwd=repo_root)
    base: str | None = None
    for chunk in chunked(shas):
        args = [base, *chunk] if base else chunk
        base = run_git(["merge-base", "--octopus", *args], cwd=repo_root)
        if base is None:
            return None
    return base


def _reachable(sha: str, parent_map: dict[str, list[str]]) -> frozenset[str]:
    seen = {sha}
    stack = [sha]
    while stack:
        for parent in parent_map.get(stack.pop(), ()):
            if parent in parent_map and parent not in seen:
                seen.add(parent)
                stack.append(parent)
    return frozenset(seen)
