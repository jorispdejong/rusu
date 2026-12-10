from pathlib import Path

from plans.errors import CoverageError

REPO_ROOT_REL = "."


def resolve_path_arg(raw: str, repo_root: Path) -> Path:
    path = Path(raw)
    if path.is_absolute():
        return path.resolve()
    from_cwd = (Path.cwd() / path).resolve()
    from_root = (repo_root / path).resolve()
    cwd_exists = from_cwd.exists()
    root_exists = from_root.exists()
    if cwd_exists and root_exists and from_cwd != from_root:
        raise CoverageError(f"ambiguous path {raw!r}: it exists both relative to the current directory ({from_cwd}) and to the repo root ({from_root}). Pass an absolute path to disambiguate.")
    if cwd_exists:
        return from_cwd
    if root_exists:
        return from_root
    if not is_within(from_root, repo_root) and is_within(from_cwd, repo_root):
        return from_cwd
    return from_root


def posix_relative(path: Path, repo_root: Path) -> str:
    return path.resolve().relative_to(repo_root).as_posix()


def is_within(path: Path, root: Path) -> bool:
    return path == root or root in path.parents


def covered_by(rel: str, prefixes: list[str]) -> bool:
    return any(prefix == REPO_ROOT_REL or rel == prefix or rel.startswith(prefix + "/") for prefix in prefixes)
