import argparse
import ast
import io
import re
import sys
import tokenize
from collections.abc import Iterator
from pathlib import Path

from plans.cleanup import build_slice, read_ledger, require_plan_folder
from plans.errors import CoverageError, fail
from plans.git import git_repo_root, git_tracked_files, run_git
from plans.paths import resolve_path_arg
from plans.tree import PLAN_TREE_DIR, read_boundary

_LINK = re.compile(r"\[[^\]]*\]\(([^)\s]+)\)")
_FENCE = re.compile(r"^(```|~~~)")
_SPAN = re.compile(r"`([^`\n]+)`")
_IDENTIFIER = re.compile(r"[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*")
_EXTERNAL = ("http://", "https://", "mailto:", "#")
_PRAGMAS = ("#!", "# -*-", "# noqa", "# type:", "# ruff:", "# pyright:")
_PATH_FORBIDDEN = set("<>*{}$|()'\" ")
_SYSTEM_FOLDERS = (PLAN_TREE_DIR, "_rusu/engine/docs")
_SHORT_NAME = 4
_COMMENT_PREVIEW_LENGTH = 70


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    parser = argparse.ArgumentParser(
        prog="doc_lint",
        description=(
            "The mechanical floor of a cleanup slice: broken relative links in the folder's own docs, "
            "code names the docs assert that match nothing in the code, and comments/docstrings in the covered Python files. "
            "Advisory and read-only; exits 1 while findings remain."
        ),
    )
    parser.add_argument("folder", help="the plan folder to lint")
    args = parser.parse_args(argv)
    try:
        return run(args.folder)
    except CoverageError as exc:
        return fail(str(exc))


def run(folder_arg: str) -> int:
    repo_root = git_repo_root()
    folder = resolve_path_arg(folder_arg, repo_root)
    folder_rel = require_plan_folder(folder, repo_root, folder_arg)

    tracked = set(git_tracked_files(repo_root, [folder_rel]))
    s = build_slice(folder, repo_root, tracked, read_ledger(repo_root))
    all_tracked = git_tracked_files(repo_root, ["."])
    pathspecs = _search_pathspecs(repo_root)

    own_mds = [md for md in s.own_mds if (repo_root / md).exists()]
    covered_py = [py for py in s.covered if py.endswith(".py") and (repo_root / py).exists()]
    links = [line for md in own_mds for line in broken_links(md, repo_root)]
    ghosts = [line for md in own_mds for line in _ghost_names(md, repo_root, all_tracked, pathspecs)]
    code = [line for py in covered_py for line in _comment_lines(py, repo_root)]

    _section("broken links (fix them - mark_cleaned refuses these)", links)
    _section("names with no match in the code (drift to true up)", ghosts)
    _section("comments/docstrings in covered files (strip; content worth keeping moves to the plan)", code)
    if not (links or ghosts or code):
        print(f"{folder_rel}: nothing flagged")
        return 0
    return 1


def broken_links(md_rel: str, repo_root: Path) -> list[str]:
    base = (repo_root / md_rel).parent
    out: list[str] = []
    for n, line in _prose_lines(md_rel, repo_root):
        for target in _LINK.findall(_SPAN.sub("", line)):
            if target.startswith(_EXTERNAL) or "<" in target:
                continue
            path = target.split("#")[0]
            if path and not (base / path).exists():
                out.append(f"{md_rel}:{n}  ({target})")
    return out


def _section(title: str, lines: list[str]) -> None:
    if lines:
        print(f"{title}:")
        for line in lines:
            print(f"  {line}")
        print()


def _prose_lines(md_rel: str, repo_root: Path) -> Iterator[tuple[int, str]]:
    in_fence = False
    for n, line in enumerate((repo_root / md_rel).read_text(encoding="utf-8").splitlines(), start=1):
        if _FENCE.match(line.strip()):
            in_fence = not in_fence
            continue
        if not in_fence:
            yield n, line


def _search_pathspecs(repo_root: Path) -> list[str]:
    boundary = read_boundary(repo_root)
    if not boundary["include"]:
        return [f":(exclude){folder}" for folder in _SYSTEM_FOLDERS]
    return boundary["include"] + [f":(exclude){p}" for p in boundary["exclude"]]


def _ghost_names(md_rel: str, repo_root: Path, all_tracked: list[str], pathspecs: list[str]) -> list[str]:
    out: list[str] = []
    seen: set[str] = set()
    for n, line in _prose_lines(md_rel, repo_root):
        for span in _SPAN.findall(line):
            for name in _candidate_names(span):
                if name in seen:
                    continue
                seen.add(name)
                if not _name_exists(name, repo_root, all_tracked, pathspecs):
                    out.append(f"{md_rel}:{n}  `{name}`")
    return out


def _candidate_names(span: str) -> list[str]:
    if "/" in span:
        if _PATH_FORBIDDEN & set(span) or not any(c.isalnum() for c in span):
            return []
        return [span]
    return [t for t in _IDENTIFIER.findall(span) if _code_like(t)]


def _code_like(token: str) -> bool:
    if len(token) < _SHORT_NAME and "_" not in token and "." not in token:
        return False
    return "_" in token or "." in token or token.isupper() or (any(c.isupper() for c in token[1:]) and any(c.islower() for c in token))


def _name_exists(name: str, repo_root: Path, all_tracked: list[str], pathspecs: list[str]) -> bool:
    stripped = name.rstrip("/")
    if "/" in name:
        return any(f == stripped or f.startswith(stripped + "/") or f.endswith("/" + stripped) or ("/" + stripped + "/") in f for f in all_tracked)
    if _names_a_file(name, all_tracked):
        return any(f == name or f.endswith("/" + name) for f in all_tracked)
    if any(f.rsplit("/", 1)[-1].rsplit(".", 1)[0] == name for f in all_tracked):
        return True
    if _grep_hits(name, repo_root, pathspecs):
        return True
    parts = name.split(".")
    return len(parts) > 1 and all(_grep_hits(p, repo_root, pathspecs) for p in parts)


def _names_a_file(name: str, all_tracked: list[str]) -> bool:
    if "." not in name:
        return False
    suffix = "." + name.rsplit(".", 1)[1]
    return any(f.endswith(suffix) for f in all_tracked)


def _grep_hits(needle: str, repo_root: Path, pathspecs: list[str]) -> bool:
    return run_git(["grep", "-I", "-q", "-F", needle, "--", *pathspecs], cwd=repo_root) is not None


def _comment_lines(py_rel: str, repo_root: Path) -> list[str]:
    source = (repo_root / py_rel).read_text(encoding="utf-8")
    out: list[str] = []
    try:
        tokens = list(tokenize.generate_tokens(io.StringIO(source).readline))
        tree = ast.parse(source)
    except (SyntaxError, tokenize.TokenError):
        return [f"{py_rel}: does not parse; lint it by hand"]
    for tok in tokens:
        if tok.type == tokenize.COMMENT and not tok.string.startswith(_PRAGMAS):
            out.append(f"{py_rel}:{tok.start[0]}  {tok.string[:_COMMENT_PREVIEW_LENGTH]}")
    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)) and ast.get_docstring(node) is not None:
            out.append(f"{py_rel}:{node.body[0].lineno}  docstring")
    return out


if __name__ == "__main__":
    raise SystemExit(main())
