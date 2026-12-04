import argparse
import sys
from collections import defaultdict
from pathlib import Path

from plans.cleanup import ROOT_AREA, Slice, area_of, collect_slices, is_whole_tree, orphan_keys, read_ledger, work_order
from plans.errors import CoverageError, fail
from plans.git import git_repo_root
from plans.paths import posix_relative, resolve_path_arg
from plans.tree import PLAN_TREE_DIR, plan_tree, require_inside_plan_tree

STATUSES = ("never", "stale", "clean", "deferred")
CHANGED_SHOWN = 6


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    parser = argparse.ArgumentParser(
        prog="cleanup_status",
        description=(
            "Report the cleanup state of every plan folder in the plan tree: never cleaned, stale (changed since its ledger entry), clean, or deferred. "
            "Read-only. Use --pick to get the next area to clean and its work list, children before parents."
        ),
    )
    parser.add_argument("--under", metavar="FOLDER", help=f"limit the scan to one folder of the plan tree (default: all of {PLAN_TREE_DIR}/)")
    parser.add_argument("--pick", action="store_true", help="print the chosen area and its ordered work list; with --under, that folder is the area")
    parser.add_argument("--verbose", action="store_true", help="list every plan folder, not just the rollup per area")
    args = parser.parse_args(argv)

    try:
        return run(args)
    except CoverageError as exc:
        return fail(str(exc))


def run(args) -> int:
    repo_root = git_repo_root()
    root = resolve_scan_root(args.under, repo_root)
    root_rel = posix_relative(root, repo_root)
    slices = collect_slices(root, repo_root)

    by_area: dict[str, list[Slice]] = defaultdict(list)
    for s in slices:
        by_area[area_of(s.folder_rel, root_rel)].append(s)

    if args.pick and is_whole_tree(root, repo_root):
        print_pick(by_area, root_rel)
    elif args.pick:
        print_directed_pick(slices, root_rel)
    else:
        print_report(by_area, slices, root_rel, args.verbose)
    print_orphans(repo_root)
    return 0


def resolve_scan_root(under: str | None, repo_root: Path) -> Path:
    if under is None:
        tree = plan_tree(repo_root)
        if not tree.is_dir():
            raise CoverageError(f"no plan tree at {PLAN_TREE_DIR}/")
        return tree
    root = resolve_path_arg(under, repo_root)
    if not root.is_dir():
        raise CoverageError(f"not a folder: {under}")
    require_inside_plan_tree(root, repo_root, under)
    return root


def print_report(by_area: dict[str, list[Slice]], slices: list[Slice], root_rel: str, verbose: bool) -> None:
    print(f"{root_rel}: {len(slices)} slice(s) - {counts_line(slices)}")
    print()
    for area in sorted(by_area, key=lambda a: (-dirty_count(by_area[a]), a)):
        group = by_area[area]
        print(f"{area}  ({len(group)} slice(s): {counts_line(group)})")
        if verbose:
            for s in work_order(group):
                print(f"  {slice_line(s)}")
            print()


def print_pick(by_area: dict[str, list[Slice]], root_rel: str) -> None:
    ranked = sorted((a for a in by_area if a != ROOT_AREA), key=lambda a: (-dirty_count(by_area[a]), a))
    root_dirty = [s for s in by_area.get(ROOT_AREA, []) if s.dirty]
    if not ranked or dirty_count(by_area[ranked[0]]) == 0:
        if root_dirty:
            print(f"area: {ROOT_AREA}  (1 dirty slice(s); work the list top to bottom)")
            print()
            print_work_list(root_dirty)
        else:
            print(f"nothing to clean under {root_rel}: every slice is clean or deferred")
        return
    area = ranked[0]
    dirty = [s for s in work_order(by_area[area]) if s.dirty]
    print(f"area: {area}  ({len(dirty)} dirty slice(s); work the list top to bottom)")
    print()
    print_work_list(dirty)


def print_directed_pick(slices: list[Slice], root_rel: str) -> None:
    dirty = [s for s in work_order(slices) if s.dirty]
    if not dirty:
        print(f"nothing to clean under {root_rel}: every slice is clean or deferred")
        return
    print(f"area: {root_rel} (directed)  ({len(dirty)} dirty slice(s); work the list top to bottom)")
    print()
    print_work_list(dirty)


def print_work_list(dirty: list[Slice]) -> None:
    for s in dirty:
        print(slice_line(s))
        for f in s.changed[:CHANGED_SHOWN]:
            print(f"    changed {f}")
        if len(s.changed) > CHANGED_SHOWN:
            print(f"    ... {len(s.changed) - CHANGED_SHOWN} more changed")
        for f in s.missing:
            print(f"    missing {f} (covered but gone at HEAD)")


def print_orphans(repo_root: Path) -> None:
    orphans = orphan_keys(repo_root, read_ledger(repo_root))
    if orphans:
        print()
        print(f"{len(orphans)} ledger entr(ies) name folders that no longer exist ({', '.join(orphans)}); the next mark prunes them")


def slice_line(s: Slice) -> str:
    kind = "docs-only" if s.doc_only else f"{s.plan_md_count} plan(s), {len(s.covered)} covered file(s)"
    line = f"[{status_tag(s)}] {s.folder_rel}  - {kind}"
    note = (s.mark or {}).get("note", "")
    if note and s.deferred_via in (None, s.key):
        line += f"\n    note: {note}"
    return line


def status_tag(s: Slice) -> str:
    if s.status == "stale" and s.unresolvable:
        return "stale (mark unresolvable - its commit is gone from this history)"
    if s.status == "stale":
        missing = f", {len(s.missing)} missing" if s.missing else ""
        return f"stale ({len(s.changed)} changed{missing})"
    if s.status == "clean" and s.mark:
        return f"clean (marked {s.mark.get('date', '?')}, {s.mark.get('verdict', '?')})"
    if s.status == "deferred" and s.deferred_via != s.key:
        return f"deferred (via {s.deferred_via})"
    if s.status == "deferred":
        return f"deferred (since {(s.mark or {}).get('date', '?')})"
    return s.status


def counts_line(slices: list[Slice]) -> str:
    counts = {status: 0 for status in STATUSES}
    for s in slices:
        counts[s.status] += 1
    return f"{counts['never']} never, {counts['stale']} stale, {counts['clean']} clean, {counts['deferred']} deferred"


def dirty_count(slices: list[Slice]) -> int:
    return sum(1 for s in slices if s.dirty)


if __name__ == "__main__":
    raise SystemExit(main())
