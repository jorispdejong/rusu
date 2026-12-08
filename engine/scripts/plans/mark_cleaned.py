import argparse
import sys
from pathlib import Path

from plans.cleanup import (
    CLEANED_VERDICT,
    CLEANUP_FILENAME,
    DEFERRED_VERDICT,
    NO_CLEANUP_VERDICT,
    build_slice,
    deferral_for,
    ledger_path,
    read_ledger,
    require_plan_folder,
    slice_key,
    stale_stamps,
    write_ledger,
)
from plans.doc_lint import broken_links
from plans.errors import CoverageError, fail
from plans.git import SHORT_SHA_LENGTH, git_dirty_files, git_head, git_live_paths, git_repo_root, git_tracked_files, git_untracked_files, run_git
from plans.paths import resolve_path_arg
from plans.tree import DRIFT_FILENAME, print_commit_hint

_EXEMPT_UNTRACKED = {DRIFT_FILENAME, CLEANUP_FILENAME}


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    parser = argparse.ArgumentParser(
        prog="mark_cleaned",
        description=(
            "Record a verdict for a plan folder in the cleanup ledger (cleanup.json), stamped at HEAD. "
            "Run it after the cleanup commit and after the coverage stamp is itself committed; then commit the ledger as the slice's final commit. "
            "The ledger describes the current tree only: entries naming vanished folders are pruned on every write."
        ),
    )
    parser.add_argument("folder", help="the plan folder the verdict is about")
    verdict = parser.add_mutually_exclusive_group()
    verdict.add_argument("--no-cleanup", action="store_true", help="the slice was inspected and needs no cleanup")
    verdict.add_argument("--defer", dest="defer_it", action="store_true", help="defer this folder and its whole subtree: skipped regardless of changes until undeferred (requires --note)")
    verdict.add_argument("--undefer", action="store_true", help="remove this folder's deferral")
    verdict.add_argument("--reopen", action="store_true", help="withdraw a premature cleaned/no-cleanup verdict so the slice reads never-cleaned again")
    parser.add_argument("--note", default="", help="what cleaning this slice surfaced that the plans and code do not say; most marks carry none (required with --defer)")
    args = parser.parse_args(argv)

    try:
        return run(args)
    except CoverageError as exc:
        return fail(str(exc))


def run(args: argparse.Namespace) -> int:
    note = args.note.strip()
    if args.defer_it and not note:
        raise CoverageError("--defer requires --note: the deferral's reason is the part that must stay visible")

    repo_root = git_repo_root()
    folder = resolve_path_arg(args.folder, repo_root)
    folder_rel = require_plan_folder(folder, repo_root, args.folder)
    key = slice_key(folder, repo_root)
    ledger = read_ledger(repo_root)

    if args.reopen:
        return _reopen(ledger, key, folder_rel, repo_root)
    if args.undefer:
        return _undefer(ledger, key, folder_rel, repo_root)
    if args.defer_it:
        ledger[key] = {"verdict": DEFERRED_VERDICT, "date": _head_date(repo_root), "note": note}
        return _close(ledger, repo_root, f"deferred {folder_rel} (whole subtree, until undeferred)")

    covering = deferral_for(key, ledger)
    if covering is not None:
        raise CoverageError(f"{folder_rel} is deferred (via ledger entry {covering!r}); undefer it before recording a cleanup verdict")

    watched = _check_settled(folder, folder_rel, repo_root, ledger)
    head = git_head(repo_root)
    entry = {"verdict": NO_CLEANUP_VERDICT if args.no_cleanup else CLEANED_VERDICT, "at": head, "date": _head_date(repo_root)}
    if note:
        entry["note"] = note
    entry["files"] = watched
    ledger[key] = entry
    return _close(ledger, repo_root, f"marked {folder_rel} {entry['verdict']} @ {head[:SHORT_SHA_LENGTH]}")


def _reopen(ledger: dict, key: str, folder_rel: str, repo_root: Path) -> int:
    entry = ledger.get(key)
    if entry is None:
        raise CoverageError(f"{folder_rel} has no ledger entry to reopen")
    if entry.get("verdict") == DEFERRED_VERDICT:
        raise CoverageError(f"{folder_rel} is deferred; a deferral is lifted with --undefer, not reopened")
    del ledger[key]
    return _close(ledger, repo_root, f"reopened {folder_rel} - it reads never-cleaned again and its old note is discarded")


def _undefer(ledger: dict, key: str, folder_rel: str, repo_root: Path) -> int:
    entry = ledger.get(key)
    if entry is None or entry.get("verdict") != DEFERRED_VERDICT:
        raise CoverageError(f"{folder_rel} carries no deferral of its own (a deferral is undone at the folder it was set on)")
    del ledger[key]
    return _close(ledger, repo_root, f"undeferred {folder_rel}")


def _check_settled(folder: Path, folder_rel: str, repo_root: Path, ledger: dict) -> list[str]:
    tracked = set(git_tracked_files(repo_root, [folder_rel]))
    s = build_slice(folder, repo_root, tracked, ledger)
    watched = s.watched_files()

    untracked = git_untracked_files(repo_root, [folder_rel])
    blocking = sorted(f for f in untracked if f.rsplit("/", 1)[-1] not in _EXEMPT_UNTRACKED and "/" not in f[len(folder_rel) + 1 :])
    if blocking:
        raise CoverageError("these slice files are untracked; the verdict stamps HEAD, so commit them first:\n  " + "\n  ".join(blocking))

    dirty = git_dirty_files(repo_root, watched)
    if dirty:
        raise CoverageError("these slice files have uncommitted changes; commit first, then mark:\n  " + "\n  ".join(dirty))

    live = git_live_paths(repo_root)
    missing = [f for f in s.covered if f not in live]
    if missing:
        raise CoverageError("coverage names files that are gone at HEAD; reconcile the coverage first (remove_from_coverage):\n  " + "\n  ".join(missing))

    unstamped = stale_stamps(folder, repo_root)
    if unstamped:
        raise CoverageError("these covered files changed after their coverage stamp; stamp them again first (add_to_coverage), then mark:\n  " + "\n  ".join(unstamped))

    dead_links = [line for md in s.own_mds for line in broken_links(md, repo_root)]
    if dead_links:
        raise CoverageError("these plan docs link paths that do not exist; fix the links (doc_lint shows the full sweep), then mark:\n  " + "\n  ".join(dead_links))
    return watched


def _close(ledger: dict, repo_root: Path, message: str) -> int:
    verdicts = {k: v.get("verdict", "?") for k, v in ledger.items()}
    pruned = write_ledger(repo_root, ledger)
    for key in pruned:
        if verdicts.get(key) == DEFERRED_VERDICT:
            print(f"pruned {key!r} - WARNING: this was a DEFERRAL and its folder is gone; the do-not-clean decision is gone with it. If the concern lives on under a new name, defer it again there.")
        else:
            print(f"pruned {key!r} - its folder no longer exists, so the entry describes nothing")
    print(f"{message} - the ledger is the slice's final commit")
    print_commit_hint(ledger_path(repo_root), repo_root, "Update cleanup ledger")
    return 0


def _head_date(repo_root: Path) -> str:
    return run_git(["show", "-s", "--format=%cs", "HEAD"], cwd=repo_root) or ""


if __name__ == "__main__":
    raise SystemExit(main())
