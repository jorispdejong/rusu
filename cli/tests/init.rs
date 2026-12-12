use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicU32, Ordering};

use rusu::error::Error;

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct Folder(PathBuf);

impl Folder {
    fn new(name: &str) -> Folder {
        let number = COUNTER.fetch_add(1, Ordering::SeqCst);
        let path = std::env::temp_dir().join(format!("rusu-test-init-{}-{number}-{name}", std::process::id()));
        std::fs::create_dir_all(&path).unwrap();
        Folder(path)
    }
}

impl Drop for Folder {
    fn drop(&mut self) {
        let _ = Command::new("git").current_dir(&self.0).args(["gc", "--quiet"]).output();
        let _ = std::fs::remove_dir_all(&self.0);
    }
}

fn git(folder: &Path, args: &[&str]) {
    let output = Command::new("git")
        .current_dir(folder)
        .args(["-c", "user.name=test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", "-c", "tag.gpgsign=false"])
        .args(args)
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .unwrap();
    assert!(output.status.success(), "git {args:?}: {}", String::from_utf8_lossy(&output.stderr));
}

fn put(folder: &Path, path: &str, text: &str) {
    let target = folder.join(path);
    std::fs::create_dir_all(target.parent().unwrap()).unwrap();
    std::fs::write(target, text).unwrap();
}

fn text(folder: &Path, path: &str) -> String {
    std::fs::read_to_string(folder.join(path)).unwrap()
}

fn commit(folder: &Path, tag: &str) {
    git(folder, &["add", "--all"]);
    git(folder, &["commit", "--quiet", "--no-verify", "-m", tag]);
    git(folder, &["tag", tag]);
}

fn source() -> Folder {
    let folder = Folder::new("source");
    git(&folder.0, &["init", "--quiet"]);
    put(&folder.0, "engine/docs/plans/INSTRUCTIONS.md", "old manual\n");
    put(&folder.0, "library/prompts/base.md", "prompt\n");
    put(&folder.0, "engine/scripts/plans/tool.py", "tool\n");
    put(&folder.0, "engine/root/AGENTS.md", "entry\n");
    put(&folder.0, "engine/root/.claude/settings.json", "{}\n");
    put(&folder.0, "library/conventions/template.md", "template\n");
    commit(&folder.0, "v0.1.0");
    put(&folder.0, "engine/docs/plans/INSTRUCTIONS.md", "new manual\n");
    commit(&folder.0, "v0.2.0");
    put(&folder.0, "engine/docs/plans/INSTRUCTIONS.md", "unreleased manual\n");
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
    assert_eq!(text(&project.0, "_rusu/docs/plans/INSTRUCTIONS.md"), "new manual\n");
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
    put(&project.0, "_rusu/docs/plans/INSTRUCTIONS.md", "edited\n");
    assert_eq!(rusu::init::execute(&project.0, &address), Err(Error::Installed("0.2.0".to_string())));
    assert_eq!(text(&project.0, "_rusu/docs/plans/INSTRUCTIONS.md"), "edited\n");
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
    assert_eq!(text(&project.0, "_rusu/docs/plans/INSTRUCTIONS.md"), "unreleased manual\n");
    assert!(!project.0.join("_rusu/_scripts").exists());
}
