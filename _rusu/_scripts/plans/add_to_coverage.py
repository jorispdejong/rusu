import argparse
import sys
from pathlib import Path

from plans.errors import CoverageError, fail
from plans.git import SHORT_SHA_LENGTH, git_dirty_files, git_head, git_repo_root, git_tracked_files, git_untracked_files
from plans.paths import covered_by, posix_relative, resolve_path_arg
from plans.plan_md import resolve_plan_md
from plans.tree import COVERAGE_FILENAME, ensure_boundary, print_commit_hint, read_boundary, read_json, reject_rusu_folder, write_json


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    parser = argparse.ArgumentParser(
        prog="add_to_coverage",
        description="Cover these paths under <plan.md>, stamped at HEAD. Re-run on reviewed files to reconcile them. An upsert: named files are merged in, others left alone.",
    )
    parser.add_argument("md", help="the plan .md file")
    parser.add_argument("paths", nargs="+", help="files and/or folders to cover (folders expand to tracked files)")
    args = parser.parse_args(argv)

    try:
        return run(args.md, args.paths)
    except CoverageError as exc:
        return fail(str(exc))


def run(md_arg: str, path_args: list[str]) -> int:
    repo_root = git_repo_root()
    md_path = resolve_plan_md(md_arg, repo_root)
    ensure_boundary(repo_root)
    boundary = read_boundary(repo_root)

    coverage_path = md_path.parent / COVERAGE_FILENAME
    manifest = read_json(coverage_path, what="coverage")
    _reject_orphaned_keys(manifest, coverage_path, repo_root)

    rels = _resolve_inputs(path_args, repo_root)
    files, untracked, barren = _expand_to_files(rels, repo_root)

    if untracked:
        raise CoverageError("these files are not git-tracked; commit them first, then cover them:\n  " + "\n  ".join(untracked))

    if barren:
        raise CoverageError(
            "these paths hold no file git knows about, so naming them stamps nothing; nothing was covered "
            "(the add is all-or-nothing). Name paths whose files are tracked, then retry:\n  " + "\n  ".join(barren)
        )

    out_of_boundary = sorted(f for f in files if not covered_by(f, boundary["include"]) or covered_by(f, boundary["exclude"]))
    if out_of_boundary:
        widen = " ".join(f"--include {path}" for path in out_of_boundary if not covered_by(path, boundary["include"]))
        raise CoverageError(
            "these files fall outside the boundary; nothing was covered (the add is all-or-nothing). Widen the boundary, then retry:\n  " + "\n  ".join(out_of_boundary) + f"\n\n  set_boundary {widen}"
        )

    dirty = git_dirty_files(repo_root, files)
    if dirty:
        raise CoverageError(
            "these files have uncommitted changes; the stamp records HEAD, which predates them, "
            "so stamping now would read as instant drift once they are committed. Commit first, then stamp:\n  " + "\n  ".join(dirty)
        )

    head = git_head(repo_root)
    md_map = manifest.get(md_path.name, {})
    if not isinstance(md_map, dict):
        raise CoverageError(f"{coverage_path}: key {md_path.name} is not a file->sha object")
    for rel in files:
        md_map[rel] = head
    manifest[md_path.name] = {key: md_map[key] for key in sorted(md_map)}
    write_json(coverage_path, {key: manifest[key] for key in sorted(manifest)})

    print(f"covered {len(files)} file(s) under {md_path.name} -> {posix_relative(coverage_path, repo_root)} @ {head[:SHORT_SHA_LENGTH]}")
    print_commit_hint(coverage_path, repo_root)
    return 0


def _resolve_inputs(paths: list[str], repo_root: Path) -> list[str]:
    rels: list[str] = []
    for raw in paths:
        path = resolve_path_arg(raw, repo_root)
        if not path.exists():
            raise CoverageError(f"path resolves to nothing on disk: {raw}")
        rel = posix_relative(path, repo_root)
        reject_rusu_folder(rel, raw)
        rels.append(rel)
    return rels


def _expand_to_files(rels: list[str], repo_root: Path) -> tuple[list[str], list[str], list[str]]:
    tracked = set(git_tracked_files(repo_root, rels))
    untracked = set(git_untracked_files(repo_root, rels))
    for rel in rels:
        if (repo_root / rel).is_file() and rel not in tracked and rel not in untracked:
            untracked.add(rel)
    files = sorted(tracked | untracked)
    barren = sorted(rel for rel in rels if not any(covered_by(f, [rel]) for f in files))
    return files, sorted(untracked), barren


def _reject_orphaned_keys(manifest: dict, coverage_path: Path, repo_root: Path) -> None:
    orphans = [posix_relative(coverage_path.parent / name, repo_root) for name in sorted(manifest) if not (coverage_path.parent / name).exists()]
    if not orphans:
        return
    drops = "\n  ".join(f"remove_from_coverage {rel}" for rel in orphans)
    raise CoverageError(
        f"{posix_relative(coverage_path, repo_root)} holds a coverage key for a plan .md that no longer exists; nothing was covered. "
        "Drop the orphaned key first, then retry:\n  " + "\n  ".join(orphans) + f"\n\n  {drops}"
    )


if __name__ == "__main__":
    raise SystemExit(main())
