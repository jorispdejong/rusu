mod support;

use std::path::PathBuf;

use rusu::error::Error;
use rusu::hooks::install::{self, Hook, HOOK};
use support::{refusal, stderr, Repo};

const RETIRED_HOOK: &str = "#!/bin/sh\nhook_marker=\"rusu-pre-commit-hook\"\nrusu hooks check || exit 1\n";

fn hooks_dir(repo: &Repo) -> PathBuf {
    repo.path(".git/hooks")
}

fn installed(repo: &Repo, name: &str) -> String {
    std::fs::read_to_string(hooks_dir(repo).join(name)).unwrap()
}

fn plant(repo: &Repo, name: &str, content: &str) {
    std::fs::create_dir_all(hooks_dir(repo)).unwrap();
    std::fs::write(hooks_dir(repo).join(name), content).unwrap();
}

#[test]
fn installs_the_hook_into_a_fresh_clone() {
    let repo = Repo::new();
    let _ = std::fs::remove_dir_all(hooks_dir(&repo));
    assert_eq!(
        repo.run(&["hooks", "install"]),
        Ok(format!("installed post-commit hook -> {}", hooks_dir(&repo).join("post-commit").display()))
    );
    assert_eq!(installed(&repo, "post-commit"), install::POST_COMMIT);
    assert!(!hooks_dir(&repo).join("pre-commit").exists());
}

#[cfg(unix)]
#[test]
fn the_installed_hook_is_executable() {
    use std::os::unix::fs::PermissionsExt;
    let repo = Repo::new();
    plant(&repo, "post-commit", "rusu-post-commit-hook\n");
    std::fs::set_permissions(hooks_dir(&repo).join("post-commit"), std::fs::Permissions::from_mode(0o600)).unwrap();
    repo.run(&["hooks", "install"]).unwrap();
    let mode = std::fs::metadata(hooks_dir(&repo).join("post-commit")).unwrap().permissions().mode();
    assert_eq!(mode & 0o111, 0o111);
}

#[test]
fn removes_the_pre_commit_hook_an_older_version_wrote() {
    let repo = Repo::new();
    plant(&repo, "pre-commit", RETIRED_HOOK);
    let out = repo.run(&["hooks", "install"]).unwrap();
    assert!(out.starts_with("removed pre-commit hook -> "), "{out}");
    assert!(!out.contains("no longer run"), "{out}");
    assert!(!hooks_dir(&repo).join("pre-commit").exists());
}

#[test]
fn says_that_the_rules_of_a_removed_hook_no_longer_run() {
    let repo = Repo::new();
    plant(&repo, "pre-commit", RETIRED_HOOK);
    repo.write("_rusu/project.toml", "[[staged]]\n");
    let out = repo.run(&["hooks", "install"]).unwrap();
    assert!(out.contains("the rules in _rusu/project.toml no longer run"), "{out}");
}

#[test]
fn leaves_a_pre_commit_hook_of_the_project() {
    let repo = Repo::new();
    plant(&repo, "pre-commit", "#!/bin/sh\necho the project's own hook\n");
    repo.run(&["hooks", "install"]).unwrap();
    assert_eq!(installed(&repo, "pre-commit"), "#!/bin/sh\necho the project's own hook\n");
}

#[test]
fn reinstalling_over_our_own_hook_succeeds() {
    let repo = Repo::new();
    repo.run(&["hooks", "install"]).unwrap();
    plant(&repo, "post-commit", "#!/bin/sh\nhook_marker=\"rusu-post-commit-hook\"\nan older version\n");
    repo.run(&["hooks", "install"]).unwrap();
    assert_eq!(installed(&repo, "post-commit"), install::POST_COMMIT);
}

#[test]
fn refuses_to_clobber_an_unrelated_hook() {
    let repo = Repo::new();
    plant(&repo, "post-commit", "#!/bin/sh\necho somebody elses hook\nexit 0\n");
    let cause = refusal(repo.run(&["hooks", "install"]));
    assert!(cause.starts_with("a different post-commit hook already exists at"), "{cause}");
    assert!(cause.ends_with("Inspect it and merge by hand, then re-run."));
    assert!(installed(&repo, "post-commit").contains("somebody elses hook"));
}

#[test]
fn reads_a_present_hook_that_is_not_text() {
    let repo = Repo::new();
    std::fs::create_dir_all(hooks_dir(&repo)).unwrap();
    std::fs::write(hooks_dir(&repo).join("post-commit"), [0xff, 0xfe, 0x00]).unwrap();
    assert!(refusal(repo.run(&["hooks", "install"])).starts_with("a different post-commit hook already exists"));
}

#[test]
fn refuses_a_source_that_lost_its_marker() {
    let repo = Repo::new();
    let hook = Hook {
        name: "post-commit",
        source: "#!/bin/sh\nexit 0\n",
        marker: "rusu-post-commit-hook",
    };
    let cause = refusal(install::install_one(&hook, &repo.base.join("post-commit")));
    assert!(cause.contains("does not carry its marker 'rusu-post-commit-hook'"), "{cause}");
    assert!(!repo.base.join("post-commit").exists());
}

#[test]
fn installs_from_a_linked_worktree_into_the_shared_hooks_folder() {
    let repo = Repo::new();
    let worktree = repo.base.join("linked-worktree");
    repo.git(&["worktree", "add", "--quiet", worktree.to_str().unwrap(), "-b", "wt-branch"]);
    rusu::hooks::run(&worktree, &["install".to_string()]).unwrap();
    assert_eq!(installed(&repo, "post-commit"), install::POST_COMMIT);
}

#[test]
fn installs_into_a_configured_hooks_path() {
    let repo = Repo::new();
    repo.git(&["config", "core.hooksPath", "custom-hooks"]);
    repo.run_from("", &["hooks", "install"]).unwrap();
    assert_eq!(std::fs::read_to_string(repo.path("custom-hooks/post-commit")).unwrap(), install::POST_COMMIT);
}

#[test]
fn installs_from_a_subfolder_and_ignores_the_git_dir_a_hook_exports() {
    let repo = Repo::new();
    std::fs::create_dir_all(repo.path("deep")).unwrap();
    let output = repo.binary("deep", &["hooks", "install"]).env("GIT_DIR", "elsewhere").output().unwrap();
    assert!(output.status.success(), "{}", stderr(&output));
    assert_eq!(installed(&repo, "post-commit"), install::POST_COMMIT);
}

#[test]
fn the_shipped_source_carries_its_marker() {
    assert!(HOOK.source.contains(HOOK.marker));
    assert!(HOOK.source.starts_with("#!/bin/sh\n"));
    assert!(!HOOK.source.contains('\r'));
}

#[test]
fn post_commit_never_rewrites_a_commit() {
    assert!(!install::POST_COMMIT.contains("commit --amend"));
    assert!(!install::POST_COMMIT.contains("git add"));
}

#[test]
fn help_installs_nothing() {
    let repo = Repo::new();
    assert_eq!(repo.run(&["hooks", "install", "--help"]), Ok(install::USAGE.to_string()));
    assert!(!hooks_dir(&repo).join("post-commit").exists());
}

#[test]
fn install_takes_no_argument() {
    let repo = Repo::new();
    assert_eq!(repo.run(&["hooks", "install", "extra"]), Err(Error::Usage(install::USAGE.to_string())));
    assert!(!hooks_dir(&repo).join("post-commit").exists());
}

#[test]
fn check_passes_on_the_hook_this_command_wrote_and_on_a_clone_without_hooks() {
    let repo = Repo::new();
    let _ = std::fs::remove_dir_all(hooks_dir(&repo));
    assert_eq!(repo.run(&["hooks", "check"]), Ok(String::new()));
    repo.run(&["hooks", "install"]).unwrap();
    assert_eq!(repo.run(&["hooks", "check"]), Ok(String::new()));
    plant(&repo, "post-commit", &install::POST_COMMIT.replace('\n', "\r\n"));
    assert_eq!(repo.run(&["hooks", "check"]), Ok(String::new()));
    assert_eq!(repo.run(&["hooks", "check", "extra"]), Err(Error::Usage(rusu::hooks::check::USAGE.to_string())));
}

#[test]
fn check_names_a_hook_of_rusu_that_differs_and_one_this_command_no_longer_carries() {
    let repo = Repo::new();
    repo.run(&["hooks", "install"]).unwrap();
    plant(&repo, "post-commit", "#!/bin/sh\nhook_marker=\"rusu-post-commit-hook\"\nan older version\n");
    assert_eq!(
        refusal(repo.run(&["hooks", "check"])),
        "the post-commit hook of this clone is not the one this command carries: run `rusu hooks install`"
    );
    plant(&repo, "pre-commit", RETIRED_HOOK);
    assert_eq!(
        refusal(repo.run(&["hooks", "check"])),
        "the pre-commit and post-commit hooks of this clone are not the ones this command carries: run `rusu hooks install`"
    );
    repo.run(&["hooks", "install"]).unwrap();
    assert_eq!(repo.run(&["hooks", "check"]), Ok(String::new()));
}

#[test]
fn check_leaves_out_a_hook_that_is_not_of_rusu() {
    let repo = Repo::new();
    plant(&repo, "pre-commit", "#!/bin/sh\necho the project's own hook\n");
    assert_eq!(repo.run(&["hooks", "check"]), Ok(String::new()));
}

#[cfg(unix)]
mod script {
    use std::os::unix::fs::PermissionsExt;
    use std::path::{Path, PathBuf};
    use std::process::{Command, Output};
    use std::time::{Duration, Instant};

    use rusu::hooks::install;

    use super::support::{stderr, Repo};
    use super::{plant, RETIRED_HOOK};

    fn path_with(folder: &Path) -> String {
        format!("{}:{}", folder.display(), std::env::var("PATH").unwrap())
    }

    fn path_with_binary() -> String {
        path_with(Path::new(env!("CARGO_BIN_EXE_rusu")).parent().unwrap())
    }

    fn path_without_binary() -> String {
        let inherited = std::env::var("PATH").unwrap();
        let kept: Vec<&str> = inherited.split(':').filter(|folder| !Path::new(folder).join("rusu").exists()).collect();
        kept.join(":")
    }

    fn recording_stub(repo: &Repo) -> (String, PathBuf) {
        let record = repo.base.join("seen");
        let bin = repo.base.join("bin");
        std::fs::create_dir_all(&bin).unwrap();
        let stub = bin.join("rusu");
        let source = format!("#!/bin/sh\n[ \"$1\" = hooks ] && exit 0\necho \"$(pwd) $*\" > \"{0}.tmp\"\nmv \"{0}.tmp\" \"{0}\"\n", record.display());
        std::fs::write(&stub, source).unwrap();
        std::fs::set_permissions(&stub, std::fs::Permissions::from_mode(0o755)).unwrap();
        (path_with(&bin), record)
    }

    fn wait_for(path: &Path) -> String {
        let deadline = Instant::now() + Duration::from_secs(20);
        while Instant::now() < deadline {
            if let Ok(text) = std::fs::read_to_string(path) {
                if text.ends_with('\n') {
                    return text;
                }
            }
            std::thread::sleep(Duration::from_millis(20));
        }
        panic!("{} never appeared", path.display());
    }

    fn post_commit(repo: &Repo, from: &str, path: &str) {
        let hook = repo.base.join("post-commit");
        std::fs::write(&hook, install::POST_COMMIT).unwrap();
        let status = Command::new("sh")
            .arg(&hook)
            .current_dir(repo.path(from))
            .env("PATH", path)
            .env("GIT_DIR", repo.path(".git"))
            .env_remove("GIT_WORK_TREE")
            .status()
            .unwrap();
        assert!(status.success());
    }

    fn place(repo: &Repo, name: &str, source: &str) {
        plant(repo, name, source);
        std::fs::set_permissions(repo.path(".git/hooks").join(name), std::fs::Permissions::from_mode(0o755)).unwrap();
    }

    fn commit(repo: &Repo, path: &str) -> Output {
        Command::new("git")
            .args(["commit", "--quiet", "--allow-empty", "-m", "change"])
            .current_dir(&repo.root)
            .env("PATH", path)
            .env_remove("GIT_DIR")
            .env_remove("GIT_WORK_TREE")
            .env_remove("GIT_INDEX_FILE")
            .output()
            .unwrap()
    }

    #[test]
    fn checks_drift_from_the_root() {
        let repo = Repo::new();
        repo.write("_rusu/plans/README.md", "# plans\n");
        repo.write("deep/file", "x");
        let (path, record) = recording_stub(&repo);
        post_commit(&repo, "deep", &path);
        assert_eq!(wait_for(&record), format!("{} drift check\n", repo.root.display()));
    }

    #[test]
    fn skips_a_repository_without_plans() {
        let repo = Repo::new();
        let (path, record) = recording_stub(&repo);
        post_commit(&repo, "", &path);
        std::thread::sleep(Duration::from_millis(500));
        assert!(!record.exists());
    }

    #[test]
    fn lets_the_commit_stand_without_the_binary_and_says_drift_is_not_checked() {
        let repo = Repo::new();
        repo.write("_rusu/plans/README.md", "# plans\n");
        repo.commit("base");
        place(&repo, "post-commit", install::POST_COMMIT);
        let before = repo.head();
        let output = commit(&repo, &path_without_binary());
        assert!(output.status.success());
        assert!(stderr(&output).contains("post-commit: rusu is not on PATH, so drift is not checked."), "{}", stderr(&output));
        assert_ne!(repo.head(), before);
    }

    #[test]
    fn names_a_stale_hook_and_lets_the_commit_stand() {
        let repo = Repo::new();
        repo.write("_rusu/plans/README.md", "# plans\n");
        repo.commit("base");
        place(&repo, "post-commit", &format!("{}\n", install::POST_COMMIT));
        let before = repo.head();
        let output = commit(&repo, &path_with_binary());
        assert!(output.status.success());
        assert!(
            stderr(&output).contains("the post-commit hook of this clone is not the one this command carries"),
            "{}",
            stderr(&output)
        );
        assert_ne!(repo.head(), before);
    }

    #[test]
    fn a_pre_commit_hook_of_an_older_version_aborts_with_the_fix_until_it_is_removed() {
        let repo = Repo::new();
        place(&repo, "pre-commit", RETIRED_HOOK);
        let refused = commit(&repo, &path_with_binary());
        assert!(!refused.status.success());
        assert!(stderr(&refused).contains("run `rusu hooks install`"), "{}", stderr(&refused));
        repo.run(&["hooks", "install"]).unwrap();
        assert!(commit(&repo, &path_with_binary()).status.success());
    }
}
