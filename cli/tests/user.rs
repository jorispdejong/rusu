mod support;

use std::path::{Path, PathBuf};

use rusu::error::Error;
use rusu::user;
use support::{stdout, Repo};

const RECORD: &str = "source = \"https://example.com/rusu\"\nversion = \"0.1.0\"\n";

fn project() -> Repo {
    let repo = Repo::new();
    repo.write(rusu::record::RECORD_PATH, RECORD);
    repo.write(user::GUIDE, "the guide\n");
    repo.write("_rusu/.gitignore", include_str!("../../engine/root/_rusu/.gitignore"));
    repo.commit("rusu");
    repo
}

fn worktree(repo: &Repo) -> PathBuf {
    let path = repo.base.join("worktree");
    repo.git(&["worktree", "add", "--quiet", &path.display().to_string()]);
    path
}

fn init(project: &Path) -> Result<String, Error> {
    rusu::init::execute(project, "an address nobody reads", None)
}

#[test]
fn a_command_on_the_plans_reports_a_user_who_is_not_set_up() {
    let repo = project();
    repo.write("src/a.rs", "code\n");
    let run = |args: &[&str]| stdout(&repo.binary("src", args).output().unwrap());
    let notice = user::notice(&repo.root).unwrap();
    assert!(notice.starts_with("this user is not set up yet: run `rusu init`"), "{notice}");
    assert!(run(&["plans", "find", "a"]).ends_with(&format!("{notice}\n")));
    assert!(run(&["drift", "check"]).ends_with(&format!("{notice}\n")));
    assert!(!run(&["plans", "find", "--help"]).contains("not set up"));
    repo.write("_rusu/USER.md", "me\n");
    assert!(!run(&["plans", "find", "a"]).contains("not set up"));
}

#[test]
fn findings_carry_the_notice_and_other_errors_do_not() {
    let repo = project();
    let found = user::with_notice(Err(Error::Findings("drift".to_string())), &repo.root);
    assert_eq!(found, Err(Error::Findings(format!("drift\n\n{}", user::notice(&repo.root).unwrap()))));
    let refused = user::with_notice(Err(Error::Refused("no".to_string())), &repo.root);
    assert_eq!(refused, Err(Error::Refused("no".to_string())));
}

#[test]
fn a_project_without_the_guide_reports_nothing() {
    let repo = project();
    repo.remove(user::GUIDE);
    assert_eq!(user::notice(&repo.root), None);
    assert_eq!(init(&repo.root), Err(Error::Installed("0.1.0".to_string())));
}

#[test]
fn init_installs_the_hook_and_leads_to_the_guide() {
    let repo = project();
    let out = init(&repo.root).unwrap();
    assert!(out.ends_with("\nthis user is not set up yet: read _rusu/docs/SET_UP_USER.md and follow it"), "{out}");
    assert_eq!(repo.read(".git/hooks/post-commit").unwrap(), rusu::hooks::install::POST_COMMIT);
    repo.write("_rusu/USER.md", "me\n");
    assert_eq!(init(&repo.root), Err(Error::Installed("0.1.0".to_string())));
}

#[test]
fn a_hook_of_the_project_is_named_and_does_not_stop_the_setup() {
    let repo = project();
    repo.write(".git/hooks/post-commit", "own\n");
    let out = init(&repo.root).unwrap();
    assert!(out.contains("a different post-commit hook") && out.contains("SET_UP_USER.md"), "{out}");
    assert_eq!(repo.read(".git/hooks/post-commit").unwrap(), "own\n");
}

#[test]
fn an_open_setup_of_the_project_also_sets_up_a_second_user() {
    let repo = project();
    repo.write("_rusu/.init/progress.md", "## Parts\n\n- [ ] The stack\n");
    let out = init(&repo.root).unwrap();
    assert_eq!(user::notice(&repo.root), None);
    assert!(out.contains("  The stack\n") && out.contains("SET_UP_USER.md"), "{out}");
    repo.write("_rusu/USER.md", "me\n");
    assert!(!init(&repo.root).unwrap().contains("SET_UP_USER.md"));
}

#[test]
fn a_worktree_links_the_user_of_the_main_checkout() {
    let repo = project();
    repo.write("_rusu/USER.md", "me\n");
    let tree = worktree(&repo);
    assert!(user::notice(&tree).unwrap().starts_with("this worktree has no _rusu/USER.md yet"));
    assert!(init(&tree).unwrap().contains("\nlinked _rusu/USER.md"));
    assert_eq!(user::notice(&tree), None);
    std::fs::write(tree.join("_rusu/USER.md"), "changed\n").unwrap();
    std::fs::write(tree.join("_rusu/user/detail.md"), "detail\n").unwrap();
    assert_eq!(repo.read("_rusu/USER.md").unwrap(), "changed\n");
    assert_eq!(repo.read("_rusu/user/detail.md").unwrap(), "detail\n");
    assert_eq!(support::git_in(&tree, &["status", "--porcelain"]), "");
    repo.git(&["worktree", "remove", &tree.display().to_string()]);
    assert_eq!(repo.read("_rusu/user/detail.md").unwrap(), "detail\n");
}

#[test]
fn a_worktree_sends_a_new_user_to_the_main_checkout() {
    let repo = project();
    let tree = worktree(&repo);
    let out = init(&tree).unwrap();
    assert!(out.contains("SET_UP_USER.md") && out.contains(&repo.root.display().to_string()), "{out}");
    assert!(!tree.join("_rusu/USER.md").exists());
    repo.write("_rusu/USER.md", "me\n");
    assert!(init(&tree).unwrap().contains("\nlinked _rusu/USER.md"));
}

#[test]
fn a_worktree_links_again_after_the_main_checkout_moved() {
    let repo = project();
    repo.write("_rusu/USER.md", "me\n");
    let tree = worktree(&repo);
    init(&tree).unwrap();
    let moved = repo.root.with_extension("moved");
    std::fs::rename(&repo.root, &moved).unwrap();
    support::git_in(&moved, &["worktree", "repair", &tree.display().to_string()]);
    let details = tree.join("_rusu/user");
    let stale = details.is_symlink() && !details.exists();
    let out = init(&tree);
    let read = std::fs::read_to_string(tree.join("_rusu/USER.md"));
    let linked = details.is_dir();
    std::fs::rename(&moved, &repo.root).unwrap();
    assert!(stale);
    assert!(out.unwrap().contains("\nlinked _rusu/USER.md"));
    assert_eq!(read.unwrap(), "me\n");
    assert!(linked);
}
