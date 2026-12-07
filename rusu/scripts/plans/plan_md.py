from pathlib import Path

from plans.errors import CoverageError
from plans.paths import is_within, resolve_path_arg
from plans.tree import require_inside_plan_tree

README_FILENAME = "README.md"


def resolve_plan_md(md_arg: str, repo_root: Path) -> Path:
    md_path = validate_plan_md_arg(md_arg, repo_root)
    if not md_path.exists():
        raise CoverageError(f"plan .md not found: {md_arg}")
    return md_path


def validate_plan_md_arg(md_arg: str, repo_root: Path) -> Path:
    md_path = resolve_path_arg(md_arg, repo_root)
    if not is_within(md_path, repo_root):
        raise CoverageError(f"plan .md is outside the repository: {md_arg}")
    if md_path.suffix != ".md":
        raise CoverageError(f"not a .md file: {md_arg}")
    if md_path.name == README_FILENAME:
        raise CoverageError(f"a README.md covers no code (it is pure coordination): {md_arg}; name a plan .md instead")
    require_inside_plan_tree(md_path, repo_root, md_arg)
    return md_path
