from pathlib import Path

import pytest

from hooks import install_hook
from hooks.install_hook import HOOK_MARKERS
from tests.support import Repo

HOOKS_DIR = Path(__file__).resolve().parents[2] / "hooks"


@pytest.fixture
def sources(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Path:
    source_dir = tmp_path / "hook-sources"
    source_dir.mkdir()
    for name in HOOK_MARKERS:
        (source_dir / name).write_text((HOOKS_DIR / name).read_text(encoding="utf-8"), encoding="utf-8")
    monkeypatch.setattr(install_hook, "SOURCE_DIR", source_dir)
    return source_dir


def installed(repo: Repo, name: str) -> str:
    return (repo.root / ".git" / "hooks" / name).read_text(encoding="utf-8")


def plant(repo: Repo, name: str, content: str) -> None:
    hooks_dir = repo.root / ".git" / "hooks"
    hooks_dir.mkdir(parents=True, exist_ok=True)
    (hooks_dir / name).write_text(content, encoding="utf-8")


def test_installs_both_hooks_into_a_fresh_clone(repo: Repo, sources: Path) -> None:
    assert install_hook.main([]) == 0
    for name, marker in HOOK_MARKERS.items():
        assert marker in installed(repo, name)


def test_reinstalling_over_our_own_hook_succeeds(repo: Repo, sources: Path) -> None:
    assert install_hook.main([]) == 0
    assert install_hook.main([]) == 0
    assert HOOK_MARKERS["pre-commit"] in installed(repo, "pre-commit")


def test_refuses_to_clobber_an_unrelated_hook(repo: Repo, sources: Path) -> None:
    plant(repo, "pre-commit", "#!/bin/sh\necho somebody elses hook\nexit 0\n")

    assert install_hook.main([]) == 1
    assert "somebody elses hook" in installed(repo, "pre-commit")


def test_refuses_a_source_that_lost_its_marker(repo: Repo, sources: Path, capsys: pytest.CaptureFixture[str]) -> None:
    source = sources / "pre-commit"
    source.write_text(source.read_text(encoding="utf-8").replace(HOOK_MARKERS["pre-commit"], "moved"), encoding="utf-8")

    assert install_hook.main([]) == 1
    assert "does not carry its marker" in capsys.readouterr().err


def test_installs_from_a_linked_worktree_into_the_shared_hooks_folder(repo: Repo, sources: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    worktree = repo.root.parent / "linked-worktree"
    repo.git("worktree", "add", str(worktree), "-b", "wt-branch")
    monkeypatch.chdir(worktree)

    assert install_hook.main([]) == 0
    assert HOOK_MARKERS["post-commit"] in installed(repo, "post-commit")


def test_installs_into_a_configured_hooks_path(repo: Repo, sources: Path) -> None:
    repo.git("config", "core.hooksPath", "custom-hooks")

    assert install_hook.main([]) == 0
    assert HOOK_MARKERS["pre-commit"] in (repo.root / "custom-hooks" / "pre-commit").read_text(encoding="utf-8")


def test_shipped_sources_carry_their_markers() -> None:
    for name, marker in HOOK_MARKERS.items():
        assert marker in (HOOKS_DIR / name).read_text(encoding="utf-8")


def test_post_commit_never_rewrites_a_commit() -> None:
    text = (HOOKS_DIR / "post-commit").read_text(encoding="utf-8")
    assert "commit --amend" not in text
    assert "git add" not in text


def test_help_installs_nothing(repo: Repo, sources: Path, capsys: pytest.CaptureFixture[str]) -> None:
    with pytest.raises(SystemExit) as exit_info:
        install_hook.main(["--help"])
    assert exit_info.value.code == 0
    assert "usage: install_hook" in capsys.readouterr().out
    assert not (repo.root / ".git" / "hooks" / "pre-commit").exists()
