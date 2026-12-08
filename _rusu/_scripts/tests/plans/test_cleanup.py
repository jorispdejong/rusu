import json

from tests.support import CapturedCommand, Command, Repo

ROOT = "_rusu/plans"


def stand_up_tree(repo: Repo, boundary: Command, add_cov: Command) -> None:
    repo.write(f"{ROOT}/README.md", "# Intent")
    repo.write(f"{ROOT}/MEMORY.md", "# Memory")
    repo.write(f"{ROOT}/files/README.md", "# Intent")
    repo.write(f"{ROOT}/files/MEMORY.md", "# Memory")
    repo.write(f"{ROOT}/files/ingest.md", "# ingest plan")
    repo.write("services/x.py", "x = 1\n")
    repo.write("services/y.py", "y = 1\n")
    repo.commit("tree")
    assert boundary("--include", "services") == 0
    assert add_cov(f"{ROOT}/files/ingest.md", "services/x.py", "services/y.py") == 0
    repo.commit("cover")


def ledger(repo: Repo) -> dict:
    return json.loads((repo.root / ROOT / "cleanup.json").read_text())


def test_never_cleaned_slices_are_dirty(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    code, out = cleanup_status("--verbose")
    assert code == 0
    assert "2 never" in out
    assert f"[never] {ROOT}/files" in out
    assert "1 plan(s), 2 covered file(s)" in out
    assert f"[never] {ROOT}  - docs-only" in out


def test_mark_writes_root_ledger_then_stale_on_code_change(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    code, out = mark(f"{ROOT}/files")
    assert code == 0
    assert "marked" in out and f"{ROOT}/cleanup.json" in out
    stored = ledger(repo)
    assert stored["files"]["verdict"] == "cleaned"
    assert stored["files"]["at"] == repo.head()
    repo.commit("mark")
    code, out = cleanup_status("--verbose")
    assert f"[clean (marked {stored['files']['date']}, cleaned)] {ROOT}/files" in out

    repo.write("services/x.py", "x = 2\n")
    repo.commit("edit code")
    code, out = cleanup_status("--verbose")
    assert f"[stale (1 changed)] {ROOT}/files" in out


def test_stale_on_prose_change_and_on_coverage_restamp(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(f"{ROOT}/files")[0] == 0
    repo.commit("mark")

    repo.write(f"{ROOT}/files/ingest.md", "# ingest plan, revised")
    repo.commit("edit prose")
    code, out = cleanup_status("--verbose")
    assert f"[stale (1 changed)] {ROOT}/files" in out

    assert mark(f"{ROOT}/files")[0] == 0
    repo.commit("re-mark")
    repo.write("services/x.py", "x = 3\n")
    repo.commit("edit code")
    assert add_cov(f"{ROOT}/files/ingest.md", "services/x.py") == 0
    repo.commit("re-stamp")
    code, out = cleanup_status("--verbose")
    assert f"[stale (2 changed)] {ROOT}/files" in out


def test_mark_commit_itself_does_not_make_slice_stale(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(f"{ROOT}/files")[0] == 0
    repo.commit("mark")
    code, out = cleanup_status("--verbose")
    assert "[clean" in out
    assert "[stale" not in out


def test_mark_refuses_uncommitted_and_unstamped(repo: Repo, boundary: Command, add_cov: Command, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/ingest.md", "# dirty edit")
    code, _out = mark(f"{ROOT}/files")
    assert code == 1
    repo.commit("settle")

    repo.write("services/x.py", "x = 9\n")
    repo.commit("code moved past stamp")
    code, _out = mark(f"{ROOT}/files")
    assert code == 1

    assert add_cov(f"{ROOT}/files/ingest.md", "services/x.py") == 0
    repo.commit("re-stamp")
    assert mark(f"{ROOT}/files")[0] == 0


def test_mark_refuses_coverage_of_deleted_file(repo: Repo, boundary: Command, add_cov: Command, remove_cov: Command, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    repo.remove("services/y.py")
    repo.commit("delete y")
    code, _out = mark(f"{ROOT}/files")
    assert code == 1
    assert remove_cov(f"{ROOT}/files/ingest.md", "services/y.py") == 0
    repo.write("services/x.py", "x = 4\n")
    repo.commit("settle")
    assert add_cov(f"{ROOT}/files/ingest.md", "services/x.py") == 0
    repo.commit("re-stamp")
    assert mark(f"{ROOT}/files")[0] == 0


def test_no_cleanup_verdict_needs_no_note_and_is_reported(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    code, _out = mark(f"{ROOT}/files", "--no-cleanup")
    assert code == 0
    stored = ledger(repo)["files"]
    assert stored["verdict"] == "no-cleanup-needed"
    assert "note" not in stored
    repo.commit("mark")
    code, out = cleanup_status("--verbose")
    assert "no-cleanup-needed" in out
    assert "note:" not in out


def test_no_cleanup_verdict_carries_a_given_note(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    code, _out = mark(f"{ROOT}/files", "--no-cleanup", "--note", "flat layout kept on purpose, agreed with the user")
    assert code == 0
    assert ledger(repo)["files"]["note"] == "flat layout kept on purpose, agreed with the user"
    repo.commit("mark")
    code, out = cleanup_status("--verbose")
    assert "note: flat layout kept on purpose" in out


def test_defer_requires_a_note(repo: Repo, boundary: Command, add_cov: Command, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    code, _out = mark(f"{ROOT}/files", "--defer")
    assert code == 1


def test_deleting_a_watched_doc_makes_the_slice_stale(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/QUESTIONS.md", "# Questions\n\n## Q?\n\n**Answer:**\n")
    repo.commit("question")
    assert mark(f"{ROOT}/files")[0] == 0
    assert f"{ROOT}/files/QUESTIONS.md" in ledger(repo)["files"]["files"]
    repo.commit("mark")
    repo.remove(f"{ROOT}/files/QUESTIONS.md")
    repo.commit("resolve question by deleting the file")
    code, out = cleanup_status("--verbose")
    assert f"[stale (1 changed)] {ROOT}/files" in out


def test_moving_a_doc_out_makes_the_old_slice_stale(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(f"{ROOT}/files")[0] == 0
    repo.commit("mark")
    repo.write(f"{ROOT}/files/sub/README.md", "# Intent")
    repo.rename(f"{ROOT}/files/ingest.md", f"{ROOT}/files/sub/ingest.md")
    repo.commit("split ingest into a child")
    code, out = cleanup_status("--verbose")
    assert "[stale" in out and f"{ROOT}/files  -" in out
    assert f"[never] {ROOT}/files/sub" in out


def test_unresolvable_mark_commit_reads_stale_not_clean(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(f"{ROOT}/files")[0] == 0
    stored = ledger(repo)
    stored["files"]["at"] = "deadbeefdeadbeefdeadbeefdeadbeefdeadbeef"
    (repo.root / ROOT / "cleanup.json").write_text(json.dumps(stored))
    repo.commit("mark with vanished commit")
    code, out = cleanup_status("--verbose")
    assert "[stale (mark unresolvable" in out
    assert "[clean" not in out


def test_stale_slice_still_shows_its_note(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(f"{ROOT}/files", "--note", "SUSPICION: third summary builder")[0] == 0
    repo.commit("mark")
    repo.write("services/x.py", "x = 6\n")
    repo.commit("edit code")
    code, out = cleanup_status("--verbose")
    assert "[stale (1 changed)]" in out
    assert "note: SUSPICION: third summary builder" in out


def test_pruning_a_deferral_warns_loudly(repo: Repo, boundary: Command, add_cov: Command, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    repo.write(f"{ROOT}/frozen/README.md", "# Intent")
    repo.commit("frozen folder")
    assert mark(f"{ROOT}/frozen", "--defer", "--note", "scheduled for deletion")[0] == 0
    repo.commit("defer")
    repo.git("rm", "-r", "-q", f"{ROOT}/frozen")
    repo.commit("delete frozen")
    code, out = mark(f"{ROOT}/files")
    assert code == 0
    assert "WARNING: this was a DEFERRAL" in out


def test_defer_is_sticky_and_subtree_scoped(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/editable/README.md", "# Intent")
    repo.commit("child folder")
    code, _out = mark(f"{ROOT}/files", "--defer")
    assert code == 1
    code, out = mark(f"{ROOT}/files", "--defer", "--note", "frozen surface, deletion already raised")
    assert code == 0
    assert ledger(repo)["files"]["verdict"] == "deferred"
    repo.commit("defer")

    repo.write("services/x.py", "x = 5\n")
    repo.commit("edit code")
    code, out = cleanup_status("--verbose")
    assert f"[deferred (since {ledger(repo)['files']['date']})] {ROOT}/files" in out
    assert "note: frozen surface" in out
    assert f"[deferred (via files)] {ROOT}/files/editable" in out
    assert "[stale" not in out

    code, out = cleanup_status("--pick")
    assert f"{ROOT}/files" not in out


def test_marking_a_deferred_slice_refuses_until_undeferred(repo: Repo, boundary: Command, add_cov: Command, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(f"{ROOT}/files", "--defer", "--note", "hold")[0] == 0
    repo.commit("defer")
    code, _out = mark(f"{ROOT}/files")
    assert code == 1
    code, _out = mark(f"{ROOT}/files", "--undefer")
    assert code == 0
    assert "files" not in ledger(repo)
    repo.commit("undefer")
    assert mark(f"{ROOT}/files")[0] == 0


def test_undefer_only_at_the_deferring_folder(repo: Repo, boundary: Command, add_cov: Command, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/editable/README.md", "# Intent")
    repo.commit("child folder")
    assert mark(f"{ROOT}/files", "--defer", "--note", "hold")[0] == 0
    code, _out = mark(f"{ROOT}/files/editable", "--undefer")
    assert code == 1


def test_vanished_folder_entry_is_pruned_on_next_write(repo: Repo, boundary: Command, add_cov: Command, mark: CapturedCommand, cleanup_status: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    repo.write(f"{ROOT}/legacy/README.md", "# Intent")
    repo.commit("legacy folder")
    assert mark(f"{ROOT}/legacy", "--no-cleanup", "--note", "fine")[0] == 0
    repo.commit("mark legacy")
    repo.git("rm", "-r", "-q", f"{ROOT}/legacy")
    repo.commit("merge legacy away")

    code, out = cleanup_status()
    assert "name folders that no longer exist (legacy)" in out

    code, out = mark(f"{ROOT}/files")
    assert code == 0
    assert "pruned 'legacy'" in out
    assert "legacy" not in ledger(repo)


def test_subtree_scan_uses_the_root_ledger(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(f"{ROOT}/files")[0] == 0
    repo.commit("mark")
    code, out = cleanup_status("--under", f"{ROOT}/files", "--verbose")
    assert code == 0
    assert "[clean" in out
    assert not (repo.root / ROOT / "files" / "cleanup.json").exists()


def test_root_slice_marks_under_dot_key(repo: Repo, boundary: Command, add_cov: Command, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(ROOT, "--no-cleanup", "--note", "root readme fine")[0] == 0
    assert ledger(repo)["."]["verdict"] == "no-cleanup-needed"


def test_pick_excludes_root_slice_until_areas_are_clean(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    code, out = cleanup_status("--pick")
    assert code == 0
    assert "area: files  (1 dirty slice(s)" in out
    assert f"[never] {ROOT}  -" not in out

    assert mark(f"{ROOT}/files")[0] == 0
    repo.commit("mark files")
    code, out = cleanup_status("--pick")
    assert "area: (root)" in out
    assert f"[never] {ROOT}  - docs-only" in out


def test_pick_orders_children_before_parents(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/editable/README.md", "# Intent")
    repo.write(f"{ROOT}/files/editable/copy.md", "# copy plan")
    repo.write("services/z.py", "z = 1\n")
    repo.commit("deeper child")
    assert add_cov(f"{ROOT}/files/editable/copy.md", "services/z.py") == 0
    repo.commit("cover deeper")
    code, out = cleanup_status("--pick")
    assert code == 0
    assert "area: files" in out
    lines = [line for line in out.splitlines() if line.startswith("[")]
    assert f"{ROOT}/files/editable" in lines[0]
    assert f"{ROOT}/files" in lines[1]


def test_mark_refuses_broken_doc_links(repo: Repo, boundary: Command, add_cov: Command, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/ingest.md", "# ingest plan\n\nSee [gone](nope.md).")
    repo.commit("dead link")
    code, out = mark(f"{ROOT}/files")
    assert code == 1
    assert "nope.md" in out
    repo.write(f"{ROOT}/files/ingest.md", "# ingest plan\n\nSee [readme](README.md).")
    repo.commit("fixed link")
    assert mark(f"{ROOT}/files")[0] == 0


def test_reopen_withdraws_a_verdict(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(f"{ROOT}/files")[0] == 0
    repo.commit("mark")
    code, out = mark(f"{ROOT}/files", "--reopen")
    assert code == 0
    assert "reopened" in out
    assert "files" not in ledger(repo)
    repo.commit("reopen")
    code, out = cleanup_status("--verbose")
    assert f"[never] {ROOT}/files" in out


def test_reopen_refuses_absence_and_deferral(repo: Repo, boundary: Command, add_cov: Command, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    code, out = mark(f"{ROOT}/files", "--reopen")
    assert code == 1
    assert "no ledger entry" in out
    assert mark(f"{ROOT}/files", "--defer", "--note", "not now")[0] == 0
    code, out = mark(f"{ROOT}/files", "--reopen")
    assert code == 1
    assert "--undefer" in out


def test_directed_pick_treats_the_subtree_as_one_area(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    repo.write(f"{ROOT}/files/editable/README.md", "# Intent")
    repo.write(f"{ROOT}/files/editable/copy.md", "# copy plan")
    repo.write("services/z.py", "z = 1\n")
    repo.commit("deeper child")
    assert add_cov(f"{ROOT}/files/editable/copy.md", "services/z.py") == 0
    repo.commit("cover deeper")
    code, out = cleanup_status("--under", f"{ROOT}/files", "--pick")
    assert code == 0
    assert f"area: {ROOT}/files (directed)  (2 dirty slice(s)" in out
    lines = [line for line in out.splitlines() if line.startswith("[")]
    assert f"{ROOT}/files/editable" in lines[0]
    assert f"{ROOT}/files  " in lines[1]


def test_directed_pick_skips_settled_slices(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(f"{ROOT}/files")[0] == 0
    repo.commit("mark files")
    code, out = cleanup_status("--under", f"{ROOT}/files", "--pick")
    assert code == 0
    assert f"nothing to clean under {ROOT}/files" in out


def test_pick_reports_nothing_when_all_clean(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(f"{ROOT}/files")[0] == 0
    assert mark(ROOT, "--no-cleanup", "--note", "root readme fine")[0] == 0
    repo.commit("marks")
    code, out = cleanup_status("--pick")
    assert code == 0
    assert "nothing to clean" in out


def test_docs_only_slice_goes_stale_on_readme_edit(repo: Repo, boundary: Command, add_cov: Command, cleanup_status: CapturedCommand, mark: CapturedCommand) -> None:
    stand_up_tree(repo, boundary, add_cov)
    assert mark(ROOT, "--no-cleanup", "--note", "fine")[0] == 0
    repo.commit("mark root")
    repo.write(f"{ROOT}/README.md", "# Intent, revised")
    repo.commit("edit root readme")
    code, out = cleanup_status("--verbose")
    assert f"[stale (1 changed)] {ROOT}  - docs-only" in out
