import pytest

from tests.support import CapturedCommand, Command, Repo


@pytest.fixture
def planned(repo: Repo, boundary: Command, add_cov: Command) -> Repo:
    repo.write("web/src/upload/cancel.ts", "x")
    repo.write("web/src/upload/hooks/use-file-uploads.ts", "x")
    repo.write("web/src/library/folders.ts", "x")
    repo.write("api/src/files/storage.py", "x")
    repo.write("_rusu/plans/files/upload.md", "# upload")
    repo.write("_rusu/plans/files/library.md", "# library")
    repo.write("_rusu/plans/files/README.md", "# readme")
    repo.write("_rusu/plans/backend/storage.md", "# storage")
    repo.write("_rusu/plans/backend/README.md", "# readme")
    repo.commit("init")
    boundary("--include", "web", "--include", "api")
    add_cov("_rusu/plans/files/upload.md", "web/src/upload")
    add_cov("_rusu/plans/files/library.md", "web/src/library")
    add_cov("_rusu/plans/backend/storage.md", "api/src/files/storage.py")
    return repo


def test_matches_plan_by_covered_file_path(planned: Repo, find: CapturedCommand) -> None:
    code, out = find("upload")
    assert code == 0
    assert "_rusu/plans/files/upload.md" in out
    assert "_rusu/plans/files/library.md" not in out


def test_resolves_bare_md_key_to_full_plan_path(planned: Repo, find: CapturedCommand) -> None:
    _code, out = find("cancel")
    assert "_rusu/plans/files/upload.md" in out
    assert "upload.md\n" not in out


def test_terms_are_or_and_rank_by_distinct_terms(planned: Repo, find: CapturedCommand) -> None:
    _code, out = find("upload", "cancel", "library")
    upload_at = out.index("_rusu/plans/files/upload.md")
    library_at = out.index("_rusu/plans/files/library.md")
    assert upload_at < library_at


def test_reports_missing_terms(planned: Repo, find: CapturedCommand) -> None:
    _code, out = find("upload", "nonexistent")
    assert "missing nonexistent" in out


def test_spans_every_folder_of_the_tree(planned: Repo, find: CapturedCommand) -> None:
    _code, out = find("storage")
    assert "_rusu/plans/backend/storage.md" in out


def test_under_limits_search_to_one_folder(planned: Repo, find: CapturedCommand) -> None:
    _code, out = find("storage", "--under", "_rusu/plans/files")
    assert "_rusu/plans/backend/storage.md" not in out
    assert "no plans cover" in out


def test_under_outside_the_plan_tree_refused(planned: Repo, find: CapturedCommand, capsys: pytest.CaptureFixture[str]) -> None:
    code, _out = find("storage", "--under", "web")
    assert code == 1


def test_no_match_reports_cleanly(planned: Repo, find: CapturedCommand) -> None:
    code, out = find("zzznomatch")
    assert code == 0
    assert "no plans cover files matching: zzznomatch" in out


def test_case_insensitive(planned: Repo, find: CapturedCommand) -> None:
    _code, out = find("UPLOAD")
    assert "_rusu/plans/files/upload.md" in out


def test_limit_caps_results(planned: Repo, find: CapturedCommand) -> None:
    _code, out = find("src", "--limit", "1")
    plan_lines = [line for line in out.splitlines() if line.startswith("_rusu/plans/")]
    assert len(plan_lines) == 1
    assert "showing top 1" in out
