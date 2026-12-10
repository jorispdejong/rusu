import pytest

from tests.support import Command, Repo


@pytest.fixture
def planned(repo: Repo, boundary: Command) -> Repo:
    repo.write("src/a.py", "a")
    repo.write("src/b.py", "b")
    repo.write("_rusu/plans/plan-a/p.md", "# p")
    repo.write("_rusu/plans/plan-a/q.md", "# q")
    repo.write("_rusu/plans/plan-a/README.md", "# readme")
    repo.commit("init")
    boundary("--include", "src")
    return repo


def test_basic_cover_stamps_head(planned: Repo, add_cov: Command) -> None:
    head = planned.head()
    assert add_cov("_rusu/plans/plan-a/p.md", "src/a.py") == 0
    cov = planned.coverage("_rusu/plans/plan-a")
    assert cov == {"p.md": {"src/a.py": head}}


def test_folder_expands_to_tracked_files(planned: Repo, add_cov: Command) -> None:
    head = planned.head()
    assert add_cov("_rusu/plans/plan-a/p.md", "src") == 0
    cov = planned.coverage("_rusu/plans/plan-a")
    assert cov["p.md"] == {"src/a.py": head, "src/b.py": head}


def test_upsert_merges_does_not_replace(planned: Repo, add_cov: Command) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    add_cov("_rusu/plans/plan-a/p.md", "src/b.py")
    cov = planned.coverage("_rusu/plans/plan-a")
    assert set(cov["p.md"]) == {"src/a.py", "src/b.py"}


def test_re_add_restamps_only_named_file(planned: Repo, add_cov: Command) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    first = planned.coverage("_rusu/plans/plan-a")["p.md"]["src/a.py"]
    planned.write("src/a.py", "a2")
    new_head = planned.commit("edit a")
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    cov = planned.coverage("_rusu/plans/plan-a")["p.md"]
    assert cov["src/a.py"] == new_head and cov["src/a.py"] != first
    assert cov["src/b.py"] == first


def test_overlap_same_file_two_mds(planned: Repo, add_cov: Command) -> None:
    add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    add_cov("_rusu/plans/plan-a/q.md", "src/a.py")
    cov = planned.coverage("_rusu/plans/plan-a")
    assert "src/a.py" in cov["p.md"] and "src/a.py" in cov["q.md"]


def test_untracked_file_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    planned.write("src/new.py", "new")
    rc = add_cov("_rusu/plans/plan-a/p.md", "src/new.py")
    assert rc == 1
    err = capsys.readouterr().err
    assert "not git-tracked" in err and "src/new.py" in err
    assert planned.coverage("_rusu/plans/plan-a") is None


def test_untracked_file_inside_folder_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    planned.write("src/new.py", "new")
    rc = add_cov("_rusu/plans/plan-a/p.md", "src")
    assert rc == 1
    err = capsys.readouterr().err
    assert "not git-tracked" in err and "src/new.py" in err
    assert planned.coverage("_rusu/plans/plan-a") is None


def test_dirty_file_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    planned.write("src/a.py", "a2")
    rc = add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    assert rc == 1
    err = capsys.readouterr().err
    assert "uncommitted changes" in err and "src/a.py" in err
    assert planned.coverage("_rusu/plans/plan-a") is None


def test_dirty_file_refused_is_all_or_nothing(planned: Repo, add_cov: Command) -> None:
    planned.write("src/a.py", "a2")
    rc = add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/b.py")
    assert rc == 1
    assert planned.coverage("_rusu/plans/plan-a") is None


def test_out_of_boundary_refused_with_hint(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    planned.write("other/x.py", "x")
    planned.commit("add other")
    rc = add_cov("_rusu/plans/plan-a/p.md", "other/x.py")
    assert rc == 1
    err = capsys.readouterr().err
    assert "outside the boundary" in err
    assert "set_boundary --include other/x.py" in err
    assert planned.coverage("_rusu/plans/plan-a") is None


def test_out_of_boundary_is_all_or_nothing(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    planned.write("other/x.py", "x")
    planned.commit("add other")
    rc = add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "other/x.py")
    assert rc == 1
    assert planned.coverage("_rusu/plans/plan-a") is None


def test_readme_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    rc = add_cov("_rusu/plans/plan-a/README.md", "src/a.py")
    assert rc == 1
    assert "README.md covers no code" in capsys.readouterr().err


def test_plans_path_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    rc = add_cov("_rusu/plans/plan-a/p.md", "_rusu/plans/plan-a/q.md")
    assert rc == 1
    assert "inside the Rusu folder" in capsys.readouterr().err


def test_docs_folder_path_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    planned.write("_rusu/plans/plan-a/_docs/ui.md", "# ui rules")
    planned.commit("add supporting docs")
    rc = add_cov("_rusu/plans/plan-a/p.md", "_rusu/plans/plan-a/_docs/ui.md")
    assert rc == 1
    assert "inside the Rusu folder" in capsys.readouterr().err


def test_nonexistent_path_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    rc = add_cov("_rusu/plans/plan-a/p.md", "src/ghost.py")
    assert rc == 1
    assert "resolves to nothing" in capsys.readouterr().err


def test_missing_md_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    rc = add_cov("_rusu/plans/plan-a/ghost.md", "src/a.py")
    assert rc == 1
    assert "not found" in capsys.readouterr().err


def test_no_boundary_creates_empty_then_refuses_with_hint(repo: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    repo.write("src/a.py", "a")
    repo.write("_rusu/plans/plan-a/p.md", "# p")
    repo.commit("init")
    rc = add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    assert rc == 1
    err = capsys.readouterr().err
    assert "outside the boundary" in err
    assert "set_boundary --include src/a.py" in err
    assert repo.boundary() == {"include": [], "exclude": []}
    assert repo.coverage("_rusu/plans/plan-a") is None


def test_first_add_succeeds_after_seeding_boundary(repo: Repo, add_cov: Command, boundary: Command) -> None:
    repo.write("src/a.py", "a")
    repo.write("_rusu/plans/plan-a/p.md", "# p")
    repo.commit("init")
    boundary("--include", "src")
    assert add_cov("_rusu/plans/plan-a/p.md", "src/a.py") == 0
    assert "src/a.py" in repo.coverage("_rusu/plans/plan-a")["p.md"]


def test_success_prints_the_commands_that_commit_the_stamp(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    assert add_cov("_rusu/plans/plan-a/p.md", "src/a.py") == 0

    out = capsys.readouterr().out
    assert f"next, from {planned.root}" in out
    assert "git commit -m 'Stamp coverage' -- _rusu/plans/plan-a/coverage.json" in out
    assert "git add _rusu/plans/plan-a/coverage.json" in out


def test_every_named_path_is_stamped_in_one_call(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    for i in range(19):
        planned.write(f"src/batch/f{i:02d}.py", f"f{i}")
    planned.commit("batch")
    paths = [f"src/batch/f{i:02d}.py" for i in range(19)]
    assert add_cov("_rusu/plans/plan-a/p.md", *paths) == 0
    assert "covered 19 file(s)" in capsys.readouterr().out
    cov = planned.coverage("_rusu/plans/plan-a")["p.md"]
    assert set(paths) - set(cov) == set()


def test_path_holding_no_known_file_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    planned.write(".gitignore", "ignored/\n")
    planned.write("src/ignored/x.py", "x")
    planned.commit("ignore a folder")
    rc = add_cov("_rusu/plans/plan-a/p.md", "src/a.py", "src/ignored")
    assert rc == 1
    err = capsys.readouterr().err
    assert "stamps nothing" in err and "src/ignored" in err
    assert planned.coverage("_rusu/plans/plan-a") is None


def test_orphaned_key_for_a_deleted_md_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    add_cov("_rusu/plans/plan-a/q.md", "src/b.py")
    planned.remove("_rusu/plans/plan-a/q.md")
    planned.commit("re-carve q away")
    rc = add_cov("_rusu/plans/plan-a/p.md", "src/a.py")
    assert rc == 1
    err = capsys.readouterr().err
    assert "_rusu/plans/plan-a/q.md" in err
    assert "remove_from_coverage _rusu/plans/plan-a/q.md" in err
    assert "p.md" not in planned.coverage("_rusu/plans/plan-a")


def test_rusu_folder_path_refused(planned: Repo, add_cov: Command, capsys: pytest.CaptureFixture[str]) -> None:
    planned.write("_rusu/PROJECT.md", "# project")
    planned.commit("add the project manual")
    rc = add_cov("_rusu/plans/plan-a/p.md", "_rusu/PROJECT.md")
    assert rc == 1
    assert "inside the Rusu folder" in capsys.readouterr().err
