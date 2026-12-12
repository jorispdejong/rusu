mod support;

use std::collections::BTreeSet;

use rusu::plans::history;
use rusu::plans::history_reads::first_commit_for;
use support::Repo;

fn shas(items: &[&String]) -> BTreeSet<String> {
    items.iter().map(|sha| sha.to_string()).collect()
}

#[test]
fn a_window_holds_the_commits_after_its_stamp() {
    let repo = Repo::new();
    repo.write("src/a.rs", "1");
    repo.write("src/b.rs", "1");
    let first = repo.commit("first");
    repo.write("src/a.rs", "2");
    let second = repo.commit("second");
    repo.write("src/a.rs", "3");
    repo.write("src/b.rs", "3");
    repo.commit("third");
    let windows = history::windows(&repo.root, &shas(&[&first, &second])).unwrap();
    let after_first: Vec<(String, usize)> = windows[&first].commits_for("src/a.rs").into_iter().map(|commit| (commit.subject, commit.file_count)).collect();
    assert_eq!(after_first, [("third".to_string(), 2), ("second".to_string(), 1)]);
    let after_second: Vec<String> = windows[&second].commits_for("src/a.rs").into_iter().map(|commit| commit.subject).collect();
    assert_eq!(after_second, ["third"]);
    assert_eq!(windows[&second].commits_for("src/b.rs").len(), 1);
    assert!(windows[&first].commits_for("src/other.rs").is_empty());
    assert_eq!(windows[&first].commits_for("src/a.rs")[0].sha, repo.short("HEAD"));
}

#[test]
fn a_stamp_that_names_no_commit_gets_no_window() {
    let repo = Repo::new();
    repo.write("src/a.rs", "1");
    let head = repo.commit("first");
    let absent = "0".repeat(head.len());
    let windows = history::windows(&repo.root, &shas(&[&head, &absent])).unwrap();
    assert!(windows.contains_key(&head));
    assert!(!windows.contains_key(&absent));
    assert!(history::windows(&repo.root, &BTreeSet::new()).unwrap().is_empty());
}

#[test]
fn a_rename_trail_follows_a_file_through_every_rename() {
    let repo = Repo::new();
    repo.write("src/a.rs", "some longer content that stays the same\n");
    let stamp = repo.commit("first");
    repo.rename("src/a.rs", "src/b.rs");
    repo.commit("to b");
    repo.rename("src/b.rs", "lib/c.rs");
    repo.commit("to c");
    let windows = history::windows(&repo.root, &shas(&[&stamp])).unwrap();
    let trail: Vec<(String, String)> = windows[&stamp].rename_trail("src/a.rs").unwrap().into_iter().map(|step| (step.src, step.dst)).collect();
    assert_eq!(trail, [("src/a.rs".to_string(), "src/b.rs".to_string()), ("src/b.rs".to_string(), "lib/c.rs".to_string())]);
    assert!(windows[&stamp].rename_trail("src/other.rs").unwrap().is_empty());
}

#[test]
fn a_stamp_on_a_merged_branch_leaves_out_the_commits_it_already_holds() {
    let repo = Repo::new();
    repo.write("src/a.rs", "1");
    repo.write("src/b.rs", "1");
    repo.commit("base");
    let main = repo.git(&["branch", "--show-current"]);
    repo.git(&["checkout", "--quiet", "-b", "side"]);
    repo.write("src/a.rs", "side");
    let side = repo.commit("on side");
    repo.git(&["checkout", "--quiet", &main]);
    repo.write("src/b.rs", "main");
    let on_main = repo.commit("on main");
    repo.git(&["merge", "--quiet", "--no-ff", "-m", "merge", "side"]);
    repo.write("src/a.rs", "after");
    repo.commit("after merge");
    let windows = history::windows(&repo.root, &shas(&[&side, &on_main])).unwrap();
    let for_side: Vec<String> = windows[&side].commits_for("src/a.rs").into_iter().map(|commit| commit.subject).collect();
    assert_eq!(for_side, ["after merge"]);
    let for_main: Vec<String> = windows[&on_main].commits_for("src/a.rs").into_iter().map(|commit| commit.subject).collect();
    assert_eq!(for_main, ["after merge", "on side"]);
    assert!(windows[&on_main].commits_for("src/b.rs").is_empty());
}

#[test]
fn the_first_commit_of_a_file_is_the_one_that_added_it() {
    let repo = Repo::new();
    repo.write("src/a.rs", "1");
    repo.write("src/b.rs", "1");
    repo.commit("born");
    let born = repo.short("HEAD");
    repo.write("src/a.rs", "2");
    repo.commit("later");
    let commit = first_commit_for(&repo.root, "src/a.rs").unwrap().unwrap();
    assert_eq!((commit.sha, commit.subject, commit.file_count), (born, "born".to_string(), 2));
    assert_eq!(first_commit_for(&repo.root, "src/none.rs").unwrap(), None);
}
