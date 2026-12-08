from tests.support import CapturedCommand, Command, Repo

ROOT = "_rusu/plans"


def stand_up(repo: Repo, boundary: Command, add_cov: Command) -> None:
    repo.write(f"{ROOT}/README.md", "# Intent")
    repo.write(f"{ROOT}/files/README.md", "# Intent\n\nSee [ingest](ingest.md).")
    repo.write(f"{ROOT}/files/ingest.md", "# ingest\n\n`load_rows` does the work in [x](../../../services/x.py).")
    repo.write("services/x.py", "def load_rows():\n    return 1\n")
    repo.commit("tree")
    assert boundary("--include", "services") == 0
    assert add_cov(f"{ROOT}/files/ingest.md", "services/x.py") == 0
    repo.commit("cover")


def test_clean_slice_passes(repo: Repo, boundary: Command, add_cov: Command, lint: CapturedCommand) -> None:
    stand_up(repo, boundary, add_cov)
    code, out = lint(f"{ROOT}/files")
    assert code == 0
    assert "nothing flagged" in out


def test_broken_link_flagged_but_external_and_anchor_skipped(repo: Repo, boundary: Command, add_cov: Command, lint: CapturedCommand) -> None:
    stand_up(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/README.md", "# Intent\n\n[gone](missing.md) [web](https://x.dev) [self](#section) [ok](ingest.md)")
    repo.commit("links")
    code, out = lint(f"{ROOT}/files")
    assert code == 1
    assert "missing.md" in out
    assert "https" not in out
    assert "#section" not in out


def test_ghost_identifier_flagged_and_live_one_not(repo: Repo, boundary: Command, add_cov: Command, lint: CapturedCommand) -> None:
    stand_up(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/ingest.md", "# ingest\n\n`load_rows` calls `vanished_loader` next.")
    repo.commit("ghost")
    code, out = lint(f"{ROOT}/files")
    assert code == 1
    assert "`vanished_loader`" in out
    assert "`load_rows`" not in out


def test_dead_path_span_flagged(repo: Repo, boundary: Command, add_cov: Command, lint: CapturedCommand) -> None:
    stand_up(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/ingest.md", "# ingest\n\nLives in `services/gone/thing.py`, next to `services/x.py`.")
    repo.commit("paths")
    code, out = lint(f"{ROOT}/files")
    assert code == 1
    assert "`services/gone/thing.py`" in out
    assert "`services/x.py`" not in out


def test_bare_filename_stem_matches_a_tracked_file(repo: Repo, boundary: Command, add_cov: Command, lint: CapturedCommand) -> None:
    stand_up(repo, boundary, add_cov)
    repo.write("services/test_pool_flags.py", "flags = 1\n")
    repo.write(f"{ROOT}/files/ingest.md", "# ingest\n\n`load_rows` is pinned by `test_pool_flags`.")
    repo.commit("stem")
    code, out = lint(f"{ROOT}/files")
    assert code == 0


def test_search_respects_the_boundary(repo: Repo, boundary: Command, add_cov: Command, lint: CapturedCommand) -> None:
    stand_up(repo, boundary, add_cov)
    repo.write("legacy/old.py", "def outside_boundary_name():\n    return 1\n")
    repo.write(f"{ROOT}/files/ingest.md", "# ingest\n\n`load_rows` replaced `outside_boundary_name`.")
    repo.commit("legacy")
    code, out = lint(f"{ROOT}/files")
    assert code == 1
    assert "`outside_boundary_name`" in out


def test_dotted_name_passes_when_both_halves_exist(repo: Repo, boundary: Command, add_cov: Command, lint: CapturedCommand) -> None:
    stand_up(repo, boundary, add_cov)
    repo.write("services/x.py", "class Loader:\n    def load_rows(self):\n        return 1\n")
    repo.write(f"{ROOT}/files/ingest.md", "# ingest\n\n`Loader.load_rows` does it; `Loader.vanished_method` does not.")
    repo.commit("dotted")
    code, out = lint(f"{ROOT}/files")
    assert code == 1
    assert "`Loader.vanished_method`" in out
    assert "`Loader.load_rows`" not in out


def test_fenced_blocks_are_ignored(repo: Repo, boundary: Command, add_cov: Command, lint: CapturedCommand) -> None:
    stand_up(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/ingest.md", "# ingest\n\n`load_rows` runs it.\n\n```\n[gone](missing.md) `phantom_call` example\n```\n")
    repo.commit("fence")
    code, out = lint(f"{ROOT}/files")
    assert code == 0


def test_comments_and_docstrings_flagged_pragmas_and_strings_not(repo: Repo, boundary: Command, add_cov: Command, lint: CapturedCommand) -> None:
    stand_up(repo, boundary, add_cov)
    repo.write(
        "services/x.py",
        'from json import loads  # noqa: F401\n\n\ndef load_rows():\n    """Docstring."""\n    return 1\n\n\ndef prose():\n    return "# not a comment"\n\n\ndef helper():\n    return loads("1")\n',
    )
    repo.commit("cruft")
    code, out = lint(f"{ROOT}/files")
    assert code == 1
    assert "services/x.py:5  docstring" in out
    assert "noqa" not in out
    assert "not a comment" not in out
    repo.write("services/x.py", "def load_rows():\n    x = 1\n    return x\n")
    repo.commit("stripped")
    code, out = lint(f"{ROOT}/files")
    assert code == 0


def test_dead_bare_filename_flagged(repo: Repo, boundary: Command, add_cov: Command, lint: CapturedCommand) -> None:
    stand_up(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/ingest.md", "# ingest\n\n`load_rows` lives beside `vanished.py` and `x.py`.")
    repo.commit("bare names")
    code, out = lint(f"{ROOT}/files")
    assert code == 1
    assert "`vanished.py`" in out
    assert "`x.py`" not in out
