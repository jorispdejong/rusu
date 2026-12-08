import json
import subprocess
from collections.abc import Callable
from pathlib import Path

from plans.detector import Report

Command = Callable[..., int]
CapturedCommand = Callable[..., tuple[int, str]]
Detect = Callable[[], Report]


class Repo:
    def __init__(self, root: Path) -> None:
        self.root = root
        self.stub_path: str = ""

    def write(self, relpath: str, content: str = "x") -> Path:
        path = self.root / relpath
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")
        return path

    def remove(self, relpath: str) -> None:
        self.git("rm", "-q", "--", relpath)

    def rename(self, src: str, dst: str) -> None:
        (self.root / dst).parent.mkdir(parents=True, exist_ok=True)
        self.git("mv", src, dst)

    def commit(self, message: str = "c") -> str:
        self.git("add", "-A")
        self.git("commit", "-m", message, "--allow-empty")
        return self.head()

    def head(self) -> str:
        return self.git("rev-parse", "HEAD")

    def short(self, ref: str = "HEAD") -> str:
        return self.git("rev-parse", "--short", ref)

    def coverage(self, relfolder: str) -> dict | None:
        return self._read_json(relfolder, "coverage.json")

    def boundary(self) -> dict | None:
        return self._read_json("_rusu/plans", "boundary.json")

    def drift(self) -> str | None:
        path = self.root / "_rusu/plans" / "DRIFT.md"
        return path.read_text(encoding="utf-8") if path.exists() else None

    def git(self, *args: str) -> str:
        result = subprocess.run(["git", *args], cwd=self.root, capture_output=True, text=True, check=True)
        return result.stdout.strip()

    def _read_json(self, relfolder: str, name: str) -> dict | None:
        path = self.root / relfolder / name
        if not path.exists():
            return None
        return json.loads(path.read_text(encoding="utf-8"))
