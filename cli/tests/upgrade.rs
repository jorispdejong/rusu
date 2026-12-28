mod support;

use std::path::Path;
use std::process::Command;

use rusu::error::Error;
use rusu::version::Version;
use support::{git, put, text, Folder};

fn commit(folder: &Path, message: &str) {
    git(folder, &["add", "--all"]);
    git(folder, &["commit", "--quiet", "--no-verify", "-m", message]);
}

fn recorded(project: &Path) -> String {
    rusu::record::read(&project.join(rusu::record::RECORD_PATH)).unwrap().version.to_string()
}

struct World {
    source: Folder,
    project: Folder,
}

fn world() -> World {
    let source = Folder::new("source");
    git(&source.0, &["init", "--quiet"]);
    put(&source.0, "engine/docs/MANUAL.md", "one\ntwo\nthree\n");
    put(&source.0, "engine/docs/GONE.md", "leaves in the next version\n");
    put(&source.0, "engine/docs/UPGRADE.md", "# Upgrade\n\nThe manual of the old version.\n");
    put(&source.0, "engine/scripts/tool.py", "tool\n");
    put(&source.0, "engine/root/AGENTS.md", "entry\n");
    put(&source.0, "engine/root/.claude/settings.json", "{}\n");
    commit(&source.0, "first version");
    git(&source.0, &["tag", "v0.1.0"]);

    let project = Folder::new("project");
    git(&project.0, &["init", "--quiet"]);
    put(&project.0, ".gitignore", ".venv/\n");
    rusu::init::execute(&project.0, &source.0.display().to_string(), None).unwrap();
    commit(&project.0, "install rusu");

    put(&source.0, "engine/docs/MANUAL.md", "one\ntwo\nthree\nfour\n");
    put(&source.0, "engine/docs/UPGRADE.md", "# Upgrade\n\nThe manual of the new version.\n");
    std::fs::remove_file(source.0.join("engine/docs/GONE.md")).unwrap();
    put(&source.0, "engine/docs/ADDED.md", "arrives in the next version\n");
    commit(&source.0, "add a fourth line, because three were too few");
    git(&source.0, &["tag", "v0.2.0"]);
    World { source, project }
}

fn open(world: &World) -> Result<String, Error> {
    rusu::upgrade::open(&world.project.0, None)
}

#[test]
fn overwrites_an_untouched_copy_without_a_workspace() {
    let world = world();
    put(&world.project.0, "_rusu/_scripts/.venv/state", "local\n");
    put(&world.project.0, "AGENTS.md", "the project's own entry\n");
    assert_eq!(open(&world), Ok("upgraded: 0.1.0 -> 0.2.0".to_string()));
    assert_eq!(text(&world.project.0, "_rusu/docs/MANUAL.md"), "one\ntwo\nthree\nfour\n");
    assert_eq!(text(&world.project.0, "_rusu/docs/ADDED.md"), "arrives in the next version\n");
    assert!(!world.project.0.join("_rusu/docs/GONE.md").exists());
    assert_eq!(text(&world.project.0, "_rusu/_scripts/.venv/state"), "local\n");
    assert_eq!(text(&world.project.0, "AGENTS.md"), "the project's own entry\n");
    assert!(!world.project.0.join(rusu::upgrade::WORKSPACE).exists());
    assert_eq!(recorded(&world.project.0), "0.2.0");
    assert_eq!(open(&world), Ok("up to date: 0.2.0".to_string()));
}

#[test]
fn counts_a_copy_with_other_line_endings_as_untouched() {
    let world = world();
    put(&world.project.0, "_rusu/docs/MANUAL.md", "one\r\ntwo\r\nthree\r\n");
    assert_eq!(open(&world), Ok("upgraded: 0.1.0 -> 0.2.0".to_string()));
}

#[test]
fn replaces_an_untouched_root_file_the_source_changed() {
    let world = world();
    put(&world.source.0, "engine/root/AGENTS.md", "new entry\n");
    commit(&world.source.0, "reword the entry");
    git(&world.source.0, &["tag", "v0.3.0"]);
    assert_eq!(open(&world), Ok("upgraded: 0.1.0 -> 0.3.0".to_string()));
    assert_eq!(text(&world.project.0, "AGENTS.md"), "new entry\n");
    assert_eq!(text(&world.project.0, ".claude/settings.json"), "{}\n");
}

#[test]
fn opens_a_workspace_when_the_project_edited_the_engine() {
    let world = world();
    put(&world.project.0, "_rusu/docs/MANUAL.md", "zero\none\ntwo\nthree\n");
    commit(&world.project.0, "start the manual at zero");
    let opened = open(&world).unwrap();
    assert!(opened.starts_with("an upgrade to 0.2.0 is open"), "{opened}");
    let workspace = world.project.0.join(rusu::upgrade::WORKSPACE);
    assert_eq!(text(&world.project.0, "_rusu/docs/MANUAL.md"), "zero\none\ntwo\nthree\n");
    assert_eq!(recorded(&world.project.0), "0.1.0");
    assert_eq!(text(&workspace, "old/_rusu/docs/MANUAL.md"), "one\ntwo\nthree\n");
    assert_eq!(text(&workspace, "new/_rusu/docs/MANUAL.md"), "one\ntwo\nthree\nfour\n");
    assert_eq!(text(&workspace, "local/_rusu/docs/MANUAL.md"), "zero\none\ntwo\nthree\n");
    assert_eq!(text(&workspace, "merged/_rusu/docs/MANUAL.md"), "one\ntwo\nthree\nfour\n");
    assert!(!workspace.join("old/AGENTS.md").exists());
    assert!(text(&workspace, "source.diff").contains("+four"));
    assert!(text(&workspace, "project.diff").contains("+zero"));
    assert!(text(&workspace, "source-commits.txt").contains("because three were too few"));
    assert!(text(&workspace, "project-commits.txt").contains("start the manual at zero"));
    let report = text(&workspace, "UPGRADE.md");
    assert!(report.starts_with("# Upgrade\n\nThe manual of the new version.\n\n## This upgrade\n"), "{report}");
    assert!(report.contains("from version 0.1.0 to version 0.2.0"));
    assert!(report.contains("The project changed these files.\n\n- `_rusu/docs/MANUAL.md`\n"));
    assert!(report.contains("- `_rusu/docs/GONE.md`\n"));
    let status = Command::new("git")
        .current_dir(&world.project.0)
        .args(["status", "--porcelain"])
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .unwrap();
    assert_eq!(String::from_utf8_lossy(&status.stdout), "");
    assert_eq!(open(&world), Ok("an upgrade to 0.2.0 is open: read _rusu/.upgrade/UPGRADE.md".to_string()));
}

#[test]
fn finishes_by_swapping_the_merged_engine_in() {
    let world = world();
    put(&world.project.0, "_rusu/docs/MANUAL.md", "zero\none\ntwo\nthree\n");
    put(&world.project.0, "_rusu/docs/OWN.md", "a manual the project added\n");
    put(&world.project.0, "_rusu/_scripts/.venv/state", "local\n");
    commit(&world.project.0, "edit the engine");
    open(&world).unwrap();
    let workspace = world.project.0.join(rusu::upgrade::WORKSPACE);
    put(&workspace, "merged/_rusu/docs/MANUAL.md", "zero\none\ntwo\nthree\nfour\n");
    put(&workspace, "merged/_rusu/_scripts/.venv/state", "left by a test run in the workspace\n");
    put(&workspace, "merged/_rusu/_scripts/__pycache__/tool.pyc", "cache\n");
    assert_eq!(rusu::upgrade::finish(&world.project.0), Ok("upgraded: 0.1.0 -> 0.2.0".to_string()));
    assert_eq!(text(&world.project.0, "_rusu/docs/MANUAL.md"), "zero\none\ntwo\nthree\nfour\n");
    assert_eq!(text(&world.project.0, "_rusu/docs/ADDED.md"), "arrives in the next version\n");
    assert!(!world.project.0.join("_rusu/docs/GONE.md").exists());
    assert!(!world.project.0.join("_rusu/docs/OWN.md").exists());
    assert_eq!(text(&world.project.0, "_rusu/_scripts/.venv/state"), "local\n");
    assert!(!world.project.0.join("_rusu/_scripts/__pycache__").exists());
    assert!(!workspace.exists());
    assert_eq!(recorded(&world.project.0), "0.2.0");
    assert_eq!(rusu::upgrade::finish(&world.project.0), Err(Error::Upgrade("no upgrade is open".to_string())));
}

#[test]
fn hands_an_edited_root_file_to_the_merge_only_when_the_source_changed_it() {
    let world = world();
    put(&world.source.0, "engine/root/AGENTS.md", "new entry\n");
    commit(&world.source.0, "reword the entry");
    git(&world.source.0, &["tag", "v0.3.0"]);
    put(&world.project.0, "AGENTS.md", "the project's own entry\n");
    put(&world.project.0, ".claude/settings.json", "{\"own\": true}\n");
    commit(&world.project.0, "own the root files");
    assert!(open(&world).unwrap().starts_with("an upgrade to 0.3.0 is open"));
    let workspace = world.project.0.join(rusu::upgrade::WORKSPACE);
    assert_eq!(text(&workspace, "local/AGENTS.md"), "the project's own entry\n");
    assert_eq!(text(&workspace, "merged/AGENTS.md"), "new entry\n");
    assert!(!workspace.join("merged/.claude/settings.json").exists());
    put(&workspace, "merged/AGENTS.md", "the project's own entry, reworded\n");
    rusu::upgrade::finish(&world.project.0).unwrap();
    assert_eq!(text(&world.project.0, "AGENTS.md"), "the project's own entry, reworded\n");
    assert_eq!(text(&world.project.0, ".claude/settings.json"), "{\"own\": true}\n");
}

#[test]
fn refuses_to_finish_when_the_copy_changed_after_the_upgrade_opened() {
    let world = world();
    put(&world.project.0, "_rusu/docs/MANUAL.md", "zero\none\ntwo\nthree\n");
    open(&world).unwrap();
    put(&world.project.0, "_rusu/_scripts/tool.py", "edited later\n");
    let refused = rusu::upgrade::finish(&world.project.0).unwrap_err().to_string();
    assert!(refused.contains("_rusu/_scripts/tool.py") && refused.contains("rusu upgrade --abort"), "{refused}");
    assert_eq!(text(&world.project.0, "_rusu/docs/MANUAL.md"), "zero\none\ntwo\nthree\n");
    assert_eq!(recorded(&world.project.0), "0.1.0");
}

#[test]
fn aborts_without_touching_the_project() {
    let world = world();
    put(&world.project.0, "_rusu/docs/MANUAL.md", "zero\none\ntwo\nthree\n");
    open(&world).unwrap();
    assert_eq!(rusu::upgrade::abort(&world.project.0), Ok("aborted: the project's copy of the engine is unchanged".to_string()));
    assert!(!world.project.0.join(rusu::upgrade::WORKSPACE).exists());
    assert_eq!(text(&world.project.0, "_rusu/docs/MANUAL.md"), "zero\none\ntwo\nthree\n");
    assert_eq!(recorded(&world.project.0), "0.1.0");
    assert_eq!(rusu::upgrade::abort(&world.project.0), Err(Error::Upgrade("no upgrade is open".to_string())));
}

#[test]
fn refuses_a_command_older_than_the_new_version() {
    let world = world();
    assert_eq!(
        rusu::upgrade::open(&world.project.0, Version::parse("0.1.0")),
        Err(Error::OldBinary("0.1.0".to_string(), "0.2.0".to_string()))
    );
    assert_eq!(recorded(&world.project.0), "0.1.0");
}

#[test]
fn takes_the_merged_version_as_the_base_of_the_next_upgrade() {
    let world = world();
    put(&world.project.0, "_rusu/docs/MANUAL.md", "zero\none\ntwo\nthree\n");
    commit(&world.project.0, "start the manual at zero");
    open(&world).unwrap();
    let workspace = world.project.0.join(rusu::upgrade::WORKSPACE);
    put(&workspace, "merged/_rusu/docs/MANUAL.md", "zero\none\ntwo\nthree\nfour\n");
    rusu::upgrade::finish(&world.project.0).unwrap();
    commit(&world.project.0, "upgrade rusu");
    put(&world.project.0, "_rusu/_scripts/tool.py", "tool, tuned\n");
    commit(&world.project.0, "tune the tool");

    put(&world.source.0, "engine/docs/MANUAL.md", "one\ntwo\nthree\nfour\nfive\n");
    commit(&world.source.0, "add a fifth line");
    git(&world.source.0, &["tag", "v0.3.0"]);
    assert!(open(&world).unwrap().starts_with("an upgrade to 0.3.0 is open"));
    assert_eq!(text(&workspace, "old/_rusu/docs/MANUAL.md"), "one\ntwo\nthree\nfour\n");
    let source_diff = text(&workspace, "source.diff");
    assert!(source_diff.contains("+five") && !source_diff.contains("+four"), "{source_diff}");
    let project_diff = text(&workspace, "project.diff");
    assert!(
        project_diff.contains("+zero") && project_diff.contains("+tool, tuned") && !project_diff.contains("four\n+") && !project_diff.contains("+four"),
        "{project_diff}"
    );
    let commits = text(&workspace, "project-commits.txt");
    let (since, before) = commits.split_once(rusu::upgrade::BEFORE).unwrap();
    assert!(
        since.starts_with(rusu::upgrade::SINCE) && since.contains("tune the tool") && !since.contains("start the manual at zero"),
        "{commits}"
    );
    assert!(
        before.contains("start the manual at zero") && before.contains("upgrade rusu") && !before.contains("tune the tool"),
        "{commits}"
    );
}

fn drop_the_scripts(world: &World) {
    std::fs::remove_dir_all(world.source.0.join("engine/scripts")).unwrap();
    commit(&world.source.0, "move the tooling into the binary");
    git(&world.source.0, &["tag", "v0.3.0"]);
}

#[test]
fn removes_the_scripts_of_a_project_when_the_new_version_holds_none() {
    let world = world();
    drop_the_scripts(&world);
    put(&world.project.0, "_rusu/_scripts/.venv/state", "local\n");
    assert_eq!(open(&world), Ok("upgraded: 0.1.0 -> 0.3.0".to_string()));
    assert!(!world.project.0.join("_rusu/_scripts/tool.py").exists());
    assert_eq!(text(&world.project.0, "_rusu/_scripts/.venv/state"), "local\n");
    assert_eq!(text(&world.project.0, "_rusu/docs/ADDED.md"), "arrives in the next version\n");
    assert_eq!(recorded(&world.project.0), "0.3.0");
}

#[test]
fn removes_the_last_folder_of_the_scripts_when_no_tool_wrote_there() {
    let world = world();
    drop_the_scripts(&world);
    assert_eq!(open(&world), Ok("upgraded: 0.1.0 -> 0.3.0".to_string()));
    assert!(!world.project.0.join("_rusu/_scripts").exists());
}

#[test]
fn finishes_a_merge_into_a_version_without_scripts() {
    let world = world();
    drop_the_scripts(&world);
    put(&world.project.0, "_rusu/_scripts/tool.py", "tool, tuned\n");
    commit(&world.project.0, "tune the tool");
    assert!(open(&world).unwrap().starts_with("an upgrade to 0.3.0 is open"));
    let workspace = world.project.0.join(rusu::upgrade::WORKSPACE);
    assert!(!workspace.join("new/_rusu/_scripts").exists());
    assert_eq!(text(&workspace, "local/_rusu/_scripts/tool.py"), "tool, tuned\n");
    assert_eq!(rusu::upgrade::finish(&world.project.0), Ok("upgraded: 0.1.0 -> 0.3.0".to_string()));
    assert!(!world.project.0.join("_rusu/_scripts").exists());
    assert_eq!(recorded(&world.project.0), "0.3.0");
}

#[test]
fn upgrades_between_two_versions_without_scripts() {
    let world = world();
    drop_the_scripts(&world);
    assert_eq!(open(&world), Ok("upgraded: 0.1.0 -> 0.3.0".to_string()));
    commit(&world.project.0, "upgrade rusu");
    put(&world.source.0, "engine/docs/MANUAL.md", "one\ntwo\nthree\nfour\nfive\n");
    commit(&world.source.0, "add a fifth line");
    git(&world.source.0, &["tag", "v0.4.0"]);
    assert_eq!(open(&world), Ok("upgraded: 0.3.0 -> 0.4.0".to_string()));
    assert_eq!(text(&world.project.0, "_rusu/docs/MANUAL.md"), "one\ntwo\nthree\nfour\nfive\n");
}

fn bring_the_import(world: &World) {
    put(&world.source.0, "engine/root/CLAUDE.md", "@AGENTS.md\n");
    commit(&world.source.0, "the import");
    git(&world.source.0, &["tag", "v0.3.0"]);
}

#[test]
fn replaces_a_copy_of_the_entry_with_the_import_without_a_merge() {
    let world = world();
    bring_the_import(&world);
    put(&world.project.0, "CLAUDE.md", "entry\n");
    assert_eq!(open(&world), Ok("upgraded: 0.1.0 -> 0.3.0".to_string()));
    assert_eq!(text(&world.project.0, "CLAUDE.md"), "@AGENTS.md\n");
    assert_eq!(text(&world.project.0, "AGENTS.md"), "entry\n");
}

#[test]
fn hands_lines_of_the_project_beside_the_import_to_the_merge() {
    let world = world();
    bring_the_import(&world);
    put(&world.project.0, "CLAUDE.md", "the project's own rules\n");
    assert!(open(&world).unwrap().starts_with("an upgrade to 0.3.0 is open"));
    let workspace = world.project.0.join(rusu::upgrade::WORKSPACE);
    assert_eq!(text(&workspace, "local/CLAUDE.md"), "the project's own rules\n");
    assert_eq!(text(&world.project.0, "CLAUDE.md"), "the project's own rules\n");
}

#[cfg(unix)]
#[test]
fn never_writes_the_import_through_a_link_to_the_entry() {
    let world = world();
    bring_the_import(&world);
    std::os::unix::fs::symlink("AGENTS.md", world.project.0.join("CLAUDE.md")).unwrap();
    assert_eq!(open(&world), Ok("upgraded: 0.1.0 -> 0.3.0".to_string()));
    assert_eq!(text(&world.project.0, "AGENTS.md"), "entry\n");
    assert_eq!(text(&world.project.0, "CLAUDE.md"), "@AGENTS.md\n");
}

#[test]
fn removes_a_root_file_the_new_version_lacks() {
    let world = world();
    std::fs::remove_dir_all(world.source.0.join("engine/root/.claude")).unwrap();
    commit(&world.source.0, "no settings");
    git(&world.source.0, &["tag", "v0.3.0"]);
    assert_eq!(open(&world), Ok("upgraded: 0.1.0 -> 0.3.0".to_string()));
    assert!(!world.project.0.join(".claude").exists());
}

#[test]
fn leaves_the_runbook_of_the_project_out_of_an_upgrade() {
    let world = world();
    put(&world.project.0, rusu::engine::RUNBOOK, "install the tools\n");
    commit(&world.project.0, "write the runbook");
    assert_eq!(open(&world), Ok("upgraded: 0.1.0 -> 0.2.0".to_string()));
    assert_eq!(text(&world.project.0, rusu::engine::RUNBOOK), "install the tools\n");
}

#[test]
fn keeps_the_runbook_through_a_merge_of_the_engine() {
    let world = world();
    put(&world.project.0, "_rusu/docs/MANUAL.md", "zero\none\ntwo\nthree\n");
    put(&world.project.0, rusu::engine::RUNBOOK, "install the tools\n");
    commit(&world.project.0, "edit the engine");
    put(&world.project.0, rusu::engine::RUNBOOK, "install more tools\n");
    commit(&world.project.0, "grow the runbook");
    open(&world).unwrap();
    let workspace = world.project.0.join(rusu::upgrade::WORKSPACE);
    assert!(!workspace.join("local").join(rusu::engine::RUNBOOK).exists());
    assert!(!text(&workspace, "project-commits.txt").contains("grow the runbook"));
    put(&world.project.0, rusu::engine::RUNBOOK, "changed during the upgrade\n");
    assert_eq!(rusu::upgrade::finish(&world.project.0), Ok("upgraded: 0.1.0 -> 0.2.0".to_string()));
    assert_eq!(text(&world.project.0, rusu::engine::RUNBOOK), "changed during the upgrade\n");
}
