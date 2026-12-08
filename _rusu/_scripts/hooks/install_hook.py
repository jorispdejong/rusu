import argparse
import shutil
import stat
import subprocess
import sys
from pathlib import Path

from plans.errors import CoverageError, fail
from plans.git import git_discovery_env, git_repo_root

HOOK_MARKERS = {
    "pre-commit": "recursive-planning-pre-commit-hook",
    "post-commit": "recursive-planning-post-commit-hook",
}
SOURCE_DIR = Path(__file__).resolve().parent


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    argparse.ArgumentParser(
        prog="install_hook",
        description="Copy the pre-commit and post-commit hooks into this clone's hooks folder. It replaces a hook that carries this system's marker and refuses to replace one that does not.",
    ).parse_args(argv)
    try:
        hooks_dir = _git_hooks_dir(git_repo_root())
        hooks_dir.mkdir(parents=True, exist_ok=True)
        for hook_name, marker in HOOK_MARKERS.items():
            _install_one(SOURCE_DIR / hook_name, hooks_dir / hook_name, marker)
    except CoverageError as exc:
        return fail(str(exc))
    return 0


def _git_hooks_dir(repo_root: Path) -> Path:
    result = subprocess.run(["git", "rev-parse", "--git-path", "hooks"], cwd=repo_root, capture_output=True, text=True, env=git_discovery_env())
    if result.returncode != 0:
        raise CoverageError("could not locate the git hooks folder")
    return (repo_root / result.stdout.strip()).resolve()


def _install_one(source: Path, destination: Path, marker: str) -> None:
    if not source.exists():
        raise CoverageError(f"hook source missing: {source}")
    if marker not in source.read_text(encoding="utf-8", errors="ignore"):
        raise CoverageError(f"hook source {source} does not carry its marker {marker!r}.\nA future re-install would refuse to recognize it as ours.")
    if destination.exists() and marker not in destination.read_text(encoding="utf-8", errors="ignore"):
        raise CoverageError(f"a different {destination.name} hook already exists at {destination}.\nInspect it and merge by hand, then re-run.")

    shutil.copyfile(source, destination)
    destination.chmod(destination.stat().st_mode | stat.S_IEXEC | stat.S_IXGRP | stat.S_IXOTH)
    print(f"installed {destination.name} hook -> {destination}")


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
