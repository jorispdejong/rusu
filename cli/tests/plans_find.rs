mod support;

use rusu::error::Error;
use support::{refusal, Repo};

fn planned() -> Repo {
    let repo = Repo::new();
    repo.write("_rusu/plans/files/upload.md", "# upload");
    repo.write("_rusu/plans/files/library.md", "# library");
    repo.write("_rusu/plans/files/README.md", "# readme");
    repo.write("_rusu/plans/backend/storage.md", "# storage");
    repo.write("_rusu/plans/backend/README.md", "# readme");
    repo.write(
        "_rusu/plans/files/coverage.json",
        r#"{"library.md": {"web/src/library/folders.ts": "a"}, "upload.md": {"web/src/upload/cancel.ts": "a", "web/src/upload/hooks/use-file-uploads.ts": "a"}}"#,
    );
    repo.write("_rusu/plans/backend/coverage.json", r#"{"storage.md": {"api/src/files/storage.py": "a"}}"#);
    repo.write("web/README.md", "x");
    repo.commit("init");
    repo
}

fn find(repo: &Repo, args: &[&str]) -> String {
    let mut words = vec!["plans", "find"];
    words.extend(args);
    repo.run(&words).unwrap()
}

#[test]
fn matches_a_plan_by_the_path_of_a_covered_file() {
    let out = find(&planned(), &["upload"]);
    assert!(out.contains("_rusu/plans/files/upload.md"));
    assert!(!out.contains("_rusu/plans/files/library.md"));
}

#[test]
fn prints_the_whole_text_of_a_match() {
    let out = find(&planned(), &["cancel", "upload"]);
    assert_eq!(
        out,
        "1 plan(s) match cancel upload\n\n_rusu/plans/files/upload.md  (2/2 terms, 2 file(s))\n  web/src/upload/cancel.ts\n  web/src/upload/hooks/use-file-uploads.ts\n"
    );
}

#[test]
fn ranks_a_plan_that_matches_more_terms_first() {
    let out = find(&planned(), &["upload", "cancel", "library"]);
    assert!(out.find("_rusu/plans/files/upload.md").unwrap() < out.find("_rusu/plans/files/library.md").unwrap());
}

#[test]
fn names_the_terms_a_plan_misses() {
    assert!(find(&planned(), &["upload", "nonexistent"]).contains("missing nonexistent"));
}

#[test]
fn searches_every_folder_of_the_tree() {
    assert!(find(&planned(), &["storage"]).contains("_rusu/plans/backend/storage.md"));
}

#[test]
fn searches_one_folder_with_under() {
    let repo = planned();
    let out = find(&repo, &["storage", "--under", "_rusu/plans/files"]);
    assert!(!out.contains("_rusu/plans/backend/storage.md"));
    assert!(out.contains("no plans cover"));
    assert!(find(&repo, &["storage", "--under=_rusu/plans/backend"]).contains("_rusu/plans/backend/storage.md"));
}

#[test]
fn refuses_a_folder_outside_the_plan_tree_and_a_folder_that_is_absent() {
    let repo = planned();
    assert_eq!(refusal(repo.run(&["plans", "find", "storage", "--under", "web"])), "web is not inside the plan tree (_rusu/plans/)");
    assert_eq!(
        refusal(repo.run(&["plans", "find", "storage", "--under", "_rusu/plans/absent"])),
        "folder not found: _rusu/plans/absent"
    );
}

#[test]
fn reports_no_match_without_failing() {
    assert_eq!(find(&planned(), &["zzznomatch"]), "no plans cover files matching: zzznomatch");
}

#[test]
fn ignores_the_case_of_a_term() {
    assert!(find(&planned(), &["UPLOAD"]).contains("_rusu/plans/files/upload.md"));
}

#[test]
fn prints_no_more_plans_than_the_limit() {
    let out = find(&planned(), &["src", "--limit", "1"]);
    assert_eq!(out.lines().filter(|line| line.starts_with("_rusu/plans/")).count(), 1);
    assert!(out.contains("3 plan(s) match src (showing top 1)"));
}

#[test]
fn prints_eight_files_of_a_plan_and_counts_the_rest() {
    let repo = Repo::new();
    let files: Vec<String> = (0..11).map(|number| format!("\"src/file{number:02}.rs\": \"a\"")).collect();
    repo.write("_rusu/plans/p.md", "# p");
    repo.write("_rusu/plans/coverage.json", &format!("{{\"p.md\": {{{}}}}}", files.join(", ")));
    let out = find(&repo, &["file"]);
    assert!(out.contains("  src/file07.rs\n  ... 3 more\n"));
    assert!(!out.contains("src/file08.rs"));
}

#[test]
fn skips_a_coverage_key_that_holds_no_files_and_refuses_a_broken_file() {
    let repo = Repo::new();
    repo.write("_rusu/plans/coverage.json", r#"{"p.md": "text", "q.md": {"src/a.rs": "a"}}"#);
    assert!(find(&repo, &["src"]).contains("_rusu/plans/q.md"));
    repo.write("_rusu/plans/coverage.json", "{broken");
    assert!(refusal(repo.run(&["plans", "find", "src"])).contains("coverage.json is not valid JSON"));
    repo.write("_rusu/plans/coverage.json", "[]");
    assert!(refusal(repo.run(&["plans", "find", "src"])).ends_with("coverage.json is not a JSON object (coverage)"));
}

#[test]
fn needs_a_term_and_a_whole_number_as_limit() {
    let repo = planned();
    let usage = Err(Error::Usage(rusu::plans::find::USAGE.to_string()));
    assert_eq!(repo.run(&["plans", "find"]), usage);
    assert_eq!(repo.run(&["plans", "find", "src", "--limit", "many"]), usage);
    assert_eq!(repo.run(&["plans", "find", "src", "--other"]), usage);
    assert_eq!(repo.run(&["plans", "find", "--help"]), Ok(rusu::plans::find::USAGE.to_string()));
    assert_eq!(repo.run(&["plans"]), Err(Error::Usage(rusu::plans::PLANS_USAGE.to_string())));
    assert_eq!(repo.run(&["plans", "--help"]), Ok(rusu::plans::PLANS_USAGE.to_string()));
}

#[test]
fn refuses_a_folder_that_is_no_git_repository() {
    let repo = Repo::new();
    assert_eq!(refusal(support::run_in(&repo.base, &["plans", "find", "src"])), "not inside a git repository");
}
