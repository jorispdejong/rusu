mod support;

use std::path::Path;

use support::{git, Folder};

fn source_with_tags(tags: &[&str]) -> Folder {
    let folder = Folder::new("source");
    git(&folder.0, &["init", "--quiet"]);
    std::fs::write(folder.0.join("file.txt"), "content").unwrap();
    git(&folder.0, &["add", "file.txt"]);
    git(&folder.0, &["commit", "--quiet", "--no-verify", "-m", "first"]);
    for tag in tags {
        git(&folder.0, &["tag", tag]);
    }
    folder
}

fn project(source: &Path, version: &str) -> Folder {
    let folder = Folder::new("project");
    std::fs::create_dir_all(folder.0.join("_rusu")).unwrap();
    std::fs::create_dir_all(folder.0.join("deep/inside")).unwrap();
    let record = rusu::record::Record {
        source: source.display().to_string(),
        version: rusu::version::Version::parse(version).unwrap(),
    };
    rusu::record::write(&folder.0.join(rusu::record::RECORD_PATH), &record).unwrap();
    folder
}

#[test]
fn reports_a_newer_version() {
    let source = source_with_tags(&["v0.3.0", "v0.4.0", "v0.10.0", "nightly"]);
    let project = project(&source.0, "0.4.0");
    assert_eq!(rusu::check::report(&project.0, &[], None), Ok("newer version: 0.10.0 (the project records 0.4.0)".to_string()));
}

#[test]
fn reports_up_to_date_from_any_folder_of_the_project() {
    let source = source_with_tags(&["v0.3.0", "v0.4.0"]);
    let project = project(&source.0, "0.4.0");
    assert_eq!(rusu::check::report(&project.0.join("deep/inside"), &[], None), Ok("up to date: 0.4.0".to_string()));
}

#[test]
fn takes_another_source_when_one_is_named() {
    let recorded = source_with_tags(&["v0.3.0"]);
    let other = source_with_tags(&["v0.5.0"]);
    let project = project(&recorded.0, "0.3.0");
    let args = ["--source".to_string(), other.0.display().to_string()];
    assert_eq!(rusu::check::report(&project.0, &args, None), Ok("newer version: 0.5.0 (the project records 0.3.0)".to_string()));
}

#[test]
fn refuses_a_source_without_a_version_tag() {
    let source = source_with_tags(&["nightly"]);
    let project = project(&source.0, "0.3.0");
    assert_eq!(rusu::check::report(&project.0, &[], None), Err(rusu::error::Error::NoVersions(source.0.display().to_string())));
}

#[test]
fn refuses_a_folder_outside_any_project() {
    let folder = Folder::new("nowhere");
    assert!(matches!(rusu::check::report(&folder.0, &[], None), Err(rusu::error::Error::NoRecord(_))));
}

#[test]
fn says_when_the_command_is_older_than_the_project() {
    let source = source_with_tags(&["v0.4.0"]);
    let project = project(&source.0, "0.4.0");
    let older = rusu::version::Version::parse("0.3.0");
    let same = rusu::version::Version::parse("0.4.0");
    assert_eq!(
        rusu::check::report(&project.0, &[], older),
        Ok("up to date: 0.4.0\nthis command is 0.3.0, older than the project: run `rusu self update`".to_string())
    );
    assert_eq!(rusu::check::report(&project.0, &[], same), Ok("up to date: 0.4.0".to_string()));
}
