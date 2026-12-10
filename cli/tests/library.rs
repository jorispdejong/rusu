use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicU32, Ordering};

use rusu::error::Error;
use rusu::record::{self, Record};
use rusu::version::Version;

static COUNTER: AtomicU32 = AtomicU32::new(0);

struct Folder(PathBuf);

impl Folder {
    fn new(name: &str) -> Folder {
        let number = COUNTER.fetch_add(1, Ordering::SeqCst);
        let path = std::env::temp_dir().join(format!("rusu-test-library-{}-{number}-{name}", std::process::id()));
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

fn commit(folder: &Path, tag: &str) {
    git(folder, &["add", "--all"]);
    git(folder, &["commit", "--quiet", "--no-verify", "-m", tag]);
    git(folder, &["tag", tag]);
}

const INDEX: &str = "[conventions.python]\nwhen = \"The project holds Python code.\"\n\n[conventions.fastapi]\nwhen = \"The project has a FastAPI service.\"\nneeds = [\"python\"]\n";

fn source() -> Folder {
    let folder = Folder::new("source");
    git(&folder.0, &["init", "--quiet"]);
    put(&folder.0, "library/index.toml", INDEX);
    put(&folder.0, "library/conventions/python.md", "# Python\n\nthe recorded text\n");
    put(&folder.0, "library/conventions/fastapi.md", "# FastAPI\n");
    commit(&folder.0, "v0.1.0");
    put(&folder.0, "library/conventions/python.md", "# Python\n\na newer text\n");
    put(&folder.0, "library/index.toml", "[conventions.python]\nwhen = \"Newer.\"\n");
    commit(&folder.0, "v0.2.0");
    folder
}

fn project(source: &Folder) -> Folder {
    let folder = Folder::new("project");
    put(&folder.0, "_rusu/PROJECT.md", "the project manual\n");
    let record = Record {
        source: source.0.display().to_string(),
        version: Version::parse("0.1.0").unwrap(),
    };
    record::write(&folder.0.join(record::RECORD_PATH), &record).unwrap();
    folder
}

fn run(start: &Path, args: &[&str]) -> Result<String, Error> {
    rusu::library::run(start, &args.iter().map(|arg| arg.to_string()).collect::<Vec<_>>())
}

#[test]
fn lists_the_library_of_the_version_the_project_records() {
    let source = source();
    let project = project(&source);
    assert_eq!(
        run(&project.0, &["list"]),
        Ok("python\n  when: The project holds Python code.\n\nfastapi\n  when: The project has a FastAPI service.\n  needs: python".to_string())
    );
}

#[test]
fn shows_one_template_as_the_recorded_version_holds_it() {
    let source = source();
    let project = project(&source);
    assert_eq!(run(&project.0.join("_rusu"), &["show", "python"]), Ok("# Python\n\nthe recorded text".to_string()));
}

#[test]
fn refuses_a_name_the_index_does_not_hold() {
    let source = source();
    let project = project(&source);
    assert_eq!(
        run(&project.0, &["show", "ruby"]),
        Err(Error::Library("the library holds no template `ruby`: `rusu library list` prints the names".to_string()))
    );
}

#[test]
fn refuses_a_source_without_an_index_at_that_version() {
    let folder = Folder::new("bare-source");
    git(&folder.0, &["init", "--quiet"]);
    put(&folder.0, "file.txt", "content\n");
    commit(&folder.0, "v0.1.0");
    let project = project(&folder);
    assert_eq!(
        run(&project.0, &["list"]),
        Err(Error::Library(format!("the source {} holds no library/index.toml at version 0.1.0", folder.0.display())))
    );
}

#[test]
fn needs_a_project_and_a_known_command() {
    let folder = Folder::new("plain");
    assert!(matches!(run(&folder.0, &["list"]), Err(Error::NoRecord(_))));
    assert_eq!(run(&folder.0, &[]), Err(Error::Usage(rusu::library::USAGE.to_string())));
    assert_eq!(run(&folder.0, &["show"]), Err(Error::Usage(rusu::library::USAGE.to_string())));
    assert_eq!(run(&folder.0, &["--help"]), Ok(rusu::library::USAGE.to_string()));
}

#[test]
fn every_template_of_this_repository_has_one_table_and_every_table_one_file() {
    let library = Path::new(env!("CARGO_MANIFEST_DIR")).join("../library");
    let entries = rusu::library::parse(&std::fs::read_to_string(library.join("index.toml")).unwrap()).unwrap();
    let mut listed: Vec<String> = entries.iter().map(|entry| entry.path()).collect();
    let mut held: Vec<String> = std::fs::read_dir(library.join("conventions"))
        .unwrap()
        .map(|file| format!("library/conventions/{}", file.unwrap().file_name().to_string_lossy()))
        .collect();
    listed.sort();
    held.sort();
    assert_eq!(listed, held);
    for entry in &entries {
        for needed in &entry.needs {
            assert!(entries.iter().any(|other| &other.name == needed), "{} needs {needed}, which the index does not hold", entry.name);
        }
    }
}
