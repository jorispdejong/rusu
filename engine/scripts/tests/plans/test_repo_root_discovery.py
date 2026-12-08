import subprocess
from pathlib import Path

import pytest

from plans.git import git_repo_root
from tests.support import Repo


def test_root_ignores_the_git_dir_a_hook_exports(repo: Repo, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("GIT_DIR", repo.git("rev-parse", "--absolute-git-dir"))
    scripts = repo.root / "_rusu/engine/scripts"
    scripts.mkdir(parents=True, exist_ok=True)
    monkeypatch.chdir(scripts)
    assert git_repo_root() == repo.root.resolve()


def test_discovery_works_from_the_scripts_folder_of_a_linked_worktree(repo: Repo, monkeypatch: pytest.MonkeyPatch) -> None:
    worktree = repo.root.parent / "linked-worktree"
    repo.git("worktree", "add", str(worktree), "-b", "wt-branch")
    git_dir = subprocess.run(["git", "rev-parse", "--absolute-git-dir"], cwd=worktree, capture_output=True, text=True, check=True).stdout.strip()
    monkeypatch.setenv("GIT_DIR", git_dir)
    scripts = worktree / "_rusu/engine/scripts"
    scripts.mkdir(parents=True)
    monkeypatch.chdir(scripts)
    assert git_repo_root() == Path(worktree).resolve()
