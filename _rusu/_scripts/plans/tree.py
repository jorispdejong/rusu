import json
import os
from pathlib import Path

from plans.errors import CoverageError
from plans.git import git_tracked_files
from plans.paths import covered_by, is_within, posix_relative

PLAN_TREE_DIR = "_rusu/plans"
COVERAGE_FILENAME = "coverage.json"
BOUNDARY_FILENAME = "boundary.json"
DRIFT_FILENAME = "DRIFT.md"


def plan_tree(repo_root: Path) -> Path:
    return repo_root / PLAN_TREE_DIR


def require_inside_plan_tree(path: Path, repo_root: Path, raw: str) -> None:
    if not is_within(path, plan_tree(repo_root)):
        raise CoverageError(f"{raw} is not inside the plan tree ({PLAN_TREE_DIR}/)")


def reject_plan_tree(rel: str, raw: str) -> None:
    if covered_by(rel, [PLAN_TREE_DIR]):
        raise CoverageError(f"refusing to cover a path inside the plan tree ({PLAN_TREE_DIR}/): {raw}; coverage points at code, not at plans")


def read_json(path: Path, what: str) -> dict:
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise CoverageError(f"{path} is not valid JSON ({exc})")
    if not isinstance(data, dict):
        raise CoverageError(f"{path} is not a JSON object ({what})")
    return data


def write_json(path: Path, data: dict) -> None:
    write_text_atomically(path, json.dumps(data, indent=2, ensure_ascii=False) + "\n")


def write_text_atomically(path: Path, text: str) -> None:
    staging = path.with_name(path.name + ".tmp")
    staging.write_text(text, encoding="utf-8", newline="\n")
    os.replace(staging, path)


def read_boundary(repo_root: Path) -> dict:
    boundary = read_json(plan_tree(repo_root) / BOUNDARY_FILENAME, what="boundary")
    boundary.setdefault("include", [])
    boundary.setdefault("exclude", [])
    return boundary


def write_boundary(repo_root: Path, include: set[str], exclude: set[str]) -> None:
    write_json(plan_tree(repo_root) / BOUNDARY_FILENAME, {"include": sorted(include), "exclude": sorted(exclude)})


def ensure_boundary(repo_root: Path) -> None:
    if not (plan_tree(repo_root) / BOUNDARY_FILENAME).exists():
        write_boundary(repo_root, set(), set())


def in_scope_files(boundary: dict, repo_root: Path) -> set[str]:
    if not boundary["include"]:
        return set()
    return {tracked for tracked in git_tracked_files(repo_root, boundary["include"]) if not covered_by(tracked, boundary["exclude"])}


def print_commit_hint(written: Path, repo_root: Path, message: str = "Stamp coverage") -> None:
    rel = posix_relative(written, repo_root)
    print(f"next, from {repo_root}:\n  git add {rel}\n  git commit -m '{message}' -- {rel}")
