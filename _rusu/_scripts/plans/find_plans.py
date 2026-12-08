import argparse
import sys
from dataclasses import dataclass, field
from pathlib import Path

from plans.errors import CoverageError, fail
from plans.git import git_repo_root
from plans.paths import posix_relative, resolve_path_arg
from plans.tree import COVERAGE_FILENAME, PLAN_TREE_DIR, plan_tree, read_json, require_inside_plan_tree

_DEFAULT_LIMIT = 10
_FILES_SHOWN_PER_PLAN = 8


@dataclass
class _PlanMatch:
    plan_rel: str
    files: list[str] = field(default_factory=list)
    terms: set[str] = field(default_factory=set)


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    parser = argparse.ArgumentParser(
        prog="find_plans",
        description=(
            "Search every coverage.json for plans whose covered files match the query terms, ranked by match strength. "
            "Read-only: it never touches coverage. Use it at intake to find which existing plans already describe the code an incoming request touches."
        ),
    )
    parser.add_argument("terms", nargs="+", help="one or more search terms; a file path matches if it contains any term (case-insensitive)")
    parser.add_argument("--under", metavar="FOLDER", help=f"limit the search to one folder of the plan tree (default: all of {PLAN_TREE_DIR}/)")
    parser.add_argument("--limit", type=int, default=_DEFAULT_LIMIT, help=f"max plans to report (default: {_DEFAULT_LIMIT})")
    args = parser.parse_args(argv)

    try:
        return run(args.terms, args.under, args.limit)
    except CoverageError as exc:
        return fail(str(exc))


def run(raw_terms: list[str], under: str | None, limit: int) -> int:
    repo_root = git_repo_root()
    terms = [term.lower() for term in raw_terms]
    matches = _search(_resolve_search_dir(under, repo_root), repo_root, terms)
    matches.sort(key=lambda match: (-len(match.terms), -len(match.files), match.plan_rel))
    _print_matches(matches[:limit], terms, len(matches))
    return 0


def _resolve_search_dir(under: str | None, repo_root: Path) -> Path:
    if under is None:
        return plan_tree(repo_root)
    folder = resolve_path_arg(under, repo_root)
    if not folder.is_dir():
        raise CoverageError(f"folder not found: {under}")
    require_inside_plan_tree(folder, repo_root, under)
    return folder


def _search(search_dir: Path, repo_root: Path, terms: list[str]) -> list[_PlanMatch]:
    matches: list[_PlanMatch] = []
    for coverage_path in sorted(search_dir.rglob(COVERAGE_FILENAME)):
        coverage = read_json(coverage_path, what="coverage")
        for md_name, files in coverage.items():
            if not isinstance(files, dict):
                continue
            match = _match_plan(posix_relative(coverage_path.parent / md_name, repo_root), list(files), terms)
            if match is not None:
                matches.append(match)
    return matches


def _match_plan(plan_rel: str, files: list[str], terms: list[str]) -> _PlanMatch | None:
    match = _PlanMatch(plan_rel)
    scored: list[tuple[int, str]] = []
    for covered_file in files:
        lowered = covered_file.lower()
        hit_terms = [term for term in terms if term in lowered]
        if hit_terms:
            match.terms.update(hit_terms)
            scored.append((len(hit_terms), covered_file))
    if not scored:
        return None
    scored.sort(key=lambda entry: (-entry[0], entry[1]))
    match.files = [covered_file for _count, covered_file in scored]
    return match


def _print_matches(matches: list[_PlanMatch], terms: list[str], total: int) -> None:
    if not matches:
        print(f"no plans cover files matching: {' '.join(terms)}")
        return
    header = f"{total} plan(s) match {' '.join(terms)}"
    if len(matches) < total:
        header += f" (showing top {len(matches)})"
    print(header)
    print()
    for match in matches:
        missing = [term for term in terms if term not in match.terms]
        tag = f"{len(match.terms)}/{len(terms)} terms" + (f", missing {' '.join(missing)}" if missing else "")
        print(f"{match.plan_rel}  ({tag}, {len(match.files)} file(s))")
        for covered_file in match.files[:_FILES_SHOWN_PER_PLAN]:
            print(f"  {covered_file}")
        if len(match.files) > _FILES_SHOWN_PER_PLAN:
            print(f"  ... {len(match.files) - _FILES_SHOWN_PER_PLAN} more")
        print()


if __name__ == "__main__":
    raise SystemExit(main())
