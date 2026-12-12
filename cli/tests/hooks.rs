mod support;

use std::path::{Path, PathBuf};

use rusu::error::Error;
use rusu::hooks::install::{self, Hook, HOOKS};
use rusu::hooks::project_rules;
use support::{refusal, stderr, stdout, Repo};

const RECORDER: &str = "record=\"$1\"\nshift\necho \"$*\" >> \"$record\"\n";
const FAILER: &str = "exit 3\n";

fn rule(name: &str, files: &str, command: &[&str], under: Option<&str>) -> String {
    let parts: Vec<String> = command.iter().map(|part| format!("'{part}'")).collect();
    let mut lines = vec![
        "[[staged]]".to_string(),
        format!("name = \"{name}\""),
        format!("files = '{files}'"),
        format!("run = [{}]", parts.join(", ")),
    ];
    if let Some(under) = under {
        lines.push(format!("under = \"{under}\""));
    }
    lines.join("\n") + "\n\n"
}

fn script(repo: &Repo, name: &str, source: &str) -> String {
    let path = repo.base.join(name);
    std::fs::write(&path, source).unwrap();
    slashed(&path)
}

fn slashed(path: &Path) -> String {
    path.to_string_lossy().replace('\\', "/")
}

fn record_command(repo: &Repo) -> Vec<String> {
    vec!["sh".to_string(), script(repo, "recorder.sh", RECORDER), slashed(&repo.base.join("record"))]
}

fn recorded(repo: &Repo) -> Option<String> {
    std::fs::read_to_string(repo.base.join("record")).ok()
}

fn staged(repo: &Repo, rules: &str, paths: &[&str]) -> Result<String, Error> {
    repo.write("_rusu/project.toml", rules);
    let paths_file = repo.base.join("paths");
    std::fs::write(&paths_file, paths.join("\n") + "\n").unwrap();
    repo.run(&["hooks", "format", paths_file.to_str().unwrap()])
}

fn words(command: &[String]) -> Vec<&str> {
    command.iter().map(String::as_str).collect()
}

#[test]
fn a_rule_receives_only_the_paths_it_selects() {
    let repo = Repo::new();
    let rules = rule("python", "*.py", &words(&record_command(&repo)), None);
    assert_eq!(staged(&repo, &rules, &["src/a.py", "docs/b.md", "src/c.py"]), Ok(String::new()));
    assert_eq!(recorded(&repo).unwrap(), "src/a.py src/c.py\n");
}

#[test]
fn a_glob_with_a_slash_selects_by_the_path_from_the_root() {
    let repo = Repo::new();
    let rules = rule("python", "src/*.py", &words(&record_command(&repo)), None);
    assert_eq!(staged(&repo, &rules, &["src/a.py", "src/deep/b.py", "lib/src/c.py", "d.py"]), Ok(String::new()));
    assert_eq!(recorded(&repo).unwrap(), "src/a.py\n");
}

#[test]
fn under_limits_a_rule_to_one_folder() {
    let repo = Repo::new();
    let rules = rule("python", "*.py", &words(&record_command(&repo)), Some("api/"));
    assert_eq!(staged(&repo, &rules, &["api/a.py", "apiary/b.py", "web/c.py"]), Ok(String::new()));
    assert_eq!(recorded(&repo).unwrap(), "api/a.py\n");
}

#[test]
fn a_rule_that_selects_nothing_does_not_run() {
    let repo = Repo::new();
    let rules = rule("python", "*.py", &words(&record_command(&repo)), None);
    assert_eq!(staged(&repo, &rules, &["docs/b.md"]), Ok(String::new()));
    assert_eq!(recorded(&repo), None);
}

#[test]
fn rules_run_in_the_order_they_are_written() {
    let repo = Repo::new();
    let mut first = record_command(&repo);
    first.push("first".to_string());
    let mut second = record_command(&repo);
    second.push("second".to_string());
    let rules = rule("first", "*.py", &words(&first), None) + &rule("second", "*.py", &words(&second), None);
    assert_eq!(staged(&repo, &rules, &["a.py"]), Ok(String::new()));
    assert_eq!(recorded(&repo).unwrap(), "first a.py\nsecond a.py\n");
}

#[test]
fn a_rule_runs_from_the_root_whatever_the_start_folder() {
    let repo = Repo::new();
    let rules = rule(
        "where",
        "*.py",
        &["sh", "-c", "test -f _rusu/project.toml && echo root > \"$0\"", &slashed(&repo.base.join("record"))],
        None,
    );
    repo.write("_rusu/project.toml", &rules);
    let paths_file = repo.base.join("paths");
    std::fs::write(&paths_file, "a.py\n").unwrap();
    std::fs::create_dir_all(repo.path("deep/folder")).unwrap();
    assert_eq!(repo.run_from("deep/folder", &["hooks", "format", paths_file.to_str().unwrap()]), Ok(String::new()));
    assert_eq!(recorded(&repo).unwrap(), "root\n");
}

#[test]
fn a_failing_rule_fails_the_run_and_stops_later_rules() {
    let repo = Repo::new();
    let rules = rule("breaks", "*.py", &["sh", &script(&repo, "failer.sh", FAILER)], None) + &rule("later", "*.py", &words(&record_command(&repo)), None);
    assert_eq!(refusal(staged(&repo, &rules, &["a.py"])), "staged-file rule failed: breaks");
    assert_eq!(recorded(&repo), None);
}

#[test]
fn many_paths_reach_a_rule_in_chunks() {
    let repo = Repo::new();
    let rules = rule("python", "*.py", &words(&record_command(&repo)), None);
    let paths: Vec<String> = (0..400).map(|number| format!("p{number}.py")).collect();
    let paths: Vec<&str> = paths.iter().map(String::as_str).collect();
    assert_eq!(staged(&repo, &rules, &paths), Ok(String::new()));
    let calls: Vec<usize> = recorded(&repo).unwrap().lines().map(|line| line.split(' ').count()).collect();
    assert_eq!(calls, vec![150, 150, 100]);
}

#[test]
fn no_rules_file_is_a_clean_run() {
    let repo = Repo::new();
    let paths_file = repo.base.join("paths");
    std::fs::write(&paths_file, "a.py\n").unwrap();
    assert_eq!(repo.run(&["hooks", "format", paths_file.to_str().unwrap()]), Ok(String::new()));
}

#[test]
fn a_rule_without_a_command_is_refused_with_its_position() {
    let repo = Repo::new();
    let rules = rule("fine", "*.py", &["true"], None) + "[[staged]]\nname = \"broken\"\nfiles = \"x\"\n";
    assert_eq!(
        refusal(staged(&repo, &rules, &["a.py"])),
        "_rusu/project.toml: [[staged]] entry 2 (broken) needs run, a non-empty list of command parts"
    );
}

#[test]
fn a_rule_that_lacks_a_part_is_refused() {
    let repo = Repo::new();
    for (entry, reason) in [
        ("files = 'x'\nrun = ['true']\n", "entry 1 needs a name"),
        ("name = ''\nfiles = 'x'\nrun = ['true']\n", "entry 1 needs a name"),
        ("name = 'n'\nrun = ['true']\n", "entry 1 (n) needs files, a glob over repo-relative paths"),
        ("name = 'n'\nfiles = ['x']\nrun = ['true']\n", "entry 1 (n) needs files"),
        ("name = 'n'\nfiles = 'x'\nrun = []\n", "entry 1 (n) needs run"),
        ("name = 'n'\nfiles = 'x'\nrun = 'true'\n", "entry 1 (n) needs run"),
        ("name = 'n'\nfiles = 'x'\nrun = ['true']\nunder = ['a']\n", "entry 1 (n) has an under that is not a path"),
    ] {
        let cause = refusal(staged(&repo, &format!("[[staged]]\n{entry}"), &["a.py"]));
        assert!(cause.contains(reason), "{entry:?} gave {cause:?}");
    }
}

#[test]
fn a_rules_file_that_is_not_toml_is_refused() {
    let repo = Repo::new();
    let cause = refusal(staged(&repo, "[[staged]]\nname = \"open\n", &["a.py"]));
    assert!(cause.starts_with("_rusu/project.toml is not valid TOML (line 2: a string without its closing quote"), "{cause}");
}

#[test]
fn a_missing_command_is_reported() {
    let repo = Repo::new();
    let rules = rule("ghost", "*.py", &["no-such-command-here"], None);
    assert_eq!(refusal(staged(&repo, &rules, &["a.py"])), "staged-file rule ghost: command not found: no-such-command-here");
}

#[test]
fn a_missing_paths_file_is_an_error() {
    let repo = Repo::new();
    assert!(matches!(repo.run(&["hooks", "format", "no-such-file"]), Err(Error::Io(name, _)) if name == "no-such-file"));
}

#[test]
fn format_takes_exactly_one_paths_file() {
    let repo = Repo::new();
    let usage = Err(Error::Usage(rusu::hooks::format::USAGE.to_string()));
    assert_eq!(repo.run(&["hooks", "format"]), usage);
    assert_eq!(repo.run(&["hooks", "format", "a", "b"]), usage);
    assert_eq!(repo.run(&["hooks", "format", "--other", "a"]), usage);
}

#[test]
fn an_empty_under_and_slashes_around_under_are_dropped() {
    let repo = Repo::new();
    repo.write(
        "_rusu/project.toml",
        "[[staged]]\nname = 'a'\nfiles = '*.py'\nrun = ['true']\nunder = ''\n\n[[staged]]\nname = 'b'\nfiles = '*.py'\nrun = ['true']\nunder = '/api/'\n",
    );
    let rules = project_rules::read_staged_rules(&repo.root).unwrap();
    assert_eq!(rules[0].under, None);
    assert_eq!(rules[1].under.as_deref(), Some("api"));
    assert_eq!(rules[1].select(&["api/a.py".to_string(), "b.py".to_string()]), vec!["api/a.py".to_string()]);
}

#[test]
fn the_binary_prints_nothing_for_a_clean_run_and_the_failed_rule_for_a_failure() {
    let repo = Repo::new();
    let paths_file = repo.base.join("paths");
    std::fs::write(&paths_file, "a.py\n").unwrap();
    repo.write("_rusu/project.toml", &rule("passes", "*.py", &["sh", "-c", "exit 0"], None));
    let output = repo.binary("", &["hooks", "format", paths_file.to_str().unwrap()]).output().unwrap();
    assert!(output.status.success());
    assert_eq!(stdout(&output), "");
    repo.write("_rusu/project.toml", &rule("breaks", "*.py", &["sh", "-c", "exit 1"], None));
    let output = repo.binary("", &["hooks", "format", paths_file.to_str().unwrap()]).output().unwrap();
    assert_eq!(output.status.code(), Some(1));
    assert_eq!(stderr(&output), "rusu: staged-file rule failed: breaks\n");
}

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
fn installs_both_hooks_into_a_fresh_clone() {
    let repo = Repo::new();
    let _ = std::fs::remove_dir_all(hooks_dir(&repo));
    let out = repo.run(&["hooks", "install"]).unwrap();
    for hook in &HOOKS {
        assert_eq!(installed(&repo, hook.name), hook.source);
        assert!(out.contains(&format!("installed {} hook -> {}", hook.name, hooks_dir(&repo).join(hook.name).display())));
    }
    assert_eq!(out.lines().count(), 2);
}

#[cfg(unix)]
#[test]
fn installed_hooks_are_executable() {
    use std::os::unix::fs::PermissionsExt;
    let repo = Repo::new();
    plant(&repo, "pre-commit", "rusu-pre-commit-hook\n");
    std::fs::set_permissions(hooks_dir(&repo).join("pre-commit"), std::fs::Permissions::from_mode(0o600)).unwrap();
    repo.run(&["hooks", "install"]).unwrap();
    for hook in &HOOKS {
        let mode = std::fs::metadata(hooks_dir(&repo).join(hook.name)).unwrap().permissions().mode();
        assert_eq!(mode & 0o111, 0o111, "{}", hook.name);
    }
}

#[test]
fn reinstalling_over_our_own_hook_succeeds() {
    let repo = Repo::new();
    repo.run(&["hooks", "install"]).unwrap();
    plant(&repo, "pre-commit", "#!/bin/sh\nhook_marker=\"rusu-pre-commit-hook\"\nan older version\n");
    repo.run(&["hooks", "install"]).unwrap();
    assert_eq!(installed(&repo, "pre-commit"), install::PRE_COMMIT);
}

#[test]
fn refuses_to_clobber_an_unrelated_hook() {
    let repo = Repo::new();
    plant(&repo, "pre-commit", "#!/bin/sh\necho somebody elses hook\nexit 0\n");
    let cause = refusal(repo.run(&["hooks", "install"]));
    assert!(cause.starts_with("a different pre-commit hook already exists at"), "{cause}");
    assert!(cause.ends_with("Inspect it and merge by hand, then re-run."));
    assert!(installed(&repo, "pre-commit").contains("somebody elses hook"));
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
        name: "pre-commit",
        source: "#!/bin/sh\nexit 0\n",
        marker: "rusu-pre-commit-hook",
    };
    let cause = refusal(install::install_one(&hook, &repo.base.join("pre-commit")));
    assert!(cause.contains("does not carry its marker 'rusu-pre-commit-hook'"), "{cause}");
    assert!(!repo.base.join("pre-commit").exists());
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
    assert_eq!(std::fs::read_to_string(repo.path("custom-hooks/pre-commit")).unwrap(), install::PRE_COMMIT);
}

#[test]
fn installs_from_a_subfolder_and_ignores_the_git_dir_a_hook_exports() {
    let repo = Repo::new();
    std::fs::create_dir_all(repo.path("deep")).unwrap();
    let output = repo.binary("deep", &["hooks", "install"]).env("GIT_DIR", "elsewhere").output().unwrap();
    assert!(output.status.success(), "{}", stderr(&output));
    assert_eq!(installed(&repo, "pre-commit"), install::PRE_COMMIT);
}

#[test]
fn shipped_sources_carry_their_markers() {
    for hook in &HOOKS {
        assert!(hook.source.contains(hook.marker), "{}", hook.name);
        assert!(hook.source.starts_with("#!/bin/sh\n"), "{}", hook.name);
        assert!(!hook.source.contains('\r'), "{}", hook.name);
    }
}

#[test]
fn the_hooks_call_the_binary_and_not_the_scripts() {
    for hook in &HOOKS {
        assert!(!hook.source.contains("uv "), "{}", hook.name);
        assert!(!hook.source.contains("_scripts"), "{}", hook.name);
    }
    assert!(install::PRE_COMMIT.contains("rusu hooks format \"$present_lines\""));
    assert!(install::POST_COMMIT.contains("rusu drift check"));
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
    assert!(!hooks_dir(&repo).join("pre-commit").exists());
}

#[test]
fn install_takes_no_argument() {
    let repo = Repo::new();
    assert_eq!(repo.run(&["hooks", "install", "extra"]), Err(Error::Usage(install::USAGE.to_string())));
    assert!(!hooks_dir(&repo).join("pre-commit").exists());
}

#[cfg(unix)]
mod scripts {
    use std::os::unix::fs::PermissionsExt;
    use std::path::{Path, PathBuf};
    use std::process::{Child, Command, Output, Stdio};
    use std::time::{Duration, Instant};

    use rusu::hooks::install;

    use crate::support::Repo;

    const FORMATTING_STARTED: &str = ".formatting-started";

    fn stub_bin(repo: &Repo, rusu: &str) -> String {
        let bin = repo.base.join("bin");
        std::fs::create_dir_all(&bin).unwrap();
        let stub = bin.join("rusu");
        std::fs::write(&stub, rusu).unwrap();
        std::fs::set_permissions(&stub, std::fs::Permissions::from_mode(0o755)).unwrap();
        format!("{}:{}", bin.display(), std::env::var("PATH").unwrap())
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

    struct Hooked {
        repo: Repo,
        path: String,
    }

    impl Hooked {
        fn new() -> Hooked {
            let repo = Repo::new();
            for name in ["a1.txt", "a2.txt", "b1.txt", "base.txt"] {
                repo.write(name, "v0\n");
            }
            repo.write("_rusu/project.toml", "");
            repo.commit("base");
            let path = stub_bin(
                &repo,
                &format!("#!/bin/sh\n[ \"$2\" = check ] && exit 0\ntouch \"{FORMATTING_STARTED}\"\nsleep \"${{STUB_FORMAT_DELAY:-0}}\"\n"),
            );
            let hooked = Hooked { repo, path };
            hooked.place_hook();
            hooked
        }

        fn with_binary() -> Hooked {
            let repo = Repo::new();
            repo.write("_rusu/project.toml", "");
            repo.commit("base");
            let binary_dir = Path::new(env!("CARGO_BIN_EXE_rusu")).parent().unwrap().to_path_buf();
            let path = format!("{}:{}", binary_dir.display(), std::env::var("PATH").unwrap());
            let hooked = Hooked { repo, path };
            hooked.place_hook();
            hooked
        }

        fn place_hook(&self) {
            let hooks = self.repo.path(".git/hooks");
            std::fs::create_dir_all(&hooks).unwrap();
            let hook = hooks.join("pre-commit");
            std::fs::write(&hook, install::PRE_COMMIT).unwrap();
            std::fs::set_permissions(&hook, std::fs::Permissions::from_mode(0o755)).unwrap();
        }

        fn command(&self, message: &str, delay: &str) -> Command {
            let mut command = Command::new("git");
            command
                .args(["commit", "--quiet", "-m", message])
                .current_dir(&self.repo.root)
                .env("PATH", &self.path)
                .env("STUB_FORMAT_DELAY", delay)
                .env_remove("GIT_DIR")
                .env_remove("GIT_WORK_TREE")
                .env_remove("GIT_INDEX_FILE");
            command
        }

        fn commit(&self, message: &str) -> Output {
            self.command(message, "0").output().unwrap()
        }

        fn start_commit(&self, message: &str) -> Child {
            self.command(message, "3").stdout(Stdio::piped()).stderr(Stdio::piped()).spawn().unwrap()
        }

        fn wait_for_formatting(&self) {
            let marker = self.repo.path(FORMATTING_STARTED);
            let deadline = Instant::now() + Duration::from_secs(20);
            while Instant::now() < deadline {
                if marker.exists() {
                    std::thread::sleep(Duration::from_millis(200));
                    return;
                }
                std::thread::sleep(Duration::from_millis(20));
            }
            panic!("the staged-file rules never started");
        }

        fn committed_paths(&self) -> Vec<String> {
            let mut paths: Vec<String> = self
                .repo
                .git(&["show", "--name-only", "--format=", "HEAD"])
                .lines()
                .filter(|line| !line.is_empty())
                .map(str::to_string)
                .collect();
            paths.sort();
            paths
        }

        fn last_subject(&self) -> String {
            self.repo.git(&["log", "--format=%s", "-1"])
        }
    }

    fn text(output: &Output) -> String {
        format!("{}{}", String::from_utf8_lossy(&output.stdout), String::from_utf8_lossy(&output.stderr))
    }

    #[test]
    fn ordinary_commit_is_untouched() {
        let hooked = Hooked::new();
        hooked.repo.write("a1.txt", "changed\n");
        hooked.repo.git(&["add", "a1.txt"]);
        assert!(hooked.commit("solo").status.success());
        assert_eq!(hooked.committed_paths(), vec!["a1.txt"]);
    }

    #[test]
    fn the_project_rules_run_over_the_staged_files() {
        let hooked = Hooked::new();
        hooked.repo.write("a1.txt", "changed\n");
        hooked.repo.git(&["add", "a1.txt"]);
        assert!(hooked.commit("solo").status.success());
        assert!(hooked.repo.path(FORMATTING_STARTED).exists());
    }

    #[test]
    fn no_rules_file_skips_the_project_rules() {
        let hooked = Hooked::new();
        hooked.repo.git(&["rm", "-q", "_rusu/project.toml"]);
        assert!(hooked.commit("drop rules").status.success());
        assert!(!hooked.repo.path(FORMATTING_STARTED).exists());
    }

    #[test]
    fn staged_deletion_still_commits() {
        let hooked = Hooked::new();
        hooked.repo.git(&["rm", "-q", "base.txt"]);
        assert!(hooked.commit("delete").status.success());
        assert_eq!(hooked.committed_paths(), vec!["base.txt"]);
    }

    #[test]
    fn staged_symlink_keeps_its_target() {
        for target in ["directory", "a1.txt", "missing"] {
            let hooked = Hooked::new();
            std::fs::create_dir_all(hooked.repo.path("directory")).unwrap();
            std::os::unix::fs::symlink(target, hooked.repo.path("link")).unwrap();
            hooked.repo.git(&["add", "link"]);
            let staged_entry = hooked.repo.git(&["ls-files", "--stage", "link"]);
            let output = hooked.commit("add symlink");
            assert!(output.status.success(), "{}", text(&output));
            assert_eq!(hooked.repo.git(&["ls-files", "--stage", "link"]), staged_entry);
            assert_eq!(hooked.repo.git(&["show", "HEAD:link"]), target);
        }
    }

    #[test]
    fn unstaged_file_does_not_replace_staged_symlink() {
        let hooked = Hooked::new();
        let link = hooked.repo.path("link");
        std::os::unix::fs::symlink("a1.txt", &link).unwrap();
        hooked.repo.git(&["add", "link"]);
        std::fs::remove_file(&link).unwrap();
        hooked.repo.write("link", "unstaged\n");
        let output = hooked.commit("add symlink");
        assert!(output.status.success(), "{}", text(&output));
        assert_eq!(hooked.repo.git(&["show", "HEAD:link"]), "a1.txt");
        assert_eq!(std::fs::read_to_string(&link).unwrap(), "unstaged\n");
    }

    #[test]
    fn a_concurrent_add_cannot_join_the_commit() {
        let hooked = Hooked::new();
        hooked.repo.write("a1.txt", "mine\n");
        hooked.repo.write("b1.txt", "theirs\n");
        hooked.repo.git(&["add", "a1.txt"]);
        let child = hooked.start_commit("mine");
        hooked.wait_for_formatting();
        hooked.repo.git(&["add", "b1.txt"]);
        let output = child.wait_with_output().unwrap();
        assert!(!output.status.success());
        let out = text(&output);
        assert!(out.contains("index changed while this commit was being prepared"), "{out}");
        assert!(out.contains("b1.txt"));
        assert_eq!(hooked.last_subject(), "base");
    }

    #[test]
    fn an_aborted_commit_loses_no_staging() {
        let hooked = Hooked::new();
        hooked.repo.write("a1.txt", "mine\n");
        hooked.repo.write("b1.txt", "theirs\n");
        hooked.repo.git(&["add", "a1.txt"]);
        let child = hooked.start_commit("mine");
        hooked.wait_for_formatting();
        hooked.repo.git(&["add", "b1.txt"]);
        child.wait_with_output().unwrap();
        let mut staged: Vec<String> = hooked.repo.git(&["diff", "--cached", "--name-only"]).lines().map(str::to_string).collect();
        staged.sort();
        assert_eq!(staged, vec!["a1.txt", "b1.txt"]);
    }

    #[test]
    fn a_concurrent_unstage_cannot_shrink_the_commit() {
        let hooked = Hooked::new();
        hooked.repo.write("a1.txt", "mine\n");
        hooked.repo.write("a2.txt", "mine too\n");
        hooked.repo.git(&["add", "a1.txt", "a2.txt"]);
        let child = hooked.start_commit("mine");
        hooked.wait_for_formatting();
        hooked.repo.git(&["restore", "--staged", "a2.txt"]);
        let output = child.wait_with_output().unwrap();
        assert!(!output.status.success());
        assert_eq!(hooked.last_subject(), "base");
    }

    #[test]
    fn retrying_after_an_abort_commits_exactly_the_authors_set() {
        let hooked = Hooked::new();
        hooked.repo.write("a1.txt", "mine\n");
        hooked.repo.write("b1.txt", "theirs\n");
        hooked.repo.git(&["add", "a1.txt"]);
        let child = hooked.start_commit("mine");
        hooked.wait_for_formatting();
        hooked.repo.git(&["add", "b1.txt"]);
        child.wait_with_output().unwrap();
        hooked.repo.git(&["restore", "--staged", "b1.txt"]);
        assert!(hooked.commit("retry").status.success());
        assert_eq!(hooked.committed_paths(), vec!["a1.txt"]);
    }

    #[test]
    fn the_binary_formats_the_staged_files_and_the_hook_stages_the_result() {
        let hooked = Hooked::with_binary();
        hooked.repo.write(
            "_rusu/project.toml",
            "[[staged]]\nname = 'shout'\nfiles = '*.txt'\nrun = ['sh', '-c', 'for f; do tr a-z A-Z < \"$f\" > \"$f.new\" && mv \"$f.new\" \"$f\"; done', 'sh']\n",
        );
        hooked.repo.git(&["add", "_rusu/project.toml"]);
        hooked.repo.write("note.txt", "quiet\n");
        hooked.repo.write("other.md", "quiet\n");
        hooked.repo.git(&["add", "note.txt", "other.md"]);
        let output = hooked.commit("shout");
        assert!(output.status.success(), "{}", text(&output));
        assert_eq!(hooked.repo.git(&["show", "HEAD:note.txt"]), "QUIET");
        assert_eq!(hooked.repo.git(&["show", "HEAD:other.md"]), "quiet");
        assert_eq!(hooked.repo.git(&["status", "--porcelain"]), "");
    }

    #[test]
    fn a_failing_rule_aborts_the_commit_through_the_binary() {
        let hooked = Hooked::with_binary();
        hooked.repo.write("_rusu/project.toml", "[[staged]]\nname = 'refuses'\nfiles = '*.txt'\nrun = ['false']\n");
        hooked.repo.write("note.txt", "x\n");
        hooked.repo.git(&["add", "_rusu/project.toml", "note.txt"]);
        let output = hooked.commit("refused");
        assert!(!output.status.success());
        let out = text(&output);
        assert!(out.contains("rusu: staged-file rule failed: refuses"), "{out}");
        assert!(out.contains("a project rule in _rusu/project.toml failed"), "{out}");
        assert_eq!(hooked.last_subject(), "base");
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

    fn recording_stub(repo: &Repo) -> (String, PathBuf) {
        let record = repo.base.join("seen");
        let path = stub_bin(repo, &format!("#!/bin/sh\necho \"$(pwd) $*\" > \"{0}.tmp\"\nmv \"{0}.tmp\" \"{0}\"\n", record.display()));
        (path, record)
    }

    #[test]
    fn post_commit_checks_drift_from_the_root() {
        let repo = Repo::new();
        repo.write("_rusu/plans/README.md", "# plans\n");
        repo.write("deep/file", "x");
        let (path, record) = recording_stub(&repo);
        post_commit(&repo, "deep", &path);
        assert_eq!(wait_for(&record), format!("{} drift check\n", repo.root.display()));
    }

    #[test]
    fn post_commit_skips_a_repository_without_plans() {
        let repo = Repo::new();
        let (path, record) = recording_stub(&repo);
        post_commit(&repo, "", &path);
        std::thread::sleep(Duration::from_millis(500));
        assert!(!record.exists());
    }
}

#[test]
fn a_regular_expression_in_files_is_refused() {
    let repo = Repo::new();
    for files in [r"\.py$", r"^src/.*\.rs", "src/.*rs$"] {
        let cause = refusal(staged(&repo, &rule("old rule", files, &["true"], None), &["src/a.py"]));
        assert_eq!(
            cause,
            format!("_rusu/project.toml: [[staged]] entry 1 (old rule) has a regular expression in files ({files}); files is a glob such as *.py")
        );
    }
    assert!(staged(&repo, &rule("glob", "(group)/*+*.py", &["true"], None), &["src/a.py"]).is_ok());
}

#[test]
fn a_rule_whose_command_is_empty_is_refused() {
    let repo = Repo::new();
    let cause = refusal(staged(&repo, "[[staged]]\nname = 'n'\nfiles = '*.py'\nrun = ['']\n", &["src/a.py"]));
    assert_eq!(cause, "_rusu/project.toml: [[staged]] entry 1 (n) needs run, a non-empty list of command parts");
}

#[cfg(unix)]
mod without_the_binary {
    use std::os::unix::fs::PermissionsExt;
    use std::process::{Command, Output};

    use rusu::hooks::install;

    use super::support::{stderr, Repo};

    fn path_without_rusu() -> String {
        let inherited = std::env::var("PATH").unwrap();
        let kept: Vec<&str> = inherited.split(':').filter(|folder| !std::path::Path::new(folder).join("rusu").exists()).collect();
        kept.join(":")
    }

    fn place(repo: &Repo, name: &str, source: &str) {
        let hooks = repo.path(".git/hooks");
        std::fs::create_dir_all(&hooks).unwrap();
        std::fs::write(hooks.join(name), source).unwrap();
        std::fs::set_permissions(hooks.join(name), std::fs::Permissions::from_mode(0o755)).unwrap();
    }

    fn commit(repo: &Repo) -> Output {
        Command::new("git")
            .args(["commit", "--quiet", "-m", "change"])
            .current_dir(&repo.root)
            .env("PATH", path_without_rusu())
            .env_remove("GIT_DIR")
            .env_remove("GIT_WORK_TREE")
            .env_remove("GIT_INDEX_FILE")
            .output()
            .unwrap()
    }

    #[test]
    fn pre_commit_aborts_and_says_the_binary_is_missing() {
        let repo = Repo::new();
        repo.write("_rusu/project.toml", "");
        repo.commit("base");
        place(&repo, "pre-commit", install::PRE_COMMIT);
        repo.write("src/a.py", "a");
        repo.git(&["add", "src/a.py"]);
        let before = repo.head();
        let output = commit(&repo);
        assert!(!output.status.success());
        assert!(stderr(&output).contains("rusu is not on PATH, so the rules in _rusu/project.toml cannot run"), "{}", stderr(&output));
        assert_eq!(repo.head(), before);
    }

    #[test]
    fn pre_commit_passes_without_the_binary_when_the_project_has_no_rules_file() {
        let repo = Repo::new();
        place(&repo, "pre-commit", install::PRE_COMMIT);
        repo.write("src/a.py", "a");
        repo.git(&["add", "src/a.py"]);
        assert!(commit(&repo).status.success());
    }

    #[test]
    fn post_commit_lets_the_commit_stand_and_says_drift_is_not_checked() {
        let repo = Repo::new();
        repo.write("_rusu/plans/README.md", "# plans");
        repo.commit("base");
        place(&repo, "post-commit", install::POST_COMMIT);
        repo.write("src/a.py", "a");
        repo.git(&["add", "src/a.py"]);
        let before = repo.head();
        let output = commit(&repo);
        assert!(output.status.success());
        assert!(stderr(&output).contains("post-commit: rusu is not on PATH, so drift is not checked."), "{}", stderr(&output));
        assert_ne!(repo.head(), before);
    }
}

#[test]
fn check_passes_on_the_hooks_this_command_wrote_and_on_a_clone_without_hooks() {
    let repo = Repo::new();
    let _ = std::fs::remove_dir_all(hooks_dir(&repo));
    assert_eq!(repo.run(&["hooks", "check"]), Ok(String::new()));
    repo.run(&["hooks", "install"]).unwrap();
    assert_eq!(repo.run(&["hooks", "check"]), Ok(String::new()));
    plant(&repo, "pre-commit", &install::PRE_COMMIT.replace('\n', "\r\n"));
    assert_eq!(repo.run(&["hooks", "check"]), Ok(String::new()));
    assert_eq!(repo.run(&["hooks", "check", "extra"]), Err(Error::Usage(rusu::hooks::check::USAGE.to_string())));
}

#[test]
fn check_names_a_hook_of_rusu_that_differs_from_the_one_this_command_carries() {
    let repo = Repo::new();
    repo.run(&["hooks", "install"]).unwrap();
    plant(&repo, "post-commit", "#!/bin/sh\nhook_marker=\"rusu-post-commit-hook\"\nuv run run_coverage\n");
    assert_eq!(
        refusal(repo.run(&["hooks", "check"])),
        "the post-commit hook of this clone is not the one this command carries: run `rusu hooks install`"
    );
    plant(&repo, "pre-commit", "#!/bin/sh\nhook_marker=\"rusu-pre-commit-hook\"\n");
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
mod with_a_stale_hook {
    use std::os::unix::fs::PermissionsExt;
    use std::path::Path;
    use std::process::Command;

    use rusu::hooks::install;

    use super::support::{stderr, Repo};

    fn place(repo: &Repo, name: &str, source: &str) {
        let hooks = repo.path(".git/hooks");
        std::fs::create_dir_all(&hooks).unwrap();
        std::fs::write(hooks.join(name), source).unwrap();
        std::fs::set_permissions(hooks.join(name), std::fs::Permissions::from_mode(0o755)).unwrap();
    }

    #[test]
    fn a_commit_is_aborted_until_the_hooks_are_written_again() {
        let repo = Repo::new();
        place(&repo, "pre-commit", install::PRE_COMMIT);
        place(&repo, "post-commit", "#!/bin/sh\nhook_marker=\"rusu-post-commit-hook\"\nexit 0\n");
        repo.write("src/a.py", "a");
        repo.git(&["add", "src/a.py"]);
        let before = repo.head();
        let binary_dir = Path::new(env!("CARGO_BIN_EXE_rusu")).parent().unwrap();
        let path = format!("{}:{}", binary_dir.display(), std::env::var("PATH").unwrap());
        let commit = || {
            Command::new("git")
                .args(["commit", "--quiet", "-m", "change"])
                .current_dir(&repo.root)
                .env("PATH", &path)
                .env_remove("GIT_DIR")
                .env_remove("GIT_WORK_TREE")
                .env_remove("GIT_INDEX_FILE")
                .output()
                .unwrap()
        };
        let refused = commit();
        assert!(!refused.status.success());
        assert_eq!(
            stderr(&refused),
            "rusu: the post-commit hook of this clone is not the one this command carries: run `rusu hooks install`\n"
        );
        assert_eq!(repo.head(), before);
        assert!(repo.binary("", &["hooks", "install"]).output().unwrap().status.success());
        assert!(commit().status.success());
        assert_ne!(repo.head(), before);
    }
}

#[cfg(unix)]
mod with_a_partly_staged_file {
    use std::os::unix::fs::PermissionsExt;
    use std::path::Path;
    use std::process::Command;

    use rusu::hooks::install;

    use super::support::{stderr, Repo};

    fn commit(repo: &Repo) {
        let hooks = repo.path(".git/hooks");
        std::fs::create_dir_all(&hooks).unwrap();
        std::fs::write(hooks.join("pre-commit"), install::PRE_COMMIT).unwrap();
        std::fs::set_permissions(hooks.join("pre-commit"), std::fs::Permissions::from_mode(0o755)).unwrap();
        let binary_dir = Path::new(env!("CARGO_BIN_EXE_rusu")).parent().unwrap();
        let output = Command::new("git")
            .args(["commit", "--quiet", "-m", "change"])
            .current_dir(&repo.root)
            .env("PATH", format!("{}:{}", binary_dir.display(), std::env::var("PATH").unwrap()))
            .env_remove("GIT_DIR")
            .env_remove("GIT_WORK_TREE")
            .env_remove("GIT_INDEX_FILE")
            .output()
            .unwrap();
        assert!(output.status.success(), "{}", stderr(&output));
    }

    fn staged_then_edited(rules: &str) -> Repo {
        let repo = Repo::new();
        repo.write("_rusu/project.toml", rules);
        repo.write("notes.txt", "base\n");
        repo.commit("base");
        repo.write("notes.txt", "base\nstaged\n");
        repo.git(&["add", "notes.txt"]);
        repo.write("notes.txt", "base\nstaged\nnot staged\n");
        repo
    }

    #[test]
    fn an_edit_that_is_not_staged_stays_out_of_the_commit_when_no_rule_rewrites_the_file() {
        for rules in [
            "",
            "[[staged]]\nname = 'other files'\nfiles = '*.rs'\nrun = ['true']\n",
            "[[staged]]\nname = 'leaves it'\nfiles = '*.txt'\nrun = ['true']\n",
        ] {
            let repo = staged_then_edited(rules);
            commit(&repo);
            assert_eq!(repo.git(&["show", "HEAD:notes.txt"]), "base\nstaged");
            assert_eq!(repo.read("notes.txt").unwrap(), "base\nstaged\nnot staged\n");
            assert_eq!(repo.git(&["diff", "--name-only"]), "notes.txt");
        }
    }

    #[test]
    fn a_file_a_rule_rewrites_is_staged_as_the_rule_left_it() {
        let repo = staged_then_edited("[[staged]]\nname = 'append'\nfiles = '*.txt'\nrun = ['sh', '-c', 'for f; do echo formatted >> \"$f\"; done', '--']\n");
        commit(&repo);
        assert_eq!(repo.git(&["show", "HEAD:notes.txt"]), "base\nstaged\nnot staged\nformatted");
    }
}
