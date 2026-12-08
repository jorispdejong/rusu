import argparse
import subprocess
import sys
from pathlib import Path

from hooks.project_rules import PROJECT_RULES_FILE, StagedRule, read_staged_rules
from plans.errors import CoverageError, fail
from plans.git import chunked, git_repo_root


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    parser = argparse.ArgumentParser(
        prog="format_staged",
        description=f"Run the project's staged-file rules from {PROJECT_RULES_FILE} over the listed paths. Each rule's command receives the paths it selects; a failing command fails the run.",
    )
    parser.add_argument("paths_file", help="a file listing repo-relative paths, one per line")
    args = parser.parse_args(argv)

    try:
        return run(Path(args.paths_file))
    except CoverageError as exc:
        return fail(str(exc))


def run(paths_file: Path) -> int:
    repo_root = git_repo_root()
    paths = [line for line in paths_file.read_text(encoding="utf-8").splitlines() if line]
    for rule in read_staged_rules(repo_root):
        if not _apply_rule(rule, paths, repo_root):
            return fail(f"staged-file rule failed: {rule.name}")
    return 0


def _apply_rule(rule: StagedRule, paths: list[str], repo_root: Path) -> bool:
    for chunk in chunked(rule.select(paths)):
        try:
            result = subprocess.run([*rule.run, *chunk], cwd=repo_root)
        except FileNotFoundError:
            raise CoverageError(f"staged-file rule {rule.name}: command not found: {rule.run[0]}")
        if result.returncode != 0:
            return False
    return True


if __name__ == "__main__":
    raise SystemExit(main())
