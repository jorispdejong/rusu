mod support;

use std::path::Path;

use rusu::error::Error;
use support::{git, put, text, Folder};

fn commit(folder: &Path, tag: &str) {
    git(folder, &["add", "--all"]);
    git(folder, &["commit", "--quiet", "--no-verify", "-m", tag]);
    git(folder, &["tag", tag]);
}

fn source() -> Folder {
    let folder = Folder::new("source");
    git(&folder.0, &["init", "--quiet"]);
    put(&folder.0, "engine/docs/recursive-planning/INSTRUCTIONS.md", "old manual\n");
    put(&folder.0, "library/prompts/base.md", "prompt\n");
    put(&folder.0, "engine/scripts/plans/tool.py", "tool\n");
    put(&folder.0, "engine/root/AGENTS.md", "entry\n");
    put(&folder.0, "engine/root/.claude/settings.json", "{}\n");
    put(&folder.0, "library/conventions/template.md", "template\n");
    commit(&folder.0, "v0.1.0");
    put(&folder.0, "engine/docs/recursive-planning/INSTRUCTIONS.md", "new manual\n");
    commit(&folder.0, "v0.2.0");
    put(&folder.0, "engine/docs/recursive-planning/INSTRUCTIONS.md", "unreleased manual\n");
    git(&folder.0, &["add", "--all"]);
    git(&folder.0, &["commit", "--quiet", "--no-verify", "-m", "unreleased"]);
    folder
}

fn project() -> Folder {
    let folder = Folder::new("project");
    git(&folder.0, &["init", "--quiet"]);
    folder
}

#[test]
fn places_the_newest_version_and_records_it() {
    let source = source();
    let project = project();
    let address = source.0.display().to_string();
    assert_eq!(rusu::init::execute(&project.0, &address), Ok(format!("installed: Rusu 0.2.0 from {address}")));
    assert_eq!(text(&project.0, "_rusu/docs/recursive-planning/INSTRUCTIONS.md"), "new manual\n");
    assert_eq!(text(&project.0, "_rusu/prompts/base.md"), "prompt\n");
    assert!(!project.0.join("_rusu/conventions").exists());
    assert_eq!(text(&project.0, "_rusu/_scripts/plans/tool.py"), "tool\n");
    assert_eq!(text(&project.0, "AGENTS.md"), "entry\n");
    assert_eq!(text(&project.0, ".claude/settings.json"), "{}\n");
    assert!(!project.0.join("library").exists());
    assert!(!project.0.join("engine").exists());
    let record = rusu::record::read(&project.0.join(rusu::record::RECORD_PATH)).unwrap();
    assert_eq!((record.source, record.version.to_string()), (address, "0.2.0".to_string()));
}

#[test]
fn leaves_a_root_file_the_project_holds_and_names_it() {
    let source = source();
    let project = project();
    put(&project.0, "AGENTS.md", "the project's own entry\n");
    put(&project.0, ".claude/settings.json", "{}\n");
    let address = source.0.display().to_string();
    assert_eq!(
        rusu::init::execute(&project.0, &address),
        Ok(format!("installed: Rusu 0.2.0 from {address}\nleft as the project holds them:\n  AGENTS.md"))
    );
    assert_eq!(text(&project.0, "AGENTS.md"), "the project's own entry\n");
}

#[test]
fn replaces_an_engine_folder_whole_when_no_record_exists() {
    let source = source();
    let project = project();
    put(&project.0, "_rusu/docs/stale.md", "stale\n");
    put(&project.0, "_rusu/PROJECT.md", "the project manual\n");
    rusu::init::execute(&project.0, &source.0.display().to_string()).unwrap();
    assert!(!project.0.join("_rusu/docs/stale.md").exists());
    assert_eq!(text(&project.0, "_rusu/PROJECT.md"), "the project manual\n");
}

#[test]
fn refuses_a_project_that_holds_a_record() {
    let source = source();
    let project = project();
    let address = source.0.display().to_string();
    rusu::init::execute(&project.0, &address).unwrap();
    put(&project.0, "_rusu/docs/recursive-planning/INSTRUCTIONS.md", "edited\n");
    assert_eq!(rusu::init::execute(&project.0, &address), Err(Error::Installed("0.2.0".to_string())));
    assert_eq!(text(&project.0, "_rusu/docs/recursive-planning/INSTRUCTIONS.md"), "edited\n");
}

#[test]
fn refuses_a_folder_that_is_no_repository() {
    let source = source();
    let folder = Folder::new("plain");
    assert_eq!(
        rusu::init::execute(&folder.0, &source.0.display().to_string()),
        Err(Error::NoRepository(folder.0.display().to_string()))
    );
    assert!(!folder.0.join("_rusu").exists());
}

#[test]
fn refuses_a_source_without_an_engine() {
    let folder = Folder::new("empty-source");
    git(&folder.0, &["init", "--quiet"]);
    put(&folder.0, "file.txt", "content\n");
    commit(&folder.0, "v0.1.0");
    let project = project();
    let address = folder.0.display().to_string();
    assert_eq!(rusu::init::execute(&project.0, &address), Err(Error::NoEngine(address, "0.1.0".to_string(), "engine/docs".to_string())));
    assert!(!project.0.join("_rusu").exists());
}

#[test]
fn leaves_a_prompt_the_project_holds_and_names_it() {
    let source = source();
    let project = project();
    put(&project.0, "_rusu/prompts/base.md", "the project's own prompt\n");
    let address = source.0.display().to_string();
    assert_eq!(
        rusu::init::execute(&project.0, &address),
        Ok(format!("installed: Rusu 0.2.0 from {address}\nleft as the project holds them:\n  _rusu/prompts/base.md"))
    );
    assert_eq!(text(&project.0, "_rusu/prompts/base.md"), "the project's own prompt\n");
}

#[test]
fn places_a_version_that_holds_no_scripts_folder() {
    let source = source();
    std::fs::remove_dir_all(source.0.join("engine/scripts")).unwrap();
    commit(&source.0, "v0.3.0");
    let project = project();
    let address = source.0.display().to_string();
    assert_eq!(rusu::init::execute(&project.0, &address), Ok(format!("installed: Rusu 0.3.0 from {address}")));
    assert_eq!(text(&project.0, "_rusu/docs/recursive-planning/INSTRUCTIONS.md"), "unreleased manual\n");
    assert!(!project.0.join("_rusu/_scripts").exists());
}

fn source_with_an_import() -> Folder {
    let source = source();
    put(&source.0, "engine/root/CLAUDE.md", "@AGENTS.md\n");
    put(&source.0, "engine/root/_rusu/.gitignore", "/USER.md\n/user/\n");
    commit(&source.0, "v0.3.0");
    source
}

fn install(project: &Folder) -> String {
    let source = source_with_an_import();
    let address = source.0.display().to_string();
    rusu::init::execute(&project.0, &address).unwrap().replace(&address, "<source>")
}

#[test]
fn places_the_import_and_keeps_the_user_instructions_out_of_git() {
    let project = project();
    assert_eq!(install(&project), "installed: Rusu 0.3.0 from <source>");
    assert_eq!(text(&project.0, "CLAUDE.md"), "@AGENTS.md\n");
    put(&project.0, "_rusu/USER.md", "me\n");
    put(&project.0, "_rusu/user/detail.md", "me\n");
    git(&project.0, &["check-ignore", "--quiet", "_rusu/USER.md"]);
    git(&project.0, &["check-ignore", "--quiet", "_rusu/user/detail.md"]);
}

#[test]
fn adds_the_import_to_a_file_of_the_project_and_keeps_its_lines() {
    let project = project();
    put(&project.0, "CLAUDE.md", "the project's own rules\n");
    assert_eq!(install(&project), "installed: Rusu 0.3.0 from <source>\nadded the line @AGENTS.md to CLAUDE.md");
    assert_eq!(text(&project.0, "CLAUDE.md"), "@AGENTS.md\n\nthe project's own rules\n");
}

#[test]
fn leaves_a_file_that_already_imports_the_entry() {
    let project = project();
    put(&project.0, "CLAUDE.md", "the project's own rules\n\n@AGENTS.md\n");
    assert_eq!(install(&project), "installed: Rusu 0.3.0 from <source>");
    assert_eq!(text(&project.0, "CLAUDE.md"), "the project's own rules\n\n@AGENTS.md\n");
}

#[test]
fn replaces_a_copy_of_the_entry_with_the_import() {
    let project = project();
    put(&project.0, "AGENTS.md", "the project's own entry\n");
    put(&project.0, "CLAUDE.md", "the project's own entry\n");
    assert_eq!(install(&project), "installed: Rusu 0.3.0 from <source>\nleft as the project holds them:\n  AGENTS.md");
    assert_eq!(text(&project.0, "CLAUDE.md"), "@AGENTS.md\n");
    assert_eq!(text(&project.0, "AGENTS.md"), "the project's own entry\n");
}

#[cfg(unix)]
#[test]
fn never_writes_through_a_link() {
    let project = project();
    put(&project.0, "AGENTS.md", "the project's own entry\n");
    std::os::unix::fs::symlink("AGENTS.md", project.0.join("CLAUDE.md")).unwrap();
    install(&project);
    assert_eq!(text(&project.0, "AGENTS.md"), "the project's own entry\n");
    assert_eq!(text(&project.0, "CLAUDE.md"), "@AGENTS.md\n");

    let other = self::project();
    put(&other.0, "rules.md", "rules\n");
    std::os::unix::fs::symlink("rules.md", other.0.join("CLAUDE.md")).unwrap();
    assert_eq!(install(&other), "installed: Rusu 0.3.0 from <source>\nleft as the project holds them:\n  CLAUDE.md");
    assert_eq!(text(&other.0, "rules.md"), "rules\n");
}

#[test]
fn installs_the_git_hook_and_names_a_hook_of_the_project() {
    let project = project();
    install(&project);
    assert_eq!(text(&project.0, ".git/hooks/post-commit"), rusu::hooks::install::POST_COMMIT);
    let other = self::project();
    put(&other.0, ".git/hooks/post-commit", "echo the project's own hook\n");
    let out = install(&other);
    assert!(out.contains("the git hook is not installed: a different post-commit hook already exists"), "{out}");
    assert_eq!(text(&other.0, ".git/hooks/post-commit"), "echo the project's own hook\n");
    assert!(other.0.join(rusu::record::RECORD_PATH).is_file());
}
