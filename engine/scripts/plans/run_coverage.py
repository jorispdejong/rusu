import argparse
import sys
from pathlib import Path

from plans.detector import Report, build_report
from plans.drift_file import render
from plans.errors import CoverageError, fail
from plans.git import git_repo_root
from plans.paths import posix_relative, resolve_path_arg
from plans.tree import DRIFT_FILENAME, PLAN_TREE_DIR, plan_tree, require_inside_plan_tree, write_text_atomically


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    parser = argparse.ArgumentParser(
        prog="run_coverage",
        description=(
            f"Run the drift detector over the plan tree and refresh {PLAN_TREE_DIR}/{DRIFT_FILENAME}: written when there is drift, deleted when clean. "
            "Always prints a one-line result; exits non-zero if drift is found."
        ),
    )
    parser.add_argument("folder", nargs="?", help="a folder inside the plan tree; the printed result and the exit code are narrowed to the plans under it")
    parser.add_argument("--verbose", action="store_true", help="also print the full findings to stdout")
    args = parser.parse_args(argv)

    try:
        return run(args.folder, args.verbose)
    except CoverageError as exc:
        return fail(str(exc))


def run(folder_arg: str | None, verbose: bool) -> int:
    repo_root = git_repo_root()
    scope = _resolve_scope(folder_arg, repo_root)

    report = build_report(repo_root)
    drift_path = plan_tree(repo_root) / DRIFT_FILENAME
    if report.has_drift:
        write_text_atomically(drift_path, render(report))
    elif drift_path.exists():
        drift_path.unlink()

    scoped = _narrow_report(report, posix_relative(scope, repo_root))
    _print_result(scoped, posix_relative(drift_path, repo_root))
    if verbose and scoped.has_drift:
        print(render(scoped))
    return 1 if scoped.has_drift else 0


def _resolve_scope(folder_arg: str | None, repo_root: Path) -> Path:
    if folder_arg is None:
        return plan_tree(repo_root)
    scope = resolve_path_arg(folder_arg, repo_root)
    if not scope.is_dir():
        raise CoverageError(f"not a folder: {folder_arg}")
    require_inside_plan_tree(scope, repo_root, folder_arg)
    return scope


def _narrow_report(report: Report, scope_rel: str) -> Report:
    if scope_rel == report.scope_rel:
        return report
    prefix = scope_rel[len(report.scope_rel) + 1 :] + "/"
    return Report(scope_rel, {md_id: findings for md_id, findings in report.by_md.items() if md_id.startswith(prefix)})


def _print_result(report: Report, drift_rel: str) -> None:
    if not report.has_drift:
        print(f"{report.scope_rel}/: no drift - every covered file is reconciled.")
        return
    plans = len(report.by_md)
    noun = "plan" if plans == 1 else "plans"
    uncovered = f", {len(report.uncovered)} uncovered file(s)" if report.uncovered else ""
    print(f"{report.scope_rel}/: drift in {plans} {noun}{uncovered} - see {drift_rel}")


if __name__ == "__main__":
    raise SystemExit(main())
