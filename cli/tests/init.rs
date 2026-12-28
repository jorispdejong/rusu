mod support;

use std::path::Path;

use rusu::error::Error;
use rusu::version::Version;
use support::{git, put, refusal, text, Folder};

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
    assert_eq!(rusu::init::execute(&project.0, &address, None), Ok(format!("installed: Rusu 0.2.0 from {address}")));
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
fn replaces_an_engine_folder_whole_when_no_record_exists() {
    let source = source();
    let project = project();
    put(&project.0, "_rusu/docs/stale.md", "stale\n");
    put(&project.0, "_rusu/PROJECT.md", "the project manual\n");
    rusu::init::execute(&project.0, &source.0.display().to_string(), None).unwrap();
    assert!(!project.0.join("_rusu/docs/stale.md").exists());
    assert_eq!(text(&project.0, "_rusu/PROJECT.md"), "the project manual\n");
}

#[test]
fn refuses_a_project_that_holds_a_record() {
    let source = source();
    let project = project();
    let address = source.0.display().to_string();
    rusu::init::execute(&project.0, &address, None).unwrap();
    put(&project.0, "_rusu/docs/recursive-planning/INSTRUCTIONS.md", "edited\n");
    assert_eq!(rusu::init::execute(&project.0, &address, None), Err(Error::Installed("0.2.0".to_string())));
    assert_eq!(text(&project.0, "_rusu/docs/recursive-planning/INSTRUCTIONS.md"), "edited\n");
}

#[test]
fn creates_the_repository_of_a_folder_that_has_none() {
    let folder = Folder::new("plain");
    put(&folder.0, "notes.txt", "notes\n");
    let out = install(&folder);
    assert!(out.starts_with("created a git repository in "), "{out}");
    assert!(out.ends_with("\ninstalled: Rusu 0.3.0 from <source>"), "{out}");
    assert_eq!(text(&folder.0, ".git/hooks/post-commit"), rusu::hooks::install::POST_COMMIT);
    assert_eq!(text(&folder.0, "notes.txt"), "notes\n");
}

#[test]
fn a_command_older_than_the_newest_version_is_refused_before_anything_is_written() {
    let source = source();
    let address = source.0.display().to_string();
    let folder = Folder::new("plain");
    assert_eq!(
        rusu::init::execute(&folder.0, &address, Version::parse("0.1.0")),
        Err(Error::OldBinary("0.1.0".to_string(), "0.2.0".to_string()))
    );
    assert_eq!(std::fs::read_dir(&folder.0).unwrap().count(), 0);
    rusu::init::execute(&folder.0, &address, Version::parse("0.2.0")).unwrap();
    assert_eq!(rusu::init::execute(&folder.0, &address, Version::parse("0.1.0")), Err(Error::Installed("0.2.0".to_string())));
}

#[test]
fn refuses_a_folder_inside_another_repository() {
    let source = source();
    let outer = project();
    let inner = outer.0.join("inner");
    std::fs::create_dir_all(&inner).unwrap();
    assert!(matches!(rusu::init::execute(&inner, &source.0.display().to_string(), None), Err(Error::InsideRepository(_, _))));
    assert_eq!(std::fs::read_dir(&inner).unwrap().count(), 0);
}

#[test]
fn creates_no_repository_when_the_source_cannot_be_placed() {
    let folder = Folder::new("plain");
    let empty = project();
    put(&empty.0, "file.txt", "content\n");
    commit(&empty.0, "v0.1.0");
    assert!(rusu::init::execute(&folder.0, "/no/such/source", None).is_err());
    assert!(rusu::init::execute(&folder.0, &empty.0.display().to_string(), None).is_err());
    assert_eq!(std::fs::read_dir(&folder.0).unwrap().count(), 0);
}

#[test]
fn refuses_a_source_without_an_engine() {
    let folder = Folder::new("empty-source");
    git(&folder.0, &["init", "--quiet"]);
    put(&folder.0, "file.txt", "content\n");
    commit(&folder.0, "v0.1.0");
    let project = project();
    let address = folder.0.display().to_string();
    assert_eq!(
        rusu::init::execute(&project.0, &address, None),
        Err(Error::NoEngine(address, "0.1.0".to_string(), "engine/docs".to_string()))
    );
    assert!(!project.0.join("_rusu").exists());
}

#[test]
fn leaves_a_prompt_the_project_holds_and_names_it() {
    let source = source();
    let project = project();
    put(&project.0, "_rusu/prompts/base.md", "the project's own prompt\n");
    let address = source.0.display().to_string();
    assert_eq!(
        rusu::init::execute(&project.0, &address, None),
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
    assert_eq!(rusu::init::execute(&project.0, &address, None), Ok(format!("installed: Rusu 0.3.0 from {address}")));
    assert_eq!(text(&project.0, "_rusu/docs/recursive-planning/INSTRUCTIONS.md"), "unreleased manual\n");
    assert!(!project.0.join("_rusu/_scripts").exists());
}

fn source_with_an_import() -> Folder {
    let source = source();
    put(&source.0, "engine/root/CLAUDE.md", "@AGENTS.md\n");
    put(&source.0, "engine/root/_rusu/.gitignore", "/USER.md\n/user\n");
    put(&source.0, "engine/root/.claude/settings.json", "{\"autoMemoryEnabled\": false}\n");
    put(&source.0, "starter-files/PROJECT.md", "starter manual\n");
    put(&source.0, "starter-files/plans/README.md", "starter plan\n");
    commit(&source.0, "v0.3.0");
    source
}

fn install(project: &Folder) -> String {
    let source = source_with_an_import();
    let address = source.0.display().to_string();
    rusu::init::execute(&project.0, &address, None).unwrap().replace(&address, "<source>")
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

fn open(files: &[(&str, &str)]) -> (Folder, String) {
    let project = project();
    for (path, content) in files {
        put(&project.0, path, content);
    }
    let out = install(&project);
    (project, out)
}

fn go_on(project: &Folder) -> String {
    rusu::init::execute(&project.0, "an address nobody reads", None).unwrap()
}

fn settle(project: &Folder, name: &str) {
    std::fs::remove_file(project.0.join(rusu::init::WORKSPACE).join("rusu").join(name)).unwrap();
}

fn is_installed(project: &Folder) -> bool {
    project.0.join(rusu::record::RECORD_PATH).is_file()
}

fn has_workspace(project: &Folder) -> bool {
    project.0.join(rusu::init::WORKSPACE).exists()
}

#[test]
fn places_the_starter_files_in_one_run_when_nothing_conflicts() {
    let (project, _) = open(&[]);
    assert_eq!(text(&project.0, "_rusu/PROJECT.md"), "starter manual\n");
    assert_eq!(text(&project.0, "_rusu/plans/README.md"), "starter plan\n");
    assert!(is_installed(&project));
    assert!(!has_workspace(&project));
}

#[test]
fn opens_an_install_for_the_files_the_project_holds_and_changes_none() {
    let own = [
        ("AGENTS.md", "own entry\n"),
        ("CLAUDE.md", "own rules\n"),
        (".claude/settings.json", "{\"model\": \"x\"}\n"),
        (".git/hooks/post-commit", "echo own\n"),
    ];
    let (project, out) = open(&own);
    assert!(out.starts_with("an install of Rusu 0.3.0 is open"), "{out}");
    for (path, content) in own {
        let name = path.trim_start_matches(".git/hooks/");
        assert!(out.contains(&format!("\n  {name}")), "{out}");
        assert_eq!(text(&project.0, path), content);
        assert_eq!(text(&project.0, &format!("_rusu/.init/project/{name}")), content);
    }
    assert_eq!(text(&project.0, "_rusu/.init/rusu/AGENTS.md"), "entry\n");
    assert_eq!(text(&project.0, "_rusu/.init/rusu/CLAUDE.md"), "@AGENTS.md\n");
    assert!(project.0.join("_rusu/docs").is_dir());
    assert!(!project.0.join("_rusu/PROJECT.md").exists());
    assert!(!is_installed(&project));
}

#[test]
fn a_hook_to_merge_carries_no_marker_and_a_merged_hook_is_never_replaced() {
    let (project, _) = open(&[(".git/hooks/post-commit", "echo own\n")]);
    let needed = text(&project.0, "_rusu/.init/rusu/post-commit");
    assert!(needed.contains("rusu drift check"));
    assert!(!needed.contains(rusu::hooks::install::HOOK.marker));
    put(&project.0, ".git/hooks/post-commit", &format!("{needed}echo own\n"));
    assert!(rusu::hooks::install::run(&project.0, &[]).is_err());
    assert!(text(&project.0, ".git/hooks/post-commit").contains("echo own"));
}

#[test]
fn goes_on_only_when_every_file_is_settled() {
    let (project, _) = open(&[("AGENTS.md", "own entry\n"), ("CLAUDE.md", "own rules\n")]);
    put(&project.0, "AGENTS.md", "entry\n\nown entry\n");
    settle(&project, "AGENTS.md");
    let cause = refusal(rusu::init::finish(&project.0));
    assert!(cause.contains("\n  CLAUDE.md") && !cause.contains("\n  AGENTS.md"), "{cause}");
    assert!(!is_installed(&project));
    assert!(!project.0.join("_rusu/PROJECT.md").exists());

    settle(&project, "CLAUDE.md");
    let out = go_on(&project);
    assert!(out.starts_with("installed: Rusu 0.3.0 from "), "{out}");
    assert_eq!(text(&project.0, "AGENTS.md"), "entry\n\nown entry\n");
    assert_eq!(text(&project.0, "CLAUDE.md"), "own rules\n");
    assert_eq!(text(&project.0, "_rusu/PROJECT.md"), "starter manual\n");
    assert!(is_installed(&project));
    assert!(!has_workspace(&project));
    assert_eq!(text(&project.0, ".git/hooks/post-commit"), rusu::hooks::install::POST_COMMIT);
}

#[test]
fn a_second_run_shows_what_is_left_and_restores_nothing() {
    let (project, _) = open(&[("AGENTS.md", "own entry\n"), ("CLAUDE.md", "own rules\n")]);
    settle(&project, "AGENTS.md");
    let out = go_on(&project);
    assert!(out.contains("\n  CLAUDE.md") && !out.contains("\n  AGENTS.md"), "{out}");
}

#[test]
fn files_that_already_hold_what_rusu_needs_are_no_conflict() {
    let (project, out) = open(&[
        ("AGENTS.md", "own title\r\nentry\r\nown entry\r\n"),
        ("CLAUDE.md", "own rules\n\n@AGENTS.md\n"),
        (".claude/settings.json", "{\"model\": \"x\", \"autoMemoryEnabled\": false}"),
        (".git/hooks/post-commit", "# rusu-post-commit-hook\n"),
    ]);
    assert_eq!(out, "installed: Rusu 0.3.0 from <source>");
    assert_eq!(text(&project.0, "CLAUDE.md"), "own rules\n\n@AGENTS.md\n");
    assert_eq!(text(&project.0, ".git/hooks/post-commit"), rusu::hooks::install::POST_COMMIT);
}

#[test]
fn settings_that_leave_the_memory_on_are_a_conflict() {
    for settings in ["{}", "{\"autoMemoryEnabled\": true}", "{ // a comment\n}", "[]"] {
        let (project, out) = open(&[(".claude/settings.json", settings)]);
        assert!(out.contains("\n  .claude/settings.json"), "{settings}: {out}");
        assert_eq!(text(&project.0, ".claude/settings.json"), settings);
    }
}

#[test]
fn a_starter_file_the_project_holds_is_left_and_named() {
    let (project, out) = open(&[("_rusu/PROJECT.md", "own manual\n")]);
    assert_eq!(out, "installed: Rusu 0.3.0 from <source>\nleft as the project holds them:\n  _rusu/PROJECT.md");
    assert_eq!(text(&project.0, "_rusu/PROJECT.md"), "own manual\n");
}

#[test]
fn finish_refuses_when_no_install_is_open() {
    let project = project();
    assert!(matches!(rusu::init::finish(&project.0), Err(Error::Refused(_))));
    install(&project);
    assert!(matches!(rusu::init::finish(&project.0), Err(Error::Refused(_))));
}

#[cfg(unix)]
#[test]
fn never_writes_through_a_link() {
    let project = project();
    put(&project.0, "rules.md", "rules\n");
    std::os::unix::fs::symlink("rules.md", project.0.join("CLAUDE.md")).unwrap();
    std::os::unix::fs::symlink("missing.md", project.0.join("AGENTS.md")).unwrap();
    let out = install(&project);
    assert!(out.contains("\n  AGENTS.md") && out.contains("\n  CLAUDE.md"), "{out}");
    assert_eq!(text(&project.0, "rules.md"), "rules\n");
    assert!(!project.0.join("missing.md").exists());
}

#[cfg(unix)]
#[test]
fn a_link_from_the_import_to_the_entry_is_no_conflict() {
    let project = project();
    put(&project.0, "AGENTS.md", "entry\n");
    std::os::unix::fs::symlink("AGENTS.md", project.0.join("CLAUDE.md")).unwrap();
    assert_eq!(install(&project), "installed: Rusu 0.3.0 from <source>");
    assert!(project.0.join("CLAUDE.md").is_symlink());
}

const ENTRY: &str = "# This project runs on Rusu\n\nentry\n";
const PARTS: &str = "- `[-]` is skipped.\n\n## Parts\n\n- [ ] The project\n- [ ] The stack\n";

fn open_setup(files: &[(&str, &str)]) -> (Folder, String) {
    let source = source_with_an_import();
    put(&source.0, "engine/root/AGENTS.md", ENTRY);
    put(&source.0, "setup/set-up-project.md", "the prompt\n");
    put(&source.0, "setup/progress.md", PARTS);
    commit(&source.0, "v0.4.0");
    let project = project();
    for (path, content) in files {
        put(&project.0, path, content);
    }
    let out = rusu::init::execute(&project.0, &source.0.display().to_string(), None).unwrap();
    (project, out)
}

fn pointed(entry: &str) -> String {
    format!("{}\n\n{entry}", rusu::setup::POINTER)
}

fn answer(project: &Folder, parts: &str) {
    put(&project.0, "_rusu/.init/progress.md", &format!("## Parts\n\n{parts}"));
}

#[test]
fn an_install_opens_the_setup_and_points_the_entry_at_it() {
    let (project, out) = open_setup(&[]);
    assert!(out.starts_with("installed: Rusu 0.4.0 from "), "{out}");
    assert!(
        out.ends_with("\nthe setup is open: read _rusu/.init/set-up-project.md and follow it\nthese parts are not done:\n  The project\n  The stack"),
        "{out}"
    );
    assert!(is_installed(&project));
    assert_eq!(text(&project.0, "AGENTS.md"), pointed(ENTRY));
    assert_eq!(text(&project.0, "_rusu/PROJECT.md"), "starter manual\n");
    let mut held: Vec<String> = std::fs::read_dir(project.0.join(rusu::init::WORKSPACE))
        .unwrap()
        .map(|entry| entry.unwrap().file_name().into_string().unwrap())
        .collect();
    held.sort();
    assert_eq!(held, ["progress.md", "set-up-project.md"]);
    git(&project.0, &["add", "--all"]);
    git(&project.0, &["ls-files", "--error-unmatch", "_rusu/.init/progress.md", "_rusu/.init/set-up-project.md"]);
}

#[test]
fn a_run_during_the_setup_names_what_is_left_and_keeps_one_pointer() {
    let (project, _) = open_setup(&[]);
    answer(&project, "- [x] The project\n- [~] The stack\n");
    let out = go_on(&project);
    assert!(out.ends_with("these parts are not done:\n  The stack"), "{out}");
    assert_eq!(text(&project.0, "AGENTS.md"), pointed(ENTRY));
    answer(&project, "- [x] The project\n- [-] The stack\n");
    assert_eq!(go_on(&project), "every part of the setup has its answer: run `rusu init --finish`");
}

#[test]
fn the_setup_ends_only_when_every_part_has_its_answer() {
    let (project, _) = open_setup(&[]);
    answer(&project, "- [x] The project\n- [~] The stack\n");
    let cause = refusal(rusu::init::finish(&project.0));
    assert!(cause.contains("\n  The stack") && !cause.contains("The project"), "{cause}");
    answer(&project, "");
    refusal(rusu::init::finish(&project.0));
    assert!(has_workspace(&project));

    answer(&project, "- [x] The project\n- [-] The stack\n");
    assert_eq!(rusu::init::finish(&project.0), Ok("the setup is done".to_string()));
    assert_eq!(text(&project.0, "AGENTS.md"), ENTRY);
    assert!(!has_workspace(&project));
    assert_eq!(rusu::init::execute(&project.0, "an address nobody reads", None), Err(Error::Installed("0.4.0".to_string())));
}

#[test]
fn a_settled_entry_is_pointed_at_the_setup_and_keeps_its_own_lines() {
    let (project, _) = open_setup(&[("AGENTS.md", "own rules\r\n")]);
    assert_eq!(text(&project.0, "AGENTS.md"), "own rules\r\n");
    let merged = "own rules\r\n\r\n# This project runs on Rusu\r\n\r\nentry\r\n\r\nmore rules\r\n";
    put(&project.0, "AGENTS.md", merged);
    settle(&project, "AGENTS.md");
    go_on(&project);
    let expected = merged.replace("# This", &format!("{}\r\n\r\n# This", rusu::setup::POINTER));
    assert_eq!(text(&project.0, "AGENTS.md"), expected);
    answer(&project, "- [x] The project\n");
    rusu::init::finish(&project.0).unwrap();
    assert_eq!(text(&project.0, "AGENTS.md"), merged);
}

#[test]
fn an_entry_without_the_text_of_rusu_gets_no_pointer() {
    let (project, _) = open_setup(&[("AGENTS.md", "own rules\n")]);
    settle(&project, "AGENTS.md");
    go_on(&project);
    assert_eq!(text(&project.0, "AGENTS.md"), "own rules\n");
    answer(&project, "- [x] The project\n");
    rusu::init::finish(&project.0).unwrap();
    assert_eq!(text(&project.0, "AGENTS.md"), "own rules\n");
}

#[test]
fn an_upgrade_waits_for_the_setup() {
    let (project, _) = open_setup(&[]);
    assert!(matches!(rusu::upgrade::open(&project.0, None), Err(Error::Upgrade(_))));
}

#[test]
fn the_source_holds_the_title_and_the_parts_the_setup_relies_on() {
    let repository = Path::new(env!("CARGO_MANIFEST_DIR")).parent().unwrap();
    assert!(text(repository, "engine/root/AGENTS.md").lines().any(|line| line == rusu::engine::ENTRY_TITLE));
    let project = project();
    put(&project.0, "_rusu/.init/progress.md", &text(repository, "setup/progress.md"));
    let out = rusu::setup::status(&project.0).unwrap();
    assert!(out.ends_with("\n  The project\n  The stack\n  The project's way of working\n  The first plan"), "{out}");
}

#[test]
fn the_project_itself_cannot_be_skipped() {
    let (project, _) = open_setup(&[]);
    answer(&project, "- [-] The project\n- [-] The stack\n");
    let cause = refusal(rusu::init::finish(&project.0));
    assert!(cause.ends_with(":\n  The project"), "{cause}");
}

#[test]
fn a_setup_that_lost_its_progress_writes_it_again() {
    let (project, _) = open_setup(&[]);
    std::fs::remove_file(project.0.join("_rusu/.init/progress.md")).unwrap();
    assert!(matches!(rusu::upgrade::open(&project.0, None), Err(Error::Upgrade(_))));
    let cause = refusal(rusu::init::finish(&project.0));
    assert!(cause.contains("run `rusu init`"), "{cause}");
    assert!(go_on(&project).contains("these parts are not done:\n  The project"));
    assert!(text(&project.0, "_rusu/.init/progress.md").contains("- [ ] The project"));
    assert_eq!(text(&project.0, "_rusu/.init/set-up-project.md"), "the prompt\n");
}

#[test]
fn a_pointer_without_a_setup_is_removed() {
    let (project, _) = open_setup(&[]);
    for name in ["progress.md", "set-up-project.md"] {
        std::fs::remove_file(project.0.join("_rusu/.init").join(name)).unwrap();
    }
    assert_eq!(go_on(&project), "no setup is open, so its line is removed from AGENTS.md");
    assert_eq!(text(&project.0, "AGENTS.md"), ENTRY);
}
