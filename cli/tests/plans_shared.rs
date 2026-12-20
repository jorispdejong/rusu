mod support;

use std::path::Path;

use rusu::plans::{plan_md, tree};
use rusu::{files, git, paths};
use support::{git_in, refusal, stdout, Repo};

#[test]
fn finds_the_root_from_a_folder_below_it() {
    let repo = Repo::new();
    repo.write("a/b/file", "x");
    assert_eq!(git::repo_root(&repo.path("a/b")).unwrap(), repo.root);
}

#[test]
fn the_root_ignores_the_git_dir_a_hook_exports() {
    let repo = Repo::new();
    repo.write("_rusu/sub/file", "x");
    let git_dir = repo.git(&["rev-parse", "--absolute-git-dir"]);
    let output = repo.binary("_rusu/sub", &["plans", "find", "term"]).env("GIT_DIR", git_dir).output().unwrap();
    assert!(output.status.success());
    assert_eq!(stdout(&output), "no plans cover files matching: term\n");
}

#[test]
fn the_root_of_a_linked_worktree_is_the_worktree() {
    let repo = Repo::new();
    let worktree = repo.base.join("linked-worktree");
    repo.git(&["worktree", "add", "--quiet", worktree.to_str().unwrap(), "-b", "wt-branch"]);
    std::fs::create_dir_all(worktree.join("_rusu/sub")).unwrap();
    assert_eq!(git::repo_root(&worktree.join("_rusu/sub")).unwrap(), worktree);
    let git_dir = git_in(&worktree, &["rev-parse", "--absolute-git-dir"]);
    std::fs::create_dir_all(worktree.join("_rusu/plans")).unwrap();
    std::fs::write(worktree.join("_rusu/plans/coverage.json"), r#"{"p.md": {"only/in/worktree.rs": "a"}}"#).unwrap();
    let output = repo
        .binary("", &["plans", "find", "worktree"])
        .current_dir(worktree.join("_rusu/sub"))
        .env("GIT_DIR", git_dir)
        .output()
        .unwrap();
    assert!(stdout(&output).contains("_rusu/plans/p.md"));
}

#[test]
fn a_path_argument_is_read_against_the_start_folder_and_the_root() {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.write("tools/own.txt", "x");
    let tools = repo.path("tools");
    assert_eq!(paths::resolve_arg("src/a.py", &tools, &repo.root).unwrap(), repo.path("src/a.py"));
    assert_eq!(paths::resolve_arg("own.txt", &tools, &repo.root).unwrap(), repo.path("tools/own.txt"));
    assert_eq!(paths::resolve_arg("../src/a.py", &tools, &repo.root).unwrap(), repo.path("src/a.py"));
    assert_eq!(paths::resolve_arg(repo.path("src/a.py").to_str().unwrap(), &tools, &repo.root).unwrap(), repo.path("src/a.py"));
}

#[test]
fn a_path_that_exists_nowhere_is_read_against_the_root_unless_only_the_start_lands_inside() {
    let repo = Repo::new();
    repo.write("tools/own.txt", "x");
    let tools = repo.path("tools");
    assert_eq!(paths::resolve_arg("gone/file", &tools, &repo.root).unwrap(), repo.path("gone/file"));
    assert_eq!(paths::resolve_arg("../gone/file", &tools, &repo.root).unwrap(), repo.path("gone/file"));
}

#[test]
fn a_path_that_exists_twice_as_different_files_is_refused() {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.write("tools/src/a.py", "different");
    let cause = refusal(paths::resolve_arg("src/a.py", &repo.path("tools"), &repo.root).map(|path| path.display().to_string()));
    assert!(cause.starts_with("ambiguous path 'src/a.py': it exists both relative to the current directory ("));
    assert!(cause.ends_with("Pass an absolute path to disambiguate."));
}

#[test]
fn a_path_is_compared_with_its_links_followed() {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    #[cfg(unix)]
    {
        std::os::unix::fs::symlink(repo.path("src"), repo.base.join("link")).unwrap();
        assert_eq!(paths::real(&repo.base.join("link/a.py")), repo.path("src/a.py"));
        assert_eq!(paths::real(&repo.base.join("link/missing/deeper.py")), repo.path("src/missing/deeper.py"));
    }
    assert_eq!(paths::relative(&repo.path("src/./a.py"), &repo.root).unwrap(), "src/a.py");
    assert_eq!(paths::relative(&repo.root, &repo.root).unwrap(), ".");
    assert!(refusal(paths::relative(&repo.base, &repo.root)).contains("is outside the repository"));
}

#[test]
fn a_plan_argument_is_a_plan_file_inside_the_plan_tree() {
    let repo = Repo::new();
    repo.write("_rusu/plans/a/p.md", "# p");
    repo.write("_rusu/plans/a/README.md", "# readme");
    repo.write("_rusu/plans/a/notes.txt", "x");
    repo.write("docs/p.md", "# p");
    let resolve = |raw: &str| plan_md::resolve(raw, &repo.root, &repo.root).map(|path| path.display().to_string());
    assert_eq!(resolve("_rusu/plans/a/p.md"), Ok(repo.path("_rusu/plans/a/p.md").display().to_string()));
    assert_eq!(
        refusal(resolve("_rusu/plans/a/README.md")),
        "a README.md covers no code (it is pure coordination): _rusu/plans/a/README.md; name a plan .md instead"
    );
    assert_eq!(refusal(resolve("_rusu/plans/a/notes.txt")), "not a .md file: _rusu/plans/a/notes.txt");
    assert_eq!(refusal(resolve("docs/p.md")), "docs/p.md is not inside the plan tree (_rusu/plans/)");
    assert_eq!(refusal(resolve("_rusu/plans/a/gone.md")), "plan .md not found: _rusu/plans/a/gone.md");
    assert_eq!(refusal(resolve("../outside.md")), "plan .md is outside the repository: ../outside.md");
    assert!(plan_md::validate_arg("_rusu/plans/a/gone.md", &repo.root, &repo.root).is_ok());
}

#[test]
fn the_boundary_is_written_sorted_with_line_feeds_and_read_back() {
    let repo = Repo::new();
    std::fs::create_dir_all(repo.path("_rusu/plans")).unwrap();
    assert_eq!(tree::read_boundary(&repo.root).unwrap(), tree::Boundary::default());
    tree::ensure_boundary(&repo.root).unwrap();
    assert_eq!(repo.read("_rusu/plans/boundary.json").unwrap(), "{\n  \"include\": [],\n  \"exclude\": []\n}\n");
    let include = ["web".to_string(), "api".to_string()].into_iter().collect();
    let exclude = ["web/vendor".to_string()].into_iter().collect();
    tree::write_boundary(&repo.root, &include, &exclude).unwrap();
    assert_eq!(
        repo.read("_rusu/plans/boundary.json").unwrap(),
        "{\n  \"include\": [\n    \"api\",\n    \"web\"\n  ],\n  \"exclude\": [\n    \"web/vendor\"\n  ]\n}\n"
    );
    tree::ensure_boundary(&repo.root).unwrap();
    let boundary = tree::read_boundary(&repo.root).unwrap();
    assert_eq!(boundary.include, ["api", "web"]);
    assert_eq!(boundary.exclude, ["web/vendor"]);
    assert!(!repo.path("_rusu/plans/boundary.json.tmp").exists());
    repo.write("_rusu/plans/boundary.json", r#"{"include": "web"}"#);
    assert!(refusal(tree::read_boundary(&repo.root).map(|_| String::new())).ends_with("boundary.json: key include is not a list of paths"));
}

#[test]
fn the_files_in_scope_are_the_tracked_files_of_the_includes_without_the_excludes_and_the_rusu_folder() {
    let repo = Repo::new();
    repo.write("web/a.ts", "a");
    repo.write("web/vendor/b.ts", "b");
    repo.write("api/c.py", "c");
    repo.write("_rusu/plans/p.md", "# p");
    repo.write("web/ignored.log", "x");
    repo.commit("files");
    repo.write(".gitignore", "*.log\n");
    repo.write("web/untracked.ts", "x");
    let boundary = tree::Boundary {
        include: vec![".".to_string()],
        exclude: vec!["web/vendor".to_string()],
    };
    let scope: Vec<String> = tree::in_scope_files(&boundary, &repo.root).unwrap().into_iter().collect();
    assert_eq!(scope, ["api/c.py", "web/a.ts"]);
    assert!(tree::in_scope_files(&tree::Boundary::default(), &repo.root).unwrap().is_empty());
}

#[test]
fn the_git_reads_answer_for_the_named_paths() {
    let repo = Repo::new();
    repo.write("src/a.rs", "a");
    repo.write("src/b.rs", "b");
    let head = repo.commit("files");
    repo.write("src/b.rs", "changed");
    repo.write("src/new.rs", "n");
    let src = ["src".to_string()];
    assert_eq!(git::head(&repo.root).unwrap(), head);
    assert_eq!(git::tracked_files(&repo.root, &src).unwrap(), ["src/a.rs", "src/b.rs"]);
    assert_eq!(git::untracked_files(&repo.root, &src).unwrap(), ["src/new.rs"]);
    assert_eq!(git::dirty_files(&repo.root, &src).unwrap(), ["src/b.rs"]);
    assert!(git::live_paths(&repo.root).unwrap().contains("src/a.rs"));
    let absent = "0".repeat(head.len());
    let known = git::known_commits(&repo.root, &[head.clone(), absent]).unwrap();
    assert_eq!(known.into_iter().collect::<Vec<_>>(), [head]);
    assert!(refusal(git::tracked_files(Path::new("/"), &src).map(|_| String::new())).starts_with("git ls-files failed for src"));
}

#[test]
fn the_commit_hint_names_the_root_and_the_written_file() {
    let repo = Repo::new();
    let written = repo.write("_rusu/plans/a/coverage.json", "{}");
    let hint = tree::commit_hint(&written, &repo.root, "Stamp coverage").unwrap();
    assert_eq!(
        hint,
        format!(
            "next, from {}:\n  git add _rusu/plans/a/coverage.json\n  git commit -m 'Stamp coverage' -- _rusu/plans/a/coverage.json",
            repo.root.display()
        )
    );
}

#[test]
fn a_write_leaves_no_temporary_file_and_replaces_the_file_whole() {
    let repo = Repo::new();
    let path = repo.write("_rusu/plans/coverage.json", "old");
    files::write_atomically(&path, "new\n").unwrap();
    assert_eq!(repo.read("_rusu/plans/coverage.json").unwrap(), "new\n");
    let names: Vec<String> = std::fs::read_dir(repo.path("_rusu/plans"))
        .unwrap()
        .map(|entry| entry.unwrap().file_name().to_string_lossy().to_string())
        .collect();
    assert_eq!(names, ["coverage.json"]);
}
