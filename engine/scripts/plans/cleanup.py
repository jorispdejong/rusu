from dataclasses import dataclass, field
from pathlib import Path

from plans.errors import CoverageError
from plans.git import git_known_commits, git_live_paths, git_tracked_files
from plans.history import git_windows
from plans.paths import posix_relative
from plans.plan_md import README_FILENAME
from plans.tree import COVERAGE_FILENAME, DRIFT_FILENAME, plan_tree, read_json, require_inside_plan_tree, write_json

CLEANUP_FILENAME = "cleanup.json"
ROOT_AREA = "(root)"
CLEANED_VERDICT = "cleaned"
NO_CLEANUP_VERDICT = "no-cleanup-needed"
DEFERRED_VERDICT = "deferred"
STATUS_NEVER = "never"
STATUS_STALE = "stale"
STATUS_CLEAN = "clean"
STATUS_DEFERRED = "deferred"
STATUSES = (STATUS_NEVER, STATUS_STALE, STATUS_CLEAN, STATUS_DEFERRED)

_GENERATED_MD = {DRIFT_FILENAME}
_ROOT_KEY = "."
_EXPIRING_VERDICTS = (CLEANED_VERDICT, NO_CLEANUP_VERDICT)
_DIRTY_STATUSES = (STATUS_NEVER, STATUS_STALE)


@dataclass
class Slice:
    folder_rel: str
    key: str
    own_mds: list[str] = field(default_factory=list)
    covered: list[str] = field(default_factory=list)
    plan_md_count: int = 0
    mark: dict | None = None
    deferred_via: str | None = None
    status: str = STATUS_NEVER
    unresolvable: bool = False
    changed: list[str] = field(default_factory=list)
    missing: list[str] = field(default_factory=list)

    @property
    def doc_only(self) -> bool:
        return self.plan_md_count == 0

    @property
    def dirty(self) -> bool:
        return self.status in _DIRTY_STATUSES

    def watched_files(self) -> list[str]:
        extra = [f"{self.folder_rel}/{COVERAGE_FILENAME}"] if self.plan_md_count else []
        return sorted(set(self.own_mds) | set(self.covered) | set(extra))


def ledger_path(repo_root: Path) -> Path:
    return plan_tree(repo_root) / CLEANUP_FILENAME


def read_ledger(repo_root: Path) -> dict:
    ledger = read_json(ledger_path(repo_root), what="cleanup ledger")
    return {k: v for k, v in ledger.items() if isinstance(v, dict) and v.get("verdict")}


def write_ledger(repo_root: Path, ledger: dict) -> list[str]:
    pruned = orphan_keys(repo_root, ledger)
    kept = {k: ledger[k] for k in ledger if k not in pruned}
    write_json(ledger_path(repo_root), {k: kept[k] for k in sorted(kept)})
    return pruned


def orphan_keys(repo_root: Path, ledger: dict) -> list[str]:
    tree = plan_tree(repo_root)
    return sorted(k for k in ledger if not _is_plan_folder(tree if k == _ROOT_KEY else tree / k))


def require_plan_folder(folder: Path, repo_root: Path, raw: str) -> str:
    if not folder.is_dir():
        raise CoverageError(f"plan folder not found: {raw}")
    require_inside_plan_tree(folder, repo_root, raw)
    folder_rel = posix_relative(folder, repo_root)
    if not (folder / README_FILENAME).exists():
        raise CoverageError(f"{folder_rel} has no {README_FILENAME}, so it is not a plan folder")
    return folder_rel


def slice_key(folder: Path, repo_root: Path) -> str:
    rel = folder.resolve().relative_to(plan_tree(repo_root).resolve()).as_posix()
    return _ROOT_KEY if rel == "." else rel


def deferral_for(key: str, ledger: dict) -> str | None:
    parts = [] if key == _ROOT_KEY else key.split("/")
    candidates = [_ROOT_KEY] + ["/".join(parts[: i + 1]) for i in range(len(parts))]
    for candidate in candidates:
        entry = ledger.get(candidate)
        if entry is not None and entry.get("verdict") == DEFERRED_VERDICT:
            return candidate
    return None


def collect_slices(scan_root: Path, repo_root: Path) -> list[Slice]:
    scan_root = scan_root.resolve()
    scan_rel = posix_relative(scan_root, repo_root)
    ledger = read_ledger(repo_root)
    folders = _plan_folders(scan_root)
    if not folders:
        raise CoverageError(f"no plan folders ({README_FILENAME}) found under {scan_rel}")
    tracked = set(git_tracked_files(repo_root, [scan_rel]))
    slices = [build_slice(folder, repo_root, tracked, ledger) for folder in folders]
    _classify_slices(slices, repo_root)
    return slices


def build_slice(folder: Path, repo_root: Path, tracked: set[str], ledger: dict) -> Slice:
    folder_rel = posix_relative(folder.resolve(), repo_root)
    key = slice_key(folder, repo_root)
    s = Slice(folder_rel, key)
    prefix = folder_rel + "/"
    s.own_mds = sorted(f for f in tracked if f.startswith(prefix) and "/" not in f[len(prefix) :] and f.endswith(".md") and f[len(prefix) :] not in _GENERATED_MD)
    coverage_path = folder / COVERAGE_FILENAME
    if coverage_path.exists():
        coverage = read_json(coverage_path, what="coverage")
        files: set[str] = set()
        for md_map in coverage.values():
            if isinstance(md_map, dict):
                s.plan_md_count += 1
                files.update(md_map.keys())
        s.covered = sorted(files)
    s.mark = ledger.get(key)
    s.deferred_via = deferral_for(key, ledger)
    return s


def area_of(slice_rel: str, root_rel: str) -> str:
    if slice_rel == root_rel:
        return ROOT_AREA
    tail = slice_rel[len(root_rel) + 1 :]
    return tail.split("/")[0]


def work_order(slices: list[Slice]) -> list[Slice]:
    return sorted(slices, key=lambda s: s.folder_rel, reverse=True)


def stale_stamps(folder: Path, repo_root: Path) -> list[str]:
    coverage_path = folder / COVERAGE_FILENAME
    if not coverage_path.exists():
        return []
    coverage = read_json(coverage_path, what="coverage")
    stamps: dict[str, set[str]] = {}
    for md_map in coverage.values():
        if isinstance(md_map, dict):
            for f, sha in md_map.items():
                stamps.setdefault(f, set()).add(sha)
    windows = git_windows(repo_root, {sha for shas in stamps.values() for sha in shas})
    return sorted(f for f, shas in stamps.items() if any(sha not in windows or windows[sha].commits_for(f) for sha in shas))


def is_whole_tree(scan_root: Path, repo_root: Path) -> bool:
    return scan_root.resolve() == plan_tree(repo_root).resolve()


def _is_plan_folder(folder: Path) -> bool:
    return folder.is_dir() and (folder / README_FILENAME).exists()


def _plan_folders(root: Path) -> list[Path]:
    folders: list[Path] = []
    if (root / README_FILENAME).exists():
        folders.append(root)
    for child in sorted(root.iterdir()):
        if child.is_dir() and not child.name.startswith(("_", ".")):
            folders.extend(_plan_folders(child))
    return folders


def _classify_slices(slices: list[Slice], repo_root: Path) -> None:
    live = git_live_paths(repo_root)
    shas = {s.mark["at"] for s in slices if s.deferred_via is None and s.mark and s.mark.get("verdict") in _EXPIRING_VERDICTS and s.mark.get("at")}
    known = git_known_commits(repo_root, sorted(shas))
    windows = git_windows(repo_root, known)
    for s in slices:
        s.missing = [f for f in s.covered if f not in live]
        if s.deferred_via is not None:
            s.status = STATUS_DEFERRED
            continue
        if s.mark is None or s.mark.get("verdict") not in _EXPIRING_VERDICTS or not s.mark.get("at"):
            s.status = STATUS_NEVER
            continue
        if s.mark["at"] not in known:
            s.status = STATUS_STALE
            s.unresolvable = True
            continue
        window = windows[s.mark["at"]]
        watched = sorted(set(s.watched_files()) | set(s.mark.get("files", [])))
        s.changed = [f for f in watched if window.commits_for(f)]
        s.status = STATUS_STALE if s.changed or s.missing else STATUS_CLEAN
