import os
import subprocess
import time
from collections.abc import Iterator
from pathlib import Path

import pytest

from tests.support import Repo

HookEnv = tuple[Repo, dict[str, str], Path, Path, Path]

HOOK_SOURCE = Path(__file__).resolve().parents[2] / "hooks" / "post-commit"

UV_STUB = """#!/bin/sh
if [ "$1 $2" = "cache dir" ]; then
	echo "$STUB_UV_CACHE"
	exit 0
fi
echo "${UV_CACHE_DIR:-unset}" > "$STUB_RECORD.tmp"
mv "$STUB_RECORD.tmp" "$STUB_RECORD"
"""


@pytest.fixture
def hook_env(repo: Repo, tmp_path: Path) -> Iterator[HookEnv]:
    repo.write("_rusu/engine/scripts/.keep")
    repo.commit("base")
    bin_dir = tmp_path / "bin"
    bin_dir.mkdir()
    uv = bin_dir / "uv"
    uv.write_text(UV_STUB, encoding="utf-8", newline="\n")
    uv.chmod(0o755)
    cache = tmp_path / "uv-default-cache"
    cache.mkdir()
    hook_tmp = tmp_path / "hook-tmp"
    hook_tmp.mkdir()
    record = tmp_path / "uv-cache-seen"
    env = {
        **{k: v for k, v in os.environ.items() if k != "UV_CACHE_DIR"},
        "PATH": f"{bin_dir}{os.pathsep}{os.environ['PATH']}",
        "STUB_UV_CACHE": str(cache),
        "STUB_RECORD": str(record),
        "TMPDIR": str(hook_tmp),
    }
    yield repo, env, cache, hook_tmp, record
    cache.chmod(0o755)


def run_hook(repo: Repo, env: dict[str, str], record: Path, timeout: float = 20.0) -> str:
    subprocess.run(["sh", str(HOOK_SOURCE)], cwd=repo.root, env=env, check=True)
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            return record.read_text(encoding="utf-8").strip()
        except (FileNotFoundError, PermissionError):
            time.sleep(0.02)
    raise AssertionError("the hook never ran the detector")


def test_writable_default_cache_is_used_as_is(hook_env: HookEnv) -> None:
    repo, env, cache, _, record = hook_env

    assert run_hook(repo, env, record) == "unset"
    assert list(cache.iterdir()) == []


@pytest.mark.skipif(os.name == "nt", reason="a folder cannot be made unwritable through chmod on Windows")
def test_unwritable_default_cache_falls_back_to_tmpdir(hook_env: HookEnv) -> None:
    repo, env, cache, hook_tmp, record = hook_env
    cache.chmod(0o555)

    assert run_hook(repo, env, record).replace("\\", "/").endswith(f"{hook_tmp.name}/uv-cache")


def test_unresolvable_cache_dir_falls_back_to_tmpdir(hook_env: HookEnv) -> None:
    repo, env, _, hook_tmp, record = hook_env
    env["STUB_UV_CACHE"] = ""

    assert run_hook(repo, env, record).replace("\\", "/").endswith(f"{hook_tmp.name}/uv-cache")
