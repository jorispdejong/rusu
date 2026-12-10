from dataclasses import dataclass, field
from pathlib import Path

from plans.errors import CoverageError
from plans.git import git_live_paths
from plans.history import RenameStep, git_windows
from plans.history_reads import Commit, git_first_commit_for
from plans.paths import covered_by, posix_relative
from plans.tree import COVERAGE_FILENAME, PLAN_TREE_DIR, in_scope_files, plan_tree, read_boundary, read_json


@dataclass
class ChangedFinding:
    rel: str
    commits: list[Commit]


@dataclass
class RemovedFinding:
    rel: str
    commits: list[Commit]
    renames: list[RenameStep]


@dataclass
class LostStampFinding:
    rel: str
    stamp: str


Finding = ChangedFinding | RemovedFinding | LostStampFinding


@dataclass
class UncoveredFinding:
    rel: str
    birth: Commit | None


@dataclass
class Report:
    scope_rel: str
    by_md: dict[str, list[Finding]] = field(default_factory=dict)
    uncovered: list[UncoveredFinding] = field(default_factory=list)

    def add(self, md_id: str, finding: Finding) -> None:
        self.by_md.setdefault(md_id, []).append(finding)

    @property
    def has_drift(self) -> bool:
        return bool(self.by_md or self.uncovered)


def build_report(repo_root: Path) -> Report:
    boundary = read_boundary(repo_root)
    stamps = _collect_stamps(repo_root)
    report = Report(PLAN_TREE_DIR)

    live = git_live_paths(repo_root)
    windows = git_windows(repo_root, {sha for by_md in stamps.values() for sha in by_md.values()})

    for rel in sorted(stamps):
        if covered_by(rel, boundary["exclude"]):
            continue
        in_include = covered_by(rel, boundary["include"])
        removed = rel not in live
        for md_id in sorted(stamps[rel]):
            stamp = stamps[rel][md_id]
            window = windows.get(stamp)
            if removed:
                report.add(md_id, RemovedFinding(rel, [], []) if window is None else RemovedFinding(rel, window.commits_for(rel), window.rename_trail(rel)))
                continue
            if not in_include:
                continue
            if window is None:
                report.add(md_id, LostStampFinding(rel, stamp))
                continue
            commits = window.commits_for(rel)
            if commits:
                report.add(md_id, ChangedFinding(rel, commits))

    for rel in sorted(in_scope_files(boundary, repo_root)):
        if rel not in stamps:
            report.uncovered.append(UncoveredFinding(rel, git_first_commit_for(repo_root, rel)))

    return report


def _collect_stamps(repo_root: Path) -> dict[str, dict[str, str]]:
    tree = plan_tree(repo_root)
    if not tree.is_dir():
        return {}
    tree_rel = posix_relative(tree, repo_root)
    stamps: dict[str, dict[str, str]] = {}
    for coverage_path in sorted(tree.rglob(COVERAGE_FILENAME)):
        manifest = read_json(coverage_path, what="coverage")
        folder_rel = posix_relative(coverage_path.parent, repo_root)
        subfolder = folder_rel[len(tree_rel) + 1 :]
        for md_name, files in manifest.items():
            if not isinstance(files, dict):
                raise CoverageError(f"{coverage_path}: key {md_name} is not a file->sha object")
            md_id = f"{subfolder}/{md_name}" if subfolder else md_name
            for rel, sha in files.items():
                stamps.setdefault(rel, {})[md_id] = sha
    return stamps
