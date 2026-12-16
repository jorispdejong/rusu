mod support;

use rusu::error::Error;
use rusu::plans::json::{self, Value};
use support::{findings, refusal, stdout, Repo};

const ROOT: &str = "_rusu/plans";

fn bound(repo: &Repo, include: &[&str]) {
    let list = Value::List(include.iter().map(|path| json::text(path)).collect());
    repo.write(
        &format!("{ROOT}/boundary.json"),
        &format!(
            "{}\n",
            json::render(&Value::Object(vec![("include".to_string(), list), ("exclude".to_string(), Value::List(Vec::new()))]))
        ),
    );
}

fn edit_coverage(repo: &Repo, md_rel: &str, change: impl FnOnce(&mut Vec<(String, Value)>)) {
    let (folder, md_name) = md_rel.rsplit_once('/').unwrap();
    let coverage_rel = format!("{folder}/coverage.json");
    let mut entries = repo.json(&coverage_rel).and_then(|value| value.as_object().cloned()).unwrap_or_default();
    let mut files = entries.iter().find(|(name, _)| name == md_name).and_then(|(_, map)| map.as_object().cloned()).unwrap_or_default();
    change(&mut files);
    files.sort_by(|a, b| a.0.cmp(&b.0));
    entries.retain(|(name, _)| name != md_name);
    entries.push((md_name.to_string(), Value::Object(files)));
    entries.sort_by(|a, b| a.0.cmp(&b.0));
    repo.write(&coverage_rel, &format!("{}\n", json::render(&Value::Object(entries))));
}

fn cover(repo: &Repo, md_rel: &str, files: &[&str]) {
    let head = repo.head();
    edit_coverage(repo, md_rel, |entries| {
        for file in files {
            entries.retain(|(name, _)| name != file);
            entries.push((file.to_string(), json::text(&head)));
        }
    });
}

fn uncover(repo: &Repo, md_rel: &str, file: &str) {
    edit_coverage(repo, md_rel, |entries| entries.retain(|(name, _)| name != file));
}

fn stand_up_tree() -> Repo {
    let repo = Repo::new();
    repo.write(&format!("{ROOT}/README.md"), "# Intent");
    repo.write(&format!("{ROOT}/MEMORY.md"), "# Memory");
    repo.write(&format!("{ROOT}/files/README.md"), "# Intent");
    repo.write(&format!("{ROOT}/files/MEMORY.md"), "# Memory");
    repo.write(&format!("{ROOT}/files/ingest.md"), "# ingest plan");
    repo.write("services/x.py", "x = 1\n");
    repo.write("services/y.py", "y = 1\n");
    repo.commit("tree");
    bound(&repo, &["services"]);
    cover(&repo, &format!("{ROOT}/files/ingest.md"), &["services/x.py", "services/y.py"]);
    repo.commit("cover");
    repo
}

fn with_deeper_child(repo: &Repo) {
    repo.write(&format!("{ROOT}/files/editable/README.md"), "# Intent");
    repo.write(&format!("{ROOT}/files/editable/copy.md"), "# copy plan");
    repo.write("services/z.py", "z = 1\n");
    repo.commit("deeper child");
    cover(repo, &format!("{ROOT}/files/editable/copy.md"), &["services/z.py"]);
    repo.commit("cover deeper");
}

fn status(repo: &Repo, args: &[&str]) -> String {
    let mut words = vec!["cleanup", "status"];
    words.extend(args);
    repo.run(&words).unwrap()
}

fn mark(repo: &Repo, args: &[&str]) -> Result<String, Error> {
    let mut words = vec!["cleanup", "mark"];
    words.extend(args);
    repo.run(&words)
}

fn lint(repo: &Repo, folder: &str) -> Result<String, Error> {
    repo.run(&["cleanup", "lint", folder])
}

fn files() -> String {
    format!("{ROOT}/files")
}

fn ledger(repo: &Repo) -> Value {
    repo.json(&format!("{ROOT}/cleanup.json")).unwrap()
}

fn entry_text(repo: &Repo, key: &str, field: &str) -> Option<String> {
    ledger(repo).get(key).and_then(|entry| entry.get(field)).and_then(Value::as_text).map(str::to_string)
}

fn has_entry(repo: &Repo, key: &str) -> bool {
    ledger(repo).get(key).is_some()
}

fn slice_lines(out: &str) -> Vec<&str> {
    out.lines().filter(|line| line.starts_with('[')).collect()
}

#[test]
fn never_cleaned_slices_are_dirty() {
    let repo = stand_up_tree();
    let out = status(&repo, &["--verbose"]);
    assert!(out.contains("2 never"));
    assert!(out.contains(&format!("[never] {ROOT}/files")));
    assert!(out.contains("1 plan(s), 2 covered file(s)"));
    assert!(out.contains(&format!("[never] {ROOT}  - docs-only")));
}

#[test]
fn prints_the_whole_rollup() {
    let repo = stand_up_tree();
    assert_eq!(
        status(&repo, &[]),
        format!(
            "{ROOT}: 2 slice(s) - 2 never, 0 stale, 0 clean, 0 deferred\n\n(root)  (1 slice(s): 1 never, 0 stale, 0 clean, 0 deferred)\nfiles  (1 slice(s): 1 never, 0 stale, 0 clean, 0 deferred)"
        )
    );
}

#[test]
fn mark_writes_the_root_ledger_then_reads_stale_on_a_code_change() {
    let repo = stand_up_tree();
    let out = mark(&repo, &[&files()]).unwrap();
    assert!(out.contains("marked"));
    assert!(out.contains(&format!("{ROOT}/cleanup.json")));
    assert_eq!(entry_text(&repo, "files", "verdict").as_deref(), Some("cleaned"));
    assert_eq!(entry_text(&repo, "files", "at"), Some(repo.head()));
    let date = entry_text(&repo, "files", "date").unwrap();
    repo.commit("mark");
    assert!(status(&repo, &["--verbose"]).contains(&format!("[clean (marked {date}, cleaned)] {ROOT}/files")));

    repo.write("services/x.py", "x = 2\n");
    repo.commit("edit code");
    assert!(status(&repo, &["--verbose"]).contains(&format!("[stale (1 changed)] {ROOT}/files")));
}

#[test]
fn mark_writes_the_ledger_in_the_order_of_the_script() {
    let repo = stand_up_tree();
    let head = repo.head();
    let out = mark(&repo, &[&files(), "--note", "  kept flat  "]).unwrap();
    let date = entry_text(&repo, "files", "date").unwrap();
    assert_eq!(
        repo.read(&format!("{ROOT}/cleanup.json")).unwrap(),
        format!(
            "{{\n  \"files\": {{\n    \"verdict\": \"cleaned\",\n    \"at\": \"{head}\",\n    \"date\": \"{date}\",\n    \"note\": \"kept flat\",\n    \"files\": [\n      \"{ROOT}/files/MEMORY.md\",\n      \"{ROOT}/files/README.md\",\n      \"{ROOT}/files/coverage.json\",\n      \"{ROOT}/files/ingest.md\",\n      \"services/x.py\",\n      \"services/y.py\"\n    ]\n  }}\n}}\n"
        )
    );
    assert_eq!(
        out,
        format!(
            "marked {ROOT}/files cleaned @ {} - the ledger is the slice's final commit\nnext, from {}:\n  git add {ROOT}/cleanup.json\n  git commit -m 'Update cleanup ledger' -- {ROOT}/cleanup.json",
            &head[..8],
            repo.root.display()
        )
    );
}

#[test]
fn reads_stale_on_a_prose_change_and_on_a_coverage_restamp() {
    let repo = stand_up_tree();
    mark(&repo, &[&files()]).unwrap();
    repo.commit("mark");

    repo.write(&format!("{ROOT}/files/ingest.md"), "# ingest plan, revised");
    repo.commit("edit prose");
    assert!(status(&repo, &["--verbose"]).contains(&format!("[stale (1 changed)] {ROOT}/files")));

    mark(&repo, &[&files()]).unwrap();
    repo.commit("re-mark");
    repo.write("services/x.py", "x = 3\n");
    repo.commit("edit code");
    cover(&repo, &format!("{ROOT}/files/ingest.md"), &["services/x.py"]);
    repo.commit("re-stamp");
    assert!(status(&repo, &["--verbose"]).contains(&format!("[stale (2 changed)] {ROOT}/files")));
}

#[test]
fn the_mark_commit_itself_does_not_make_the_slice_stale() {
    let repo = stand_up_tree();
    mark(&repo, &[&files()]).unwrap();
    repo.commit("mark");
    let out = status(&repo, &["--verbose"]);
    assert!(out.contains("[clean"));
    assert!(!out.contains("[stale"));
}

#[test]
fn mark_refuses_uncommitted_and_unstamped_files() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/files/ingest.md"), "# dirty edit");
    assert!(refusal(mark(&repo, &[&files()])).contains(&format!("uncommitted changes; commit first, then mark:\n  {ROOT}/files/ingest.md")));
    repo.commit("settle");

    repo.write("services/x.py", "x = 9\n");
    repo.commit("code moved past stamp");
    let refused = refusal(mark(&repo, &[&files()]));
    assert!(refused.contains("stamp them again first (rusu coverage add)"));
    assert!(refused.ends_with("\n  services/x.py"));

    cover(&repo, &format!("{ROOT}/files/ingest.md"), &["services/x.py"]);
    repo.commit("re-stamp");
    mark(&repo, &[&files()]).unwrap();
}

#[test]
fn mark_refuses_an_untracked_file_of_the_slice_and_not_a_generated_one() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/files/QUESTIONS.md"), "# Questions");
    repo.write(&format!("{ROOT}/files/deeper/notes.md"), "# notes");
    repo.write(&format!("{ROOT}/files/DRIFT.md"), "# drift");
    let refused = refusal(mark(&repo, &[&files()]));
    assert_eq!(
        refused,
        format!("these slice files are untracked; the verdict stamps HEAD, so commit them first:\n  {ROOT}/files/QUESTIONS.md")
    );
}

#[test]
fn mark_refuses_coverage_of_a_deleted_file() {
    let repo = stand_up_tree();
    repo.remove("services/y.py");
    repo.commit("delete y");
    assert!(refusal(mark(&repo, &[&files()])).contains("gone at HEAD; reconcile the coverage first (rusu coverage remove):\n  services/y.py"));
    uncover(&repo, &format!("{ROOT}/files/ingest.md"), "services/y.py");
    repo.write("services/x.py", "x = 4\n");
    repo.commit("settle");
    cover(&repo, &format!("{ROOT}/files/ingest.md"), &["services/x.py"]);
    repo.commit("re-stamp");
    mark(&repo, &[&files()]).unwrap();
}

#[test]
fn a_no_cleanup_verdict_needs_no_note_and_is_reported() {
    let repo = stand_up_tree();
    mark(&repo, &[&files(), "--no-cleanup"]).unwrap();
    assert_eq!(entry_text(&repo, "files", "verdict").as_deref(), Some("no-cleanup-needed"));
    assert!(ledger(&repo).get("files").unwrap().get("note").is_none());
    repo.commit("mark");
    let out = status(&repo, &["--verbose"]);
    assert!(out.contains("no-cleanup-needed"));
    assert!(!out.contains("note:"));
}

#[test]
fn a_no_cleanup_verdict_carries_a_given_note() {
    let repo = stand_up_tree();
    mark(&repo, &[&files(), "--no-cleanup", "--note", "flat layout kept on purpose, agreed with the user"]).unwrap();
    assert_eq!(entry_text(&repo, "files", "note").as_deref(), Some("flat layout kept on purpose, agreed with the user"));
    repo.commit("mark");
    assert!(status(&repo, &["--verbose"]).contains("note: flat layout kept on purpose"));
}

#[test]
fn defer_requires_a_note() {
    let repo = stand_up_tree();
    assert!(refusal(mark(&repo, &[&files(), "--defer"])).starts_with("--defer requires --note"));
    assert!(refusal(mark(&repo, &[&files(), "--defer", "--note", "   "])).starts_with("--defer requires --note"));
}

#[test]
fn mark_takes_one_folder_and_one_verdict() {
    let repo = stand_up_tree();
    let usage = Err(Error::Usage(rusu::plans::cleanup_mark::USAGE.to_string()));
    assert_eq!(mark(&repo, &[]), usage);
    assert_eq!(mark(&repo, &[&files(), ROOT]), usage);
    assert_eq!(mark(&repo, &[&files(), "--defer", "--reopen", "--note", "x"]), usage);
    assert_eq!(mark(&repo, &[&files(), "--other"]), usage);
    assert_eq!(mark(&repo, &[&files(), "--help"]), Ok(rusu::plans::cleanup_mark::USAGE.to_string()));
}

#[test]
fn mark_refuses_a_folder_that_is_not_a_plan_folder() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/bare/plan.md"), "# plan");
    repo.write("services/README.md", "# not a plan");
    assert_eq!(refusal(mark(&repo, &[&format!("{ROOT}/nowhere")])), format!("plan folder not found: {ROOT}/nowhere"));
    assert_eq!(refusal(mark(&repo, &[&format!("{ROOT}/bare")])), format!("{ROOT}/bare has no README.md, so it is not a plan folder"));
    assert_eq!(refusal(mark(&repo, &["services"])), format!("services is not inside the plan tree ({ROOT}/)"));
}

#[test]
fn deleting_a_watched_doc_makes_the_slice_stale() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/files/QUESTIONS.md"), "# Questions\n\n## Q?\n\n**Answer:**\n");
    repo.commit("question");
    mark(&repo, &[&files()]).unwrap();
    let watched = ledger(&repo).get("files").unwrap().get("files").unwrap().clone();
    assert!(watched.as_list().unwrap().contains(&json::text(&format!("{ROOT}/files/QUESTIONS.md"))));
    repo.commit("mark");
    repo.remove(&format!("{ROOT}/files/QUESTIONS.md"));
    repo.commit("resolve question by deleting the file");
    assert!(status(&repo, &["--verbose"]).contains(&format!("[stale (1 changed)] {ROOT}/files")));
}

#[test]
fn moving_a_doc_out_makes_the_old_slice_stale() {
    let repo = stand_up_tree();
    mark(&repo, &[&files()]).unwrap();
    repo.commit("mark");
    repo.write(&format!("{ROOT}/files/sub/README.md"), "# Intent");
    repo.rename(&format!("{ROOT}/files/ingest.md"), &format!("{ROOT}/files/sub/ingest.md"));
    repo.commit("split ingest into a child");
    let out = status(&repo, &["--verbose"]);
    assert!(out.contains("[stale") && out.contains(&format!("{ROOT}/files  -")));
    assert!(out.contains(&format!("[never] {ROOT}/files/sub")));
}

#[test]
fn an_unresolvable_mark_commit_reads_stale_not_clean() {
    let repo = stand_up_tree();
    mark(&repo, &[&files()]).unwrap();
    let text = repo.read(&format!("{ROOT}/cleanup.json")).unwrap().replace(&repo.head(), "deadbeefdeadbeefdeadbeefdeadbeefdeadbeef");
    repo.write(&format!("{ROOT}/cleanup.json"), &text);
    repo.commit("mark with vanished commit");
    let out = status(&repo, &["--verbose"]);
    assert!(out.contains("[stale (mark unresolvable"));
    assert!(!out.contains("[clean"));
}

#[test]
fn a_stale_slice_still_shows_its_note() {
    let repo = stand_up_tree();
    mark(&repo, &[&files(), "--note", "SUSPICION: third summary builder"]).unwrap();
    repo.commit("mark");
    repo.write("services/x.py", "x = 6\n");
    repo.commit("edit code");
    let out = status(&repo, &["--verbose"]);
    assert!(out.contains("[stale (1 changed)]"));
    assert!(out.contains("note: SUSPICION: third summary builder"));
}

#[test]
fn pruning_a_deferral_warns_loudly() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/frozen/README.md"), "# Intent");
    repo.commit("frozen folder");
    mark(&repo, &[&format!("{ROOT}/frozen"), "--defer", "--note", "scheduled for deletion"]).unwrap();
    repo.commit("defer");
    repo.git(&["rm", "-r", "-q", &format!("{ROOT}/frozen")]);
    repo.commit("delete frozen");
    let out = mark(&repo, &[&files()]).unwrap();
    assert!(out.starts_with("pruned 'frozen' - WARNING: this was a DEFERRAL"));
}

#[test]
fn a_deferral_is_sticky_and_scoped_to_its_subtree() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/files/editable/README.md"), "# Intent");
    repo.commit("child folder");
    assert!(matches!(mark(&repo, &[&files(), "--defer"]), Err(Error::Refused(_))));
    mark(&repo, &[&files(), "--defer", "--note", "frozen surface, deletion already raised"]).unwrap();
    assert_eq!(entry_text(&repo, "files", "verdict").as_deref(), Some("deferred"));
    assert!(ledger(&repo).get("files").unwrap().get("at").is_none());
    repo.commit("defer");

    repo.write("services/x.py", "x = 5\n");
    repo.commit("edit code");
    let date = entry_text(&repo, "files", "date").unwrap();
    let out = status(&repo, &["--verbose"]);
    assert!(out.contains(&format!("[deferred (since {date})] {ROOT}/files")));
    assert!(out.contains("note: frozen surface"));
    assert!(out.contains(&format!("[deferred (via files)] {ROOT}/files/editable")));
    assert!(!out.contains("[stale"));

    assert!(!status(&repo, &["--pick"]).contains(&format!("{ROOT}/files")));
}

#[test]
fn marking_a_deferred_slice_refuses_until_undeferred() {
    let repo = stand_up_tree();
    mark(&repo, &[&files(), "--defer", "--note", "hold"]).unwrap();
    repo.commit("defer");
    assert_eq!(
        refusal(mark(&repo, &[&files()])),
        format!("{ROOT}/files is deferred (via ledger entry 'files'); undefer it before recording a cleanup verdict")
    );
    assert!(mark(&repo, &[&files(), "--undefer"]).unwrap().starts_with(&format!("undeferred {ROOT}/files")));
    assert!(!has_entry(&repo, "files"));
    repo.commit("undefer");
    mark(&repo, &[&files()]).unwrap();
}

#[test]
fn a_deferral_is_undone_only_at_its_own_folder() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/files/editable/README.md"), "# Intent");
    repo.commit("child folder");
    mark(&repo, &[&files(), "--defer", "--note", "hold"]).unwrap();
    assert!(refusal(mark(&repo, &[&format!("{ROOT}/files/editable"), "--undefer"])).contains("carries no deferral of its own"));
}

#[test]
fn the_entry_of_a_vanished_folder_is_pruned_on_the_next_write() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/legacy/README.md"), "# Intent");
    repo.commit("legacy folder");
    mark(&repo, &[&format!("{ROOT}/legacy"), "--no-cleanup", "--note", "fine"]).unwrap();
    repo.commit("mark legacy");
    repo.git(&["rm", "-r", "-q", &format!("{ROOT}/legacy")]);
    repo.commit("merge legacy away");

    assert!(status(&repo, &[]).ends_with("\n\n1 ledger entr(ies) name folders that no longer exist (legacy); the next mark prunes them"));

    let out = mark(&repo, &[&files()]).unwrap();
    assert!(out.starts_with("pruned 'legacy' - its folder no longer exists"));
    assert!(!has_entry(&repo, "legacy"));
}

#[test]
fn the_ledger_drops_entries_without_a_verdict() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/cleanup.json"), r#"{"files": {"note": "x"}, ".": "text", "other": {"verdict": ""}}"#);
    mark(&repo, &[ROOT, "--no-cleanup"]).unwrap();
    let entries = ledger(&repo);
    let keys: Vec<&str> = entries.as_object().unwrap().iter().map(|(key, _)| key.as_str()).collect();
    assert_eq!(keys, vec!["."]);
}

#[test]
fn a_subtree_scan_uses_the_root_ledger() {
    let repo = stand_up_tree();
    mark(&repo, &[&files()]).unwrap();
    repo.commit("mark");
    assert!(status(&repo, &["--under", &files(), "--verbose"]).contains("[clean"));
    assert!(repo.read(&format!("{ROOT}/files/cleanup.json")).is_none());
}

#[test]
fn a_subtree_scan_resolves_from_the_folder_it_starts_in() {
    let repo = stand_up_tree();
    let out = repo.run_from(ROOT, &["cleanup", "status", "--under", "files"]).unwrap();
    assert!(out.starts_with(&format!("{ROOT}/files: 1 slice(s)")));
}

#[test]
fn status_refuses_a_scan_root_outside_the_tree_or_without_plans() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/empty/notes.txt"), "x");
    assert_eq!(
        refusal(repo.run(&["cleanup", "status", "--under", "services"])),
        format!("services is not inside the plan tree ({ROOT}/)")
    );
    assert_eq!(refusal(repo.run(&["cleanup", "status", "--under", "nowhere"])), "not a folder: nowhere");
    assert_eq!(
        refusal(repo.run(&["cleanup", "status", "--under", &format!("{ROOT}/empty")])),
        format!("no plan folders (README.md) found under {ROOT}/empty")
    );
    assert_eq!(repo.run(&["cleanup", "status", "extra"]), Err(Error::Usage(rusu::plans::cleanup_status::USAGE.to_string())));
}

#[test]
fn status_refuses_a_repository_without_a_plan_tree() {
    let repo = Repo::new();
    assert_eq!(refusal(repo.run(&["cleanup", "status"])), format!("no plan tree at {ROOT}/"));
}

#[test]
fn the_root_slice_marks_under_the_dot_key() {
    let repo = stand_up_tree();
    mark(&repo, &[ROOT, "--no-cleanup", "--note", "root readme fine"]).unwrap();
    assert_eq!(entry_text(&repo, ".", "verdict").as_deref(), Some("no-cleanup-needed"));
}

#[test]
fn pick_leaves_the_root_slice_until_the_areas_are_clean() {
    let repo = stand_up_tree();
    let out = status(&repo, &["--pick"]);
    assert!(out.contains("area: files  (1 dirty slice(s)"));
    assert!(!out.contains(&format!("[never] {ROOT}  -")));

    mark(&repo, &[&files()]).unwrap();
    repo.commit("mark files");
    let out = status(&repo, &["--pick"]);
    assert!(out.contains("area: (root)"));
    assert!(out.contains(&format!("[never] {ROOT}  - docs-only")));
}

#[test]
fn pick_orders_children_before_parents() {
    let repo = stand_up_tree();
    with_deeper_child(&repo);
    let out = status(&repo, &["--pick"]);
    assert!(out.contains("area: files"));
    let lines = slice_lines(&out);
    assert!(lines[0].contains(&format!("{ROOT}/files/editable")));
    assert!(lines[1].contains(&format!("{ROOT}/files")));
}

#[test]
fn pick_lists_the_changed_and_missing_files_of_a_stale_slice() {
    let repo = stand_up_tree();
    mark(&repo, &[&files()]).unwrap();
    repo.commit("mark");
    for number in 0..7 {
        repo.write(&format!("services/n{number}.py"), "n = 1\n");
    }
    repo.commit("more code");
    cover(
        &repo,
        &format!("{ROOT}/files/ingest.md"),
        &[
            "services/n0.py",
            "services/n1.py",
            "services/n2.py",
            "services/n3.py",
            "services/n4.py",
            "services/n5.py",
            "services/n6.py",
        ],
    );
    repo.commit("cover more");
    repo.remove("services/y.py");
    repo.commit("delete y");
    let out = status(&repo, &["--pick"]);
    assert!(out.contains(&format!("[stale (9 changed, 1 missing)] {ROOT}/files  - 1 plan(s), 9 covered file(s)")));
    assert!(out.contains(&format!("    changed {ROOT}/files/coverage.json\n")));
    assert!(out.contains("    ... 3 more changed\n"));
    assert!(out.contains("    missing services/y.py (covered but gone at HEAD)"));
}

#[test]
fn a_reopen_withdraws_a_verdict() {
    let repo = stand_up_tree();
    mark(&repo, &[&files()]).unwrap();
    repo.commit("mark");
    assert!(mark(&repo, &[&files(), "--reopen"]).unwrap().contains("reopened"));
    assert!(!has_entry(&repo, "files"));
    repo.commit("reopen");
    assert!(status(&repo, &["--verbose"]).contains(&format!("[never] {ROOT}/files")));
}

#[test]
fn a_reopen_refuses_an_absent_entry_and_a_deferral() {
    let repo = stand_up_tree();
    assert!(refusal(mark(&repo, &[&files(), "--reopen"])).contains("no ledger entry"));
    mark(&repo, &[&files(), "--defer", "--note", "not now"]).unwrap();
    assert!(refusal(mark(&repo, &[&files(), "--reopen"])).contains("--undefer"));
}

#[test]
fn a_directed_pick_treats_the_subtree_as_one_area() {
    let repo = stand_up_tree();
    with_deeper_child(&repo);
    let out = status(&repo, &["--under", &files(), "--pick"]);
    assert!(out.contains(&format!("area: {ROOT}/files (directed)  (2 dirty slice(s)")));
    let lines = slice_lines(&out);
    assert!(lines[0].contains(&format!("{ROOT}/files/editable")));
    assert!(lines[1].contains(&format!("{ROOT}/files  ")));
}

#[test]
fn a_directed_pick_skips_settled_slices() {
    let repo = stand_up_tree();
    mark(&repo, &[&files()]).unwrap();
    repo.commit("mark files");
    assert!(status(&repo, &["--under", &files(), "--pick"]).contains(&format!("nothing to clean under {ROOT}/files")));
}

#[test]
fn pick_reports_nothing_when_all_is_clean() {
    let repo = stand_up_tree();
    mark(&repo, &[&files()]).unwrap();
    mark(&repo, &[ROOT, "--no-cleanup", "--note", "root readme fine"]).unwrap();
    repo.commit("marks");
    assert_eq!(status(&repo, &["--pick"]), format!("nothing to clean under {ROOT}: every slice is clean or deferred"));
}

#[test]
fn a_docs_only_slice_goes_stale_on_a_readme_edit() {
    let repo = stand_up_tree();
    mark(&repo, &[ROOT, "--no-cleanup", "--note", "fine"]).unwrap();
    repo.commit("mark root");
    repo.write(&format!("{ROOT}/README.md"), "# Intent, revised");
    repo.commit("edit root readme");
    assert!(status(&repo, &["--verbose"]).contains(&format!("[stale (1 changed)] {ROOT}  - docs-only")));
}

#[test]
fn mark_refuses_broken_doc_links() {
    let repo = stand_up_tree();
    repo.write(&format!("{ROOT}/files/ingest.md"), "# ingest plan\n\nSee [gone](nope.md).");
    repo.commit("dead link");
    assert!(refusal(mark(&repo, &[&files()])).ends_with(&format!("(rusu cleanup lint shows the full sweep), then mark:\n  {ROOT}/files/ingest.md:3  (nope.md)")));
    repo.write(&format!("{ROOT}/files/ingest.md"), "# ingest plan\n\nSee [readme](README.md).");
    repo.commit("fixed link");
    mark(&repo, &[&files()]).unwrap();
}

fn stand_up_lint() -> Repo {
    let repo = Repo::new();
    repo.write(&format!("{ROOT}/README.md"), "# Intent");
    repo.write(&format!("{ROOT}/files/README.md"), "# Intent\n\nSee [ingest](ingest.md).");
    repo.write(&format!("{ROOT}/files/ingest.md"), "# ingest\n\n`load_rows` does the work in [x](../../../services/x.py).");
    repo.write("services/x.py", "def load_rows():\n    return 1\n");
    repo.commit("tree");
    bound(&repo, &["services"]);
    cover(&repo, &format!("{ROOT}/files/ingest.md"), &["services/x.py"]);
    repo.commit("cover");
    repo
}

fn rewrite_ingest(repo: &Repo, text: &str) {
    repo.write(&format!("{ROOT}/files/ingest.md"), text);
    repo.commit("edit");
}

#[test]
fn a_clean_slice_passes_the_lint() {
    let repo = stand_up_lint();
    assert_eq!(lint(&repo, &files()), Ok(format!("{ROOT}/files: nothing flagged")));
}

#[test]
fn the_lint_flags_a_broken_link_and_skips_external_links_and_anchors() {
    let repo = stand_up_lint();
    repo.write(
        &format!("{ROOT}/files/README.md"),
        "# Intent\n\n[gone](missing.md) [web](https://x.dev) [self](#section) [ok](ingest.md) `[span](inside)`",
    );
    repo.commit("links");
    assert_eq!(
        findings(lint(&repo, &files())),
        format!("broken links (fix them - rusu cleanup mark refuses these):\n  {ROOT}/files/README.md:3  (missing.md)\n")
    );
}

#[test]
fn the_lint_flags_a_ghost_identifier_and_not_a_live_one() {
    let repo = stand_up_lint();
    rewrite_ingest(&repo, "# ingest\n\n`load_rows` calls `vanished_loader` next.");
    assert_eq!(
        findings(lint(&repo, &files())),
        format!("names with no match in the code (drift to true up):\n  {ROOT}/files/ingest.md:3  `vanished_loader`\n")
    );
}

#[test]
fn the_lint_flags_a_dead_path_span() {
    let repo = stand_up_lint();
    rewrite_ingest(&repo, "# ingest\n\nLives in `services/gone/thing.py`, next to `services/x.py`.");
    let out = findings(lint(&repo, &files()));
    assert!(out.contains("`services/gone/thing.py`"));
    assert!(!out.contains("`services/x.py`"));
}

#[test]
fn a_bare_file_stem_matches_a_tracked_file() {
    let repo = stand_up_lint();
    repo.write("services/test_pool_flags.py", "flags = 1\n");
    rewrite_ingest(&repo, "# ingest\n\n`load_rows` is pinned by `test_pool_flags`.");
    assert!(lint(&repo, &files()).is_ok());
}

#[test]
fn the_name_search_respects_the_boundary() {
    let repo = stand_up_lint();
    repo.write("legacy/old.py", "def outside_boundary_name():\n    return 1\n");
    rewrite_ingest(&repo, "# ingest\n\n`load_rows` replaced `outside_boundary_name`.");
    assert!(findings(lint(&repo, &files())).contains("`outside_boundary_name`"));
}

#[test]
fn without_a_boundary_the_name_search_skips_the_rusu_folders() {
    let repo = stand_up_lint();
    repo.write(&format!("{ROOT}/boundary.json"), "{}\n");
    repo.write("_rusu/docs/manual.md", "only_in_the_manual\n");
    repo.write("legacy/old.py", "def outside_boundary_name():\n    return 1\n");
    rewrite_ingest(&repo, "# ingest\n\n`outside_boundary_name` and `only_in_the_manual`.");
    let out = findings(lint(&repo, &files()));
    assert!(out.contains("`only_in_the_manual`"));
    assert!(!out.contains("`outside_boundary_name`"));
}

#[test]
fn a_dotted_name_passes_when_both_halves_exist() {
    let repo = stand_up_lint();
    repo.write("services/x.py", "class Loader:\n    def load_rows(self):\n        return 1\n");
    rewrite_ingest(&repo, "# ingest\n\n`Loader.load_rows` does it; `Loader.vanished_method` does not.");
    let out = findings(lint(&repo, &files()));
    assert!(out.contains("`Loader.vanished_method`"));
    assert!(!out.contains("`Loader.load_rows`"));
}

#[test]
fn fenced_blocks_are_ignored() {
    let repo = stand_up_lint();
    rewrite_ingest(&repo, "# ingest\n\n`load_rows` runs it.\n\n```\n[gone](missing.md) `phantom_call` example\n```\n");
    assert!(lint(&repo, &files()).is_ok());
}

#[test]
fn a_dead_bare_file_name_is_flagged() {
    let repo = stand_up_lint();
    rewrite_ingest(&repo, "# ingest\n\n`load_rows` lives beside `vanished.py` and `x.py`.");
    let out = findings(lint(&repo, &files()));
    assert!(out.contains("`vanished.py`"));
    assert!(!out.contains("`x.py`"));
}

#[test]
fn a_file_name_with_hyphens_is_checked_whole() {
    let repo = stand_up_lint();
    repo.write("services/set-up-pool.py", "pool = 1\n");
    rewrite_ingest(&repo, "# ingest\n\n`load_rows` runs after `set-up-pool.py` and `tear-down-pool.py`.");
    let out = findings(lint(&repo, &files()));
    assert!(out.contains("`tear-down-pool.py`"));
    assert!(!out.contains("set-up-pool.py") && !out.contains("`pool.py`"));
}

#[test]
fn the_lint_takes_one_folder() {
    let repo = stand_up_lint();
    let usage = Err(Error::Usage(rusu::plans::doc_lint::USAGE.to_string()));
    assert_eq!(repo.run(&["cleanup", "lint"]), usage);
    assert_eq!(repo.run(&["cleanup", "lint", ROOT, &files()]), usage);
}

#[test]
fn the_binary_prints_lint_findings_and_exits_with_one() {
    let repo = stand_up_lint();
    rewrite_ingest(&repo, "# ingest\n\n`load_rows` calls `vanished_loader` next.");
    let output = repo.binary("", &["cleanup", "lint", &files()]).output().unwrap();
    assert_eq!(output.status.code(), Some(1));
    assert_eq!(
        stdout(&output),
        format!("names with no match in the code (drift to true up):\n  {ROOT}/files/ingest.md:3  `vanished_loader`\n\n")
    );
}

#[test]
fn the_binary_prints_a_refusal_of_mark_on_standard_error() {
    let repo = stand_up_tree();
    let output = repo.binary("", &["cleanup", "mark", &files(), "--defer"]).output().unwrap();
    assert_eq!(output.status.code(), Some(1));
    assert_eq!(support::stderr(&output), "rusu: --defer requires --note: the deferral's reason is the part that must stay visible\n");
}
