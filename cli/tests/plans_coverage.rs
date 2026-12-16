mod support;

use rusu::error::Error;
use rusu::plans::json::{self, Value};
use support::{object, refusal, stderr, stdout, Repo};

const PLAN: &str = "_rusu/plans/plan-a/p.md";
const FOLDER: &str = "_rusu/plans/plan-a";

fn run(repo: &Repo, args: &[&str]) -> Result<String, Error> {
    repo.run(args)
}

fn add(repo: &Repo, args: &[&str]) -> Result<String, Error> {
    let mut words = vec!["coverage", "add"];
    words.extend(args);
    run(repo, &words)
}

fn remove(repo: &Repo, args: &[&str]) -> Result<String, Error> {
    let mut words = vec!["coverage", "remove"];
    words.extend(args);
    run(repo, &words)
}

fn boundary(repo: &Repo, args: &[&str]) -> Result<String, Error> {
    let mut words = vec!["boundary", "set"];
    words.extend(args);
    run(repo, &words)
}

fn stamps(entries: &[(&str, &str)]) -> Value {
    Value::Object(entries.iter().map(|(file, sha)| (file.to_string(), json::text(sha))).collect())
}

fn list(items: &[&str]) -> Value {
    Value::List(items.iter().map(|item| json::text(item)).collect())
}

fn covered_files(repo: &Repo, md: &str) -> Vec<String> {
    repo.coverage(FOLDER)
        .and_then(|coverage| coverage.get(md).and_then(Value::as_object).map(|files| files.iter().map(|(file, _)| file.clone()).collect()))
        .unwrap_or_default()
}

fn stamp(repo: &Repo, md: &str, file: &str) -> String {
    repo.coverage(FOLDER).unwrap().get(md).unwrap().get(file).unwrap().as_text().unwrap().to_string()
}

fn planned() -> Repo {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.write("src/b.py", "b");
    repo.write(PLAN, "# p");
    repo.write("_rusu/plans/plan-a/q.md", "# q");
    repo.write("_rusu/plans/plan-a/README.md", "# readme");
    repo.commit("init");
    boundary(&repo, &["--include", "src"]).unwrap();
    repo
}

fn covered() -> Repo {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.write("src/sub/b.py", "b");
    repo.write(PLAN, "# p");
    repo.write("_rusu/plans/plan-a/q.md", "# q");
    repo.commit("init");
    boundary(&repo, &["--include", "src"]).unwrap();
    add(&repo, &[PLAN, "src/a.py", "src/sub/b.py"]).unwrap();
    repo
}

fn bare_plan() -> Repo {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.write(PLAN, "# p");
    repo.commit("init tree");
    repo
}

#[test]
fn add_stamps_the_file_at_head() {
    let repo = planned();
    let head = repo.head();
    add(&repo, &[PLAN, "src/a.py"]).unwrap();
    assert_eq!(repo.coverage(FOLDER), Some(object(&[("p.md", stamps(&[("src/a.py", &head)]))])));
}

#[test]
fn add_prints_the_count_the_short_stamp_and_the_commands_that_commit_it() {
    let repo = planned();
    let head = repo.head();
    let out = add(&repo, &[PLAN, "src/a.py"]).unwrap();
    assert_eq!(
        out,
        format!(
            "covered 1 file(s) under p.md -> _rusu/plans/plan-a/coverage.json @ {}\nnext, from {}:\n  git add _rusu/plans/plan-a/coverage.json\n  git commit -m 'Stamp coverage' -- _rusu/plans/plan-a/coverage.json",
            &head[..8],
            repo.root.display()
        )
    );
}

#[test]
fn add_writes_the_file_sorted_with_an_indent_of_two_and_a_line_feed() {
    let repo = planned();
    let head = repo.head();
    add(&repo, &[PLAN, "src/b.py"]).unwrap();
    add(&repo, &["_rusu/plans/plan-a/q.md", "src/b.py", "src/a.py"]).unwrap();
    assert_eq!(
        repo.read("_rusu/plans/plan-a/coverage.json").unwrap(),
        format!("{{\n  \"p.md\": {{\n    \"src/b.py\": \"{head}\"\n  }},\n  \"q.md\": {{\n    \"src/a.py\": \"{head}\",\n    \"src/b.py\": \"{head}\"\n  }}\n}}\n")
    );
    assert!(!repo.path("_rusu/plans/plan-a/coverage.json.tmp").exists());
}

#[test]
fn add_expands_a_folder_to_its_tracked_files() {
    let repo = planned();
    let head = repo.head();
    add(&repo, &[PLAN, "src"]).unwrap();
    assert_eq!(repo.coverage(FOLDER).unwrap().get("p.md"), Some(&stamps(&[("src/a.py", &head), ("src/b.py", &head)])));
}

#[test]
fn add_merges_and_does_not_replace() {
    let repo = planned();
    add(&repo, &[PLAN, "src/a.py"]).unwrap();
    add(&repo, &[PLAN, "src/b.py"]).unwrap();
    assert_eq!(covered_files(&repo, "p.md"), ["src/a.py", "src/b.py"]);
}

#[test]
fn add_again_restamps_only_the_named_file() {
    let repo = planned();
    add(&repo, &[PLAN, "src/a.py", "src/b.py"]).unwrap();
    let first = stamp(&repo, "p.md", "src/a.py");
    repo.write("src/a.py", "a2");
    let new_head = repo.commit("edit a");
    add(&repo, &[PLAN, "src/a.py"]).unwrap();
    assert_eq!(stamp(&repo, "p.md", "src/a.py"), new_head);
    assert_ne!(new_head, first);
    assert_eq!(stamp(&repo, "p.md", "src/b.py"), first);
}

#[test]
fn add_lets_two_plans_cover_one_file() {
    let repo = planned();
    add(&repo, &[PLAN, "src/a.py"]).unwrap();
    add(&repo, &["_rusu/plans/plan-a/q.md", "src/a.py"]).unwrap();
    assert_eq!(covered_files(&repo, "p.md"), ["src/a.py"]);
    assert_eq!(covered_files(&repo, "q.md"), ["src/a.py"]);
}

#[test]
fn add_refuses_an_untracked_file() {
    let repo = planned();
    repo.write("src/new.py", "new");
    let message = refusal(add(&repo, &[PLAN, "src/new.py"]));
    assert_eq!(message, "these files are not git-tracked; commit them first, then cover them:\n  src/new.py");
    assert_eq!(repo.coverage(FOLDER), None);
}

#[test]
fn add_refuses_an_untracked_file_inside_a_folder() {
    let repo = planned();
    repo.write("src/new.py", "new");
    let message = refusal(add(&repo, &[PLAN, "src"]));
    assert!(message.contains("not git-tracked") && message.contains("src/new.py"));
    assert_eq!(repo.coverage(FOLDER), None);
}

#[test]
fn add_refuses_an_ignored_file_named_on_its_own() {
    let repo = planned();
    repo.write(".gitignore", "*.log\n");
    repo.commit("ignore logs");
    repo.write("src/trace.log", "x");
    let message = refusal(add(&repo, &[PLAN, "src/trace.log"]));
    assert!(message.contains("not git-tracked") && message.contains("src/trace.log"));
    assert_eq!(repo.coverage(FOLDER), None);
}

fn with_a_tracked_file_git_ignores() -> Repo {
    let repo = planned();
    repo.write("src/made.gen", "x");
    repo.commit("add a generated file");
    repo.write(".gitignore", "*.gen\n");
    repo.commit("ignore generated files");
    repo
}

#[test]
fn add_refuses_a_tracked_file_that_git_ignores() {
    let repo = with_a_tracked_file_git_ignores();
    let message = refusal(add(&repo, &[PLAN, "src/made.gen", "src/a.py"]));
    assert!(message.contains("git ignores these files") && message.contains("src/made.gen") && !message.contains("src/a.py"));
    assert_eq!(repo.coverage(FOLDER), None);
}

#[test]
fn add_of_a_folder_leaves_out_a_tracked_file_that_git_ignores() {
    let repo = with_a_tracked_file_git_ignores();
    add(&repo, &[PLAN, "src"]).unwrap();
    assert_eq!(covered_files(&repo, "p.md"), vec!["src/a.py", "src/b.py"]);
}

#[test]
fn add_refuses_a_file_with_uncommitted_changes() {
    let repo = planned();
    repo.write("src/a.py", "a2");
    let message = refusal(add(&repo, &[PLAN, "src/a.py"]));
    assert!(message.contains("uncommitted changes") && message.ends_with("Commit first, then stamp:\n  src/a.py"));
    assert_eq!(repo.coverage(FOLDER), None);
}

#[test]
fn add_refuses_every_file_when_one_has_uncommitted_changes() {
    let repo = planned();
    repo.write("src/a.py", "a2");
    refusal(add(&repo, &[PLAN, "src/a.py", "src/b.py"]));
    assert_eq!(repo.coverage(FOLDER), None);
}

#[test]
fn add_refuses_a_file_outside_the_boundary_and_names_the_command_that_widens_it() {
    let repo = planned();
    repo.write("other/x.py", "x");
    repo.commit("add other");
    let message = refusal(add(&repo, &[PLAN, "other/x.py"]));
    assert!(message.contains("outside the boundary"));
    assert!(message.ends_with("retry:\n  other/x.py\n\n  rusu boundary set --include other/x.py"));
    assert_eq!(repo.coverage(FOLDER), None);
}

#[test]
fn add_refuses_every_file_when_one_is_outside_the_boundary() {
    let repo = planned();
    repo.write("other/x.py", "x");
    repo.commit("add other");
    refusal(add(&repo, &[PLAN, "src/a.py", "other/x.py"]));
    assert_eq!(repo.coverage(FOLDER), None);
}

#[test]
fn add_refuses_an_excluded_file_without_offering_to_include_it() {
    let repo = planned();
    repo.write("src/legacy/old.py", "o");
    repo.commit("add legacy");
    boundary(&repo, &["--exclude", "src/legacy"]).unwrap();
    let message = refusal(add(&repo, &[PLAN, "src/legacy/old.py"]));
    assert!(message.contains("outside the boundary") && message.contains("src/legacy/old.py"));
    assert!(!message.contains("--include"));
}

#[test]
fn add_refuses_a_readme() {
    let repo = planned();
    assert!(refusal(add(&repo, &["_rusu/plans/plan-a/README.md", "src/a.py"])).contains("README.md covers no code"));
}

#[test]
fn add_refuses_a_path_in_the_plan_tree() {
    let repo = planned();
    assert!(refusal(add(&repo, &[PLAN, "_rusu/plans/plan-a/q.md"])).contains("inside the Rusu folder"));
}

#[test]
fn add_refuses_a_supporting_doc_of_a_plan() {
    let repo = planned();
    repo.write("_rusu/plans/plan-a/_docs/ui.md", "# ui rules");
    repo.commit("add supporting docs");
    assert!(refusal(add(&repo, &[PLAN, "_rusu/plans/plan-a/_docs/ui.md"])).contains("inside the Rusu folder"));
}

#[test]
fn add_refuses_a_path_elsewhere_in_the_rusu_folder() {
    let repo = planned();
    repo.write("_rusu/PROJECT.md", "# project");
    repo.commit("add the project manual");
    assert!(refusal(add(&repo, &[PLAN, "_rusu/PROJECT.md"])).contains("inside the Rusu folder"));
}

#[test]
fn add_refuses_a_path_that_exists_nowhere() {
    let repo = planned();
    assert_eq!(refusal(add(&repo, &[PLAN, "src/ghost.py"])), "path resolves to nothing on disk: src/ghost.py");
}

#[test]
fn add_refuses_a_plan_that_exists_nowhere() {
    let repo = planned();
    assert!(refusal(add(&repo, &["_rusu/plans/plan-a/ghost.md", "src/a.py"])).contains("not found"));
}

#[test]
fn add_without_a_boundary_writes_an_empty_one_and_refuses_with_the_command() {
    let repo = bare_plan();
    let message = refusal(add(&repo, &[PLAN, "src/a.py"]));
    assert!(message.contains("outside the boundary"));
    assert!(message.contains("rusu boundary set --include src/a.py"));
    assert_eq!(repo.boundary(), Some(object(&[("include", list(&[])), ("exclude", list(&[]))])));
    assert_eq!(repo.coverage(FOLDER), None);
}

#[test]
fn add_succeeds_once_the_boundary_is_set() {
    let repo = bare_plan();
    boundary(&repo, &["--include", "src"]).unwrap();
    add(&repo, &[PLAN, "src/a.py"]).unwrap();
    assert_eq!(covered_files(&repo, "p.md"), ["src/a.py"]);
}

#[test]
fn add_stamps_every_named_path_in_one_call() {
    let repo = planned();
    let names: Vec<String> = (0..19).map(|index| format!("src/batch/f{index:02}.py")).collect();
    for name in &names {
        repo.write(name, name);
    }
    repo.commit("batch");
    let mut args = vec![PLAN];
    args.extend(names.iter().map(String::as_str));
    assert!(add(&repo, &args).unwrap().starts_with("covered 19 file(s)"));
    assert_eq!(covered_files(&repo, "p.md"), names);
}

#[test]
fn add_refuses_a_path_that_holds_no_file_git_knows() {
    let repo = planned();
    repo.write(".gitignore", "ignored/\n");
    repo.write("src/ignored/x.py", "x");
    repo.commit("ignore a folder");
    let message = refusal(add(&repo, &[PLAN, "src/a.py", "src/ignored"]));
    assert!(message.contains("stamps nothing") && message.ends_with("\n  src/ignored"));
    assert_eq!(repo.coverage(FOLDER), None);
}

#[test]
fn add_refuses_while_the_coverage_holds_the_key_of_a_deleted_plan() {
    let repo = planned();
    add(&repo, &["_rusu/plans/plan-a/q.md", "src/b.py"]).unwrap();
    repo.remove("_rusu/plans/plan-a/q.md");
    repo.commit("re-carve q away");
    let message = refusal(add(&repo, &[PLAN, "src/a.py"]));
    assert!(message.starts_with("_rusu/plans/plan-a/coverage.json holds a coverage key for a plan .md that no longer exists"));
    assert!(message.ends_with("retry:\n  _rusu/plans/plan-a/q.md\n\n  rusu coverage remove _rusu/plans/plan-a/q.md"));
    assert_eq!(covered_files(&repo, "p.md"), Vec::<String>::new());
}

#[test]
fn add_refuses_a_key_that_is_no_map_of_files() {
    let repo = planned();
    repo.write("_rusu/plans/plan-a/coverage.json", r#"{"p.md": ["src/a.py"]}"#);
    repo.commit("break the coverage");
    assert!(refusal(add(&repo, &[PLAN, "src/a.py"])).ends_with("coverage.json: key p.md is not a file->sha object"));
}

#[test]
fn add_refuses_a_coverage_file_that_is_not_json() {
    let repo = planned();
    repo.write("_rusu/plans/plan-a/coverage.json", "{");
    repo.commit("break the coverage");
    assert!(refusal(add(&repo, &[PLAN, "src/a.py"])).contains("coverage.json is not valid JSON"));
}

#[test]
fn add_keeps_the_text_outside_ascii_as_it_is() {
    let repo = planned();
    repo.write("src/naïve.py", "n");
    repo.commit("add a name outside ascii");
    add(&repo, &[PLAN, "src/naïve.py"]).unwrap();
    assert!(repo.read("_rusu/plans/plan-a/coverage.json").unwrap().contains("\"src/naïve.py\""));
}

#[test]
fn add_asks_for_a_plan_and_a_path() {
    let repo = planned();
    assert!(matches!(add(&repo, &[]), Err(Error::Usage(_))));
    assert!(matches!(add(&repo, &[PLAN]), Err(Error::Usage(_))));
    assert!(matches!(add(&repo, &[PLAN, "--other", "src/a.py"]), Err(Error::Usage(_))));
}

#[test]
fn add_reads_a_path_from_the_root_when_run_from_a_folder_below_it() {
    let repo = planned();
    repo.write("_rusu/_scripts/placeholder", "x");
    let head = repo.head();
    repo.run_from("_rusu/_scripts", &["coverage", "add", PLAN, "src/a.py"]).unwrap();
    assert_eq!(repo.coverage(FOLDER), Some(object(&[("p.md", stamps(&[("src/a.py", &head)]))])));
}

#[test]
fn add_takes_absolute_paths() {
    let repo = planned();
    repo.write("_rusu/_scripts/placeholder", "x");
    let head = repo.head();
    let md = repo.path(PLAN).display().to_string();
    let source = repo.path("src/a.py").display().to_string();
    repo.run_from("_rusu/_scripts", &["coverage", "add", &md, &source]).unwrap();
    assert_eq!(repo.coverage(FOLDER), Some(object(&[("p.md", stamps(&[("src/a.py", &head)]))])));
}

#[test]
fn add_refuses_a_path_that_names_two_different_files() {
    let repo = planned();
    repo.write("_rusu/_scripts/src/a.py", "different");
    assert!(refusal(repo.run_from("_rusu/_scripts", &["coverage", "add", PLAN, "src/a.py"])).starts_with("ambiguous path 'src/a.py'"));
}

#[test]
fn remove_drops_one_file() {
    let repo = covered();
    let sha = stamp(&repo, "p.md", "src/sub/b.py");
    remove(&repo, &[PLAN, "src/a.py"]).unwrap();
    assert_eq!(repo.coverage(FOLDER), Some(object(&[("p.md", stamps(&[("src/sub/b.py", &sha)]))])));
}

#[test]
fn remove_prints_the_count_and_the_commands_that_commit_it() {
    let repo = covered();
    assert_eq!(
        remove(&repo, &[PLAN, "src/a.py"]).unwrap(),
        format!(
            "dropped 1 file(s) from p.md -> _rusu/plans/plan-a/coverage.json\nnext, from {}:\n  git add _rusu/plans/plan-a/coverage.json\n  git commit -m 'Stamp coverage' -- _rusu/plans/plan-a/coverage.json",
            repo.root.display()
        )
    );
}

#[test]
fn remove_drops_every_file_under_a_folder() {
    let repo = covered();
    remove(&repo, &[PLAN, "src/sub"]).unwrap();
    assert_eq!(covered_files(&repo, "p.md"), ["src/a.py"]);
}

#[test]
fn remove_drops_the_key_with_its_last_file() {
    let repo = covered();
    remove(&repo, &[PLAN, "src/a.py", "src/sub/b.py"]).unwrap();
    assert_eq!(repo.coverage(FOLDER), Some(object(&[])));
    assert_eq!(repo.read("_rusu/plans/plan-a/coverage.json").unwrap(), "{}\n");
}

#[test]
fn remove_refuses_a_plan_that_covers_nothing() {
    let repo = covered();
    assert_eq!(
        refusal(remove(&repo, &["_rusu/plans/plan-a/q.md", "src/a.py"])),
        "q.md covers nothing in _rusu/plans/plan-a/coverage.json; nothing to remove (wrong .md, or these paths were never added)"
    );
}

#[test]
fn remove_refuses_a_path_the_plan_does_not_cover() {
    let repo = covered();
    repo.write("src/c.py", "c");
    repo.commit("add c");
    assert_eq!(
        refusal(remove(&repo, &[PLAN, "src/c.py"])),
        "these paths cover nothing under p.md; nothing was dropped (the remove is all-or-nothing):\n  src/c.py\n(wrong .md, or a path that was never added)"
    );
}

#[test]
fn remove_drops_nothing_when_one_path_is_not_covered() {
    let repo = covered();
    let message = refusal(remove(&repo, &[PLAN, "src/a.py", "src/typo.py"]));
    assert!(message.contains("src/typo.py") && !message.contains("src/a.py"));
    assert_eq!(covered_files(&repo, "p.md"), vec!["src/a.py", "src/sub/b.py"]);
}

#[test]
fn remove_refuses_a_readme() {
    let repo = covered();
    repo.write("_rusu/plans/plan-a/README.md", "# r");
    repo.commit("add readme");
    assert!(refusal(remove(&repo, &["_rusu/plans/plan-a/README.md", "src/a.py"])).contains("README.md covers no code"));
}

#[test]
fn remove_drops_the_whole_key_of_a_deleted_plan() {
    let repo = covered();
    repo.remove(PLAN);
    repo.commit("drop plan p");
    assert!(remove(&repo, &[PLAN])
        .unwrap()
        .starts_with("dropped the orphaned coverage key for the deleted p.md -> _rusu/plans/plan-a/coverage.json\nnext, from "));
    assert_eq!(repo.coverage(FOLDER), Some(object(&[])));
}

#[test]
fn remove_refuses_paths_for_a_deleted_plan() {
    let repo = covered();
    repo.remove(PLAN);
    repo.commit("drop plan p");
    assert!(refusal(remove(&repo, &[PLAN, "src/a.py"])).contains("no longer exists on disk"));
    assert_eq!(covered_files(&repo, "p.md").len(), 2);
}

#[test]
fn remove_refuses_a_missing_plan_without_a_key() {
    let repo = covered();
    assert!(refusal(remove(&repo, &["_rusu/plans/plan-a/ghost.md"])).contains("covers nothing"));
}

#[test]
fn remove_refuses_a_plan_that_exists_without_paths() {
    let repo = covered();
    assert!(refusal(remove(&repo, &[PLAN])).contains("per-path"));
    assert_eq!(covered_files(&repo, "p.md").len(), 2);
}

#[test]
fn remove_reads_a_deleted_plan_against_the_folder_it_runs_from() {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.write(PLAN, "# p");
    repo.write("_rusu/_scripts/placeholder", "x");
    repo.commit("init");
    boundary(&repo, &["--include", "src"]).unwrap();
    add(&repo, &[PLAN, "src/a.py"]).unwrap();
    std::fs::remove_file(repo.path(PLAN)).unwrap();
    repo.run_from("_rusu/_scripts", &["coverage", "remove", "../plans/plan-a/p.md"]).unwrap();
    assert_eq!(repo.coverage(FOLDER), Some(object(&[])));
}

#[test]
fn remove_asks_for_a_plan() {
    let repo = covered();
    assert!(matches!(remove(&repo, &[]), Err(Error::Usage(_))));
}

#[test]
fn boundary_include_writes_the_boundary() {
    let repo = bare_plan();
    assert_eq!(boundary(&repo, &["--include", "src"]).unwrap(), "boundary: 1 include, 0 exclude -> _rusu/plans/boundary.json");
    assert_eq!(repo.boundary(), Some(object(&[("include", list(&["src"])), ("exclude", list(&[]))])));
}

#[test]
fn boundary_takes_an_include_and_an_exclude() {
    let repo = bare_plan();
    repo.write("src/legacy/old.py", "o");
    repo.commit("add legacy");
    boundary(&repo, &["--include", "src", "--exclude=src/legacy"]).unwrap();
    assert_eq!(repo.boundary(), Some(object(&[("include", list(&["src"])), ("exclude", list(&["src/legacy"]))])));
}

#[test]
fn boundary_refuses_an_exclude_under_no_include() {
    let repo = bare_plan();
    repo.write("other/x.py", "x");
    repo.commit("add other");
    assert_eq!(
        refusal(boundary(&repo, &["--include", "src", "--exclude", "other"])),
        "these excludes fall under no include (they carve nothing):\n  other"
    );
    assert_eq!(repo.boundary(), None);
}

#[test]
fn boundary_drops_an_include() {
    let repo = bare_plan();
    repo.write("pkg/y.py", "y");
    repo.commit("add pkg");
    boundary(&repo, &["--include", "src", "--include", "pkg"]).unwrap();
    boundary(&repo, &["--remove-include", "pkg"]).unwrap();
    assert_eq!(repo.boundary().unwrap().get("include"), Some(&list(&["src"])));
}

#[test]
fn boundary_drops_an_entry_named_as_stored_or_by_its_path() {
    let repo = bare_plan();
    repo.write("pkg/y.py", "y");
    repo.write("lib/z.py", "z");
    repo.commit("add pkg and lib");
    boundary(&repo, &["--include", "src", "--include", "pkg", "--include", "lib"]).unwrap();
    std::fs::remove_dir_all(repo.path("pkg")).unwrap();
    repo.run_from("src", &["boundary", "set", "--remove-include", "./pkg/", "--remove-include", "../lib"]).unwrap();
    assert_eq!(repo.boundary().unwrap().get("include"), Some(&list(&["src"])));
}

#[test]
fn boundary_refuses_to_drop_an_include_it_does_not_hold() {
    let repo = bare_plan();
    boundary(&repo, &["--include", "src"]).unwrap();
    assert_eq!(
        refusal(boundary(&repo, &["--remove-include", "src/nope"])),
        "include entry not currently stored (nothing removed): src/nope"
    );
    assert_eq!(repo.boundary().unwrap().get("include"), Some(&list(&["src"])));
}

#[test]
fn boundary_refuses_to_drop_an_exclude_it_does_not_hold() {
    let repo = bare_plan();
    boundary(&repo, &["--include", "src"]).unwrap();
    assert!(refusal(boundary(&repo, &["--remove-exclude", "src/whatever"])).contains("not currently stored"));
}

#[test]
fn boundary_refuses_a_path_in_the_plan_tree() {
    let repo = bare_plan();
    assert!(refusal(boundary(&repo, &["--include", "_rusu/plans/plan-a"])).contains("inside the Rusu folder"));
}

#[test]
fn boundary_refuses_a_path_elsewhere_in_the_rusu_folder() {
    let repo = bare_plan();
    repo.write("_rusu/conventions/python.md", "# python");
    repo.commit("add a convention");
    assert!(refusal(boundary(&repo, &["--include", "_rusu/conventions"])).contains("inside the Rusu folder"));
}

#[test]
fn boundary_refuses_a_path_that_exists_nowhere() {
    let repo = bare_plan();
    assert_eq!(refusal(boundary(&repo, &["--include", "ghost"])), "path not found: ghost");
}

#[test]
fn boundary_refuses_a_path_outside_the_repository() {
    let repo = bare_plan();
    let outside = repo.base.display().to_string();
    assert_eq!(refusal(boundary(&repo, &["--include", &outside])), format!("path is outside the repository: {outside}"));
}

#[test]
fn boundary_refuses_to_do_nothing() {
    let repo = bare_plan();
    assert_eq!(refusal(boundary(&repo, &[])), "nothing to do; pass --include/--exclude or a remove flag");
}

#[test]
fn boundary_refuses_a_repository_without_a_plan_tree() {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    assert_eq!(refusal(boundary(&repo, &["--include", "src"])), "no plan tree at _rusu/plans/");
}

#[test]
fn boundary_refuses_a_word_that_is_no_flag() {
    let repo = bare_plan();
    assert!(matches!(boundary(&repo, &["src"]), Err(Error::Usage(_))));
    assert!(matches!(boundary(&repo, &["--include"]), Err(Error::Usage(_))));
}

#[test]
fn the_binary_prints_a_refusal_with_its_prefix_and_exits_with_one() {
    let repo = planned();
    let output = repo.binary("", &["coverage", "add", PLAN, "src/ghost.py"]).output().unwrap();
    assert_eq!(output.status.code(), Some(1));
    assert_eq!(stdout(&output), "");
    assert_eq!(stderr(&output), "rusu: path resolves to nothing on disk: src/ghost.py\n");
}

#[test]
fn the_binary_prints_the_stamp_and_exits_with_zero() {
    let repo = planned();
    let output = repo.binary("src", &["coverage", "add", "../_rusu/plans/plan-a/p.md", "a.py"]).output().unwrap();
    assert_eq!(output.status.code(), Some(0));
    assert!(stdout(&output).starts_with("covered 1 file(s) under p.md"));
    assert!(stdout(&output).ends_with("-- _rusu/plans/plan-a/coverage.json\n"));
}

#[test]
fn add_of_a_folder_leaves_out_the_files_of_the_rusu_folder() {
    let repo = planned();
    boundary(&repo, &["--include", "."]).unwrap();
    repo.commit("boundary");
    add(&repo, &[PLAN, "."]).unwrap();
    assert_eq!(covered_files(&repo, "p.md"), ["src/a.py", "src/b.py"]);
}

#[test]
fn add_of_a_folder_that_holds_only_the_rusu_folder_covers_nothing() {
    let repo = Repo::new();
    repo.write(PLAN, "# p");
    repo.commit("init");
    boundary(&repo, &["--include", "."]).unwrap();
    assert!(refusal(add(&repo, &[PLAN, "."])).starts_with("these paths hold no file git knows about"));
    assert_eq!(repo.coverage(FOLDER), None);
}

#[test]
fn add_names_the_exclude_to_remove_for_a_file_an_exclude_covers() {
    let repo = planned();
    repo.write("src/vendor/v.py", "v");
    repo.write("other/x.py", "x");
    repo.commit("more");
    boundary(&repo, &["--exclude", "src/vendor"]).unwrap();
    let message = refusal(add(&repo, &[PLAN, "src/vendor/v.py"]));
    assert!(message.ends_with("retry:\n  src/vendor/v.py\n\n  rusu boundary set --remove-exclude src/vendor"), "{message}");
    let message = refusal(add(&repo, &[PLAN, "src/vendor/v.py", "other/x.py"]));
    assert!(message.ends_with("\n\n  rusu boundary set --include other/x.py --remove-exclude src/vendor"), "{message}");
}
