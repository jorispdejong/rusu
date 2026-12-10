import argparse
import sys
from pathlib import Path

from plans.errors import CoverageError, fail
from plans.git import git_repo_root
from plans.paths import covered_by, is_within, posix_relative, resolve_path_arg
from plans.tree import BOUNDARY_FILENAME, PLAN_TREE_DIR, plan_tree, read_boundary, reject_rusu_folder, write_boundary


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    parser = argparse.ArgumentParser(
        prog="set_boundary",
        description=(
            f"Set the boundary of covered code (the only writer of {PLAN_TREE_DIR}/{BOUNDARY_FILENAME}). Add or drop include/exclude paths. "
            "Run it when add_to_coverage refuses a file outside the boundary and prints the command, or when setting a project up."
        ),
    )
    parser.add_argument("--include", action="append", default=[], metavar="PATH", help="add a file/dir to the boundary (repeatable)")
    parser.add_argument("--exclude", action="append", default=[], metavar="PATH", help="carve a subtree back out (repeatable)")
    parser.add_argument("--remove-include", action="append", default=[], metavar="PATH", help="drop an include by its stored path (repeatable)")
    parser.add_argument("--remove-exclude", action="append", default=[], metavar="PATH", help="drop an exclude by its stored path (repeatable)")
    args = parser.parse_args(argv)

    try:
        return run(args.include, args.exclude, args.remove_include, args.remove_exclude)
    except CoverageError as exc:
        return fail(str(exc))


def run(add_include: list[str], add_exclude: list[str], remove_include: list[str], remove_exclude: list[str]) -> int:
    repo_root = git_repo_root()
    if not plan_tree(repo_root).is_dir():
        raise CoverageError(f"no plan tree at {PLAN_TREE_DIR}/")
    if not any([add_include, add_exclude, remove_include, remove_exclude]):
        raise CoverageError("nothing to do; pass --include/--exclude or a remove flag")

    boundary = read_boundary(repo_root)
    include = set(boundary["include"]) | {_normalize(path, repo_root) for path in add_include}
    exclude = set(boundary["exclude"]) | {_normalize(path, repo_root) for path in add_exclude}

    include = _remove_entries(include, remove_include, repo_root, "include")
    exclude = _remove_entries(exclude, remove_exclude, repo_root, "exclude")

    stray = [entry for entry in sorted(exclude) if not covered_by(entry, sorted(include))]
    if stray:
        raise CoverageError("these excludes fall under no include (they carve nothing):\n  " + "\n  ".join(stray))

    write_boundary(repo_root, include, exclude)
    print(f"boundary: {len(include)} include, {len(exclude)} exclude -> {PLAN_TREE_DIR}/{BOUNDARY_FILENAME}")
    return 0


def _normalize(raw: str, repo_root: Path) -> str:
    path = resolve_path_arg(raw, repo_root)
    if not path.exists():
        raise CoverageError(f"path not found: {raw}")
    if not is_within(path, repo_root):
        raise CoverageError(f"path is outside the repository: {raw}")
    rel = posix_relative(path, repo_root)
    reject_rusu_folder(rel, raw)
    return rel


def _remove_entries(current: set[str], targets: list[str], repo_root: Path, kind: str) -> set[str]:
    result = set(current)
    for raw in targets:
        candidates = {Path(raw).as_posix().strip("/")}
        resolved = Path(raw).resolve()
        if is_within(resolved, repo_root):
            candidates.add(posix_relative(resolved, repo_root))
        matched = candidates & result
        if not matched:
            raise CoverageError(f"{kind} entry not currently stored (nothing removed): {raw}")
        result -= matched
    return result


if __name__ == "__main__":
    raise SystemExit(main())
