import re
import tomllib
from dataclasses import dataclass
from pathlib import Path

from plans.errors import CoverageError
from plans.paths import covered_by

PROJECT_RULES_FILE = "rusu/scripts/project.toml"
STAGED_TABLE = "staged"


@dataclass
class StagedRule:
    name: str
    files: re.Pattern[str]
    under: str | None
    run: list[str]

    def select(self, paths: list[str]) -> list[str]:
        return [path for path in paths if self.files.search(path) and (self.under is None or covered_by(path, [self.under]))]


def read_staged_rules(repo_root: Path) -> list[StagedRule]:
    rules_path = repo_root / PROJECT_RULES_FILE
    if not rules_path.exists():
        return []
    try:
        data = tomllib.loads(rules_path.read_text(encoding="utf-8"))
    except tomllib.TOMLDecodeError as exc:
        raise CoverageError(f"{PROJECT_RULES_FILE} is not valid TOML ({exc})")
    return [_parse_rule(entry, position) for position, entry in enumerate(data.get(STAGED_TABLE, []), start=1)]


def _parse_rule(entry: dict, position: int) -> StagedRule:
    where = f"{PROJECT_RULES_FILE}: [[{STAGED_TABLE}]] entry {position}"
    name = entry.get("name")
    files = entry.get("files")
    run = entry.get("run")
    under = entry.get("under")
    if not isinstance(name, str) or not name:
        raise CoverageError(f"{where} needs a name")
    if not isinstance(files, str):
        raise CoverageError(f"{where} ({name}) needs files, a regular expression over repo-relative paths")
    if not isinstance(run, list) or not run or not all(isinstance(part, str) for part in run):
        raise CoverageError(f"{where} ({name}) needs run, a non-empty list of command parts")
    if under is not None and not isinstance(under, str):
        raise CoverageError(f"{where} ({name}) has an under that is not a path")
    try:
        pattern = re.compile(files)
    except re.error as exc:
        raise CoverageError(f"{where} ({name}) has an invalid files expression ({exc})")
    return StagedRule(name, pattern, under.strip("/") if under else None, run)
