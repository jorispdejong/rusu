use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicU32, Ordering};

use rusu::update::{archive_name, binary_name, execute, Plan};
use rusu::version::Version;

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct Folder(PathBuf);

impl Folder {
    fn new(name: &str) -> Folder {
        let number = COUNTER.fetch_add(1, Ordering::SeqCst);
        let path = std::env::temp_dir().join(format!("rusu-update-test-{}-{number}-{name}", std::process::id()));
        std::fs::create_dir_all(&path).unwrap();
        Folder(path)
    }
}

impl Drop for Folder {
    fn drop(&mut self) {
        let _ = std::fs::remove_dir_all(&self.0);
    }
}

fn run(folder: &Path, program: &str, args: &[&str]) {
    let output = Command::new(program).current_dir(folder).args(args).env_remove("GIT_DIR").env_remove("GIT_WORK_TREE").output().unwrap();
    assert!(output.status.success(), "{program} {args:?}: {}", String::from_utf8_lossy(&output.stderr));
}

fn source_with_tags(tags: &[&str]) -> Folder {
    let folder = Folder::new("source");
    run(&folder.0, "git", &["init", "--quiet"]);
    std::fs::write(folder.0.join("file.txt"), "content").unwrap();
    run(&folder.0, "git", &["add", "file.txt"]);
    run(
        &folder.0,
        "git",
        &[
            "-c",
            "user.name=test",
            "-c",
            "user.email=test@example.com",
            "-c",
            "commit.gpgsign=false",
            "commit",
            "--quiet",
            "--no-verify",
            "-m",
            "first",
        ],
    );
    for tag in tags {
        run(&folder.0, "git", &["tag", tag]);
    }
    folder
}

fn release(version: &str, content: &str, checksum: Option<&str>) -> Folder {
    let folder = Folder::new("releases");
    let tagged = folder.0.join(format!("v{version}"));
    std::fs::create_dir_all(&tagged).unwrap();
    std::fs::write(tagged.join(binary_name()), content).unwrap();
    let archive = archive_name();
    run(&tagged, "tar", &["-czf", &archive, binary_name()]);
    std::fs::remove_file(tagged.join(binary_name())).unwrap();
    let real = rusu::sha256::hex(&std::fs::read(tagged.join(&archive)).unwrap());
    std::fs::write(tagged.join("checksums.txt"), format!("{}  {archive}\n", checksum.unwrap_or(&real))).unwrap();
    folder
}

fn base(folder: &Folder) -> String {
    let path = folder.0.display().to_string().replace('\\', "/");
    if path.starts_with('/') {
        format!("file://{path}")
    } else {
        format!("file:///{path}")
    }
}

fn installed(content: &str) -> (Folder, PathBuf) {
    let folder = Folder::new("installed");
    let target = folder.0.join(binary_name());
    std::fs::write(&target, content).unwrap();
    (folder, target)
}

fn plan(source: &Folder, releases: &Folder, target: &Path, current: &str) -> Plan {
    Plan {
        source: source.0.display().to_string(),
        download_base: base(releases),
        target: target.to_path_buf(),
        current: Version::parse(current).unwrap(),
    }
}

#[test]
fn replaces_the_command_with_the_newest_release() {
    let source = source_with_tags(&["v0.1.0", "v0.2.0"]);
    let releases = release("0.2.0", "the new command", None);
    let (folder, target) = installed("the old command");
    assert_eq!(execute(&plan(&source, &releases, &target, "0.1.0")), Ok("updated: 0.1.0 -> 0.2.0".to_string()));
    assert_eq!(std::fs::read_to_string(&target).unwrap(), "the new command");
    let names: Vec<String> = std::fs::read_dir(&folder.0).unwrap().map(|entry| entry.unwrap().file_name().to_string_lossy().to_string()).collect();
    assert_eq!(names, vec![binary_name().to_string()]);
}

#[test]
fn leaves_a_current_command_alone() {
    let source = source_with_tags(&["v0.1.0", "v0.2.0"]);
    let releases = Folder::new("releases");
    let (_folder, target) = installed("the current command");
    assert_eq!(execute(&plan(&source, &releases, &target, "0.2.0")), Ok("up to date: 0.2.0".to_string()));
    assert_eq!(std::fs::read_to_string(&target).unwrap(), "the current command");
}

#[test]
fn refuses_an_archive_whose_checksum_differs() {
    let source = source_with_tags(&["v0.2.0"]);
    let releases = release("0.2.0", "a tampered command", Some("0000000000000000000000000000000000000000000000000000000000000000"));
    let (_folder, target) = installed("the old command");
    let result = execute(&plan(&source, &releases, &target, "0.1.0"));
    assert!(matches!(result, Err(rusu::error::Error::Update(_))), "{result:?}");
    assert_eq!(std::fs::read_to_string(&target).unwrap(), "the old command");
}

#[test]
fn refuses_a_release_without_its_files() {
    let source = source_with_tags(&["v0.2.0"]);
    let releases = Folder::new("releases");
    let (_folder, target) = installed("the old command");
    let result = execute(&plan(&source, &releases, &target, "0.1.0"));
    assert!(matches!(result, Err(rusu::error::Error::Update(_))), "{result:?}");
    assert_eq!(std::fs::read_to_string(&target).unwrap(), "the old command");
}
