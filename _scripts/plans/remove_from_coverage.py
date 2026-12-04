import argparse
import sys

from plans.errors import CoverageError, fail
from plans.git import git_repo_root
from plans.paths import covered_by, posix_relative, resolve_path_arg
from plans.plan_md import validate_plan_md_arg
from plans.tree import COVERAGE_FILENAME, print_commit_hint, read_json, write_json


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    parser = argparse.ArgumentParser(
        prog="remove_from_coverage",
        description="Drop these paths from <plan.md>'s coverage. The only way a file leaves a .md, so no call silently drops coverage. With no paths and a deleted .md, drops the whole orphaned key.",
    )
    parser.add_argument("md", help="the plan .md file")
    parser.add_argument("paths", nargs="*", help="files and/or folders to drop (a folder drops every covered file under it); omit to drop a deleted .md's whole orphaned key")
    args = parser.parse_args(argv)

    try:
        return run(args.md, args.paths)
    except CoverageError as exc:
        return fail(str(exc))


def run(md_arg: str, path_args: list[str]) -> int:
    repo_root = git_repo_root()
    md_path = validate_plan_md_arg(md_arg, repo_root)

    coverage_path = md_path.parent / COVERAGE_FILENAME
    coverage_rel = posix_relative(coverage_path, repo_root)
    manifest = read_json(coverage_path, what="coverage")
    md_map = manifest.get(md_path.name)
    if not isinstance(md_map, dict) or not md_map:
        raise CoverageError(f"{md_path.name} covers nothing in {coverage_rel}; nothing to remove (wrong .md, or these paths were never added)")

    if not md_path.exists():
        if path_args:
            raise CoverageError(f"{md_path.name} no longer exists on disk; its coverage key can only be dropped whole - re-run with no path arguments to drop it")
        del manifest[md_path.name]
        write_json(coverage_path, {key: manifest[key] for key in sorted(manifest)})
        print(f"dropped the orphaned coverage key for the deleted {md_path.name} -> {coverage_rel}")
        print_commit_hint(coverage_path, repo_root)
        return 0

    if not path_args:
        raise CoverageError(f"name the files or folders to drop from {md_path.name} (it still exists, so coverage is dropped per-path, not wholesale)")

    targets = [posix_relative(resolve_path_arg(raw, repo_root), repo_root) for raw in path_args]
    to_drop = sorted(f for f in md_map if covered_by(f, targets))
    if not to_drop:
        raise CoverageError("none of the given paths cover anything under " + md_path.name + ":\n  " + "\n  ".join(sorted(targets)) + "\n(wrong .md, or a path that was never added)")

    for f in to_drop:
        del md_map[f]
    if md_map:
        manifest[md_path.name] = {key: md_map[key] for key in sorted(md_map)}
    else:
        del manifest[md_path.name]
    write_json(coverage_path, {key: manifest[key] for key in sorted(manifest)})

    print(f"dropped {len(to_drop)} file(s) from {md_path.name} -> {coverage_rel}")
    print_commit_hint(coverage_path, repo_root)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
