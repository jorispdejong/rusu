#![allow(dead_code)]

use std::path::{Path, PathBuf};
use std::process::{Command, Output};
use std::sync::atomic::{AtomicU32, Ordering};

use rusu::error::Error;
use rusu::plans::json::{self, Value};
use rusu::plans::paths;

static COUNTER: AtomicU32 = AtomicU32::new(0);

pub struct Repo {
    pub base: PathBuf,
    pub root: PathBuf,
}

impl Repo {
    pub fn new() -> Repo {
        let number = COUNTER.fetch_add(1, Ordering::SeqCst);
        let base = std::env::temp_dir().join(format!("rusu-test-plans-{}-{number}", std::process::id()));
        std::fs::create_dir_all(base.join("repo")).unwrap();
        let base = paths::real(&base);
        let repo = Repo { root: base.join("repo"), base };
        repo.git(&["init", "--quiet"]);
        repo.git(&["config", "user.email", "test@test.com"]);
        repo.git(&["config", "user.name", "test"]);
        repo.git(&["config", "core.autocrlf", "false"]);
        repo.git(&["config", "commit.gpgsign", "false"]);
        repo.git(&["commit", "--quiet", "-m", "init", "--allow-empty"]);
        repo
    }

    pub fn path(&self, relpath: &str) -> PathBuf {
        self.root.join(relpath.replace('/', std::path::MAIN_SEPARATOR_STR))
    }

    pub fn write(&self, relpath: &str, content: &str) -> PathBuf {
        let path = self.path(relpath);
        std::fs::create_dir_all(path.parent().unwrap()).unwrap();
        std::fs::write(&path, content).unwrap();
        path
    }

    pub fn read(&self, relpath: &str) -> Option<String> {
        std::fs::read_to_string(self.path(relpath)).ok()
    }

    pub fn remove(&self, relpath: &str) {
        self.git(&["rm", "-q", "--", relpath]);
    }

    pub fn rename(&self, src: &str, dst: &str) {
        std::fs::create_dir_all(self.path(dst).parent().unwrap()).unwrap();
        self.git(&["mv", src, dst]);
    }

    pub fn commit(&self, message: &str) -> String {
        self.git(&["add", "-A"]);
        self.git(&["commit", "--quiet", "-m", message, "--allow-empty"]);
        self.head()
    }

    pub fn head(&self) -> String {
        self.git(&["rev-parse", "HEAD"])
    }

    pub fn short(&self, reference: &str) -> String {
        self.git(&["rev-parse", "--short", reference])
    }

    pub fn coverage(&self, relfolder: &str) -> Option<Value> {
        self.json(&format!("{relfolder}/coverage.json"))
    }

    pub fn boundary(&self) -> Option<Value> {
        self.json("_rusu/plans/boundary.json")
    }

    pub fn drift(&self) -> Option<String> {
        self.read("_rusu/plans/DRIFT.md")
    }

    pub fn json(&self, relpath: &str) -> Option<Value> {
        self.read(relpath).map(|text| json::parse(&text).unwrap())
    }

    pub fn git(&self, args: &[&str]) -> String {
        git_in(&self.root, args)
    }

    pub fn run(&self, args: &[&str]) -> Result<String, Error> {
        self.run_from("", args)
    }

    pub fn run_from(&self, relfolder: &str, args: &[&str]) -> Result<String, Error> {
        run_in(&self.root.join(relfolder), args)
    }

    pub fn binary(&self, relfolder: &str, args: &[&str]) -> Command {
        let mut command = Command::new(env!("CARGO_BIN_EXE_rusu"));
        command.current_dir(self.root.join(relfolder)).args(args).env_remove("GIT_DIR").env_remove("GIT_WORK_TREE");
        command
    }
}

impl Default for Repo {
    fn default() -> Repo {
        Repo::new()
    }
}

impl Drop for Repo {
    fn drop(&mut self) {
        let _ = std::fs::remove_dir_all(&self.base);
    }
}

pub fn run_in(start: &Path, args: &[&str]) -> Result<String, Error> {
    let words: Vec<String> = args.iter().map(|arg| arg.to_string()).collect();
    match words[0].as_str() {
        "coverage" => rusu::plans::coverage(start, &words[1..]),
        "boundary" => rusu::plans::boundary(start, &words[1..]),
        "drift" => rusu::plans::drift(start, &words[1..]),
        "plans" => rusu::plans::plans(start, &words[1..]),
        "cleanup" => rusu::plans::cleanup(start, &words[1..]),
        "questions" => rusu::plans::questions(start, &words[1..]),
        "hooks" => rusu::hooks::run(start, &words[1..]),
        other => panic!("no group named {other}"),
    }
}

pub fn git_in(folder: &Path, args: &[&str]) -> String {
    let output = Command::new("git").current_dir(folder).args(args).env_remove("GIT_DIR").env_remove("GIT_WORK_TREE").output().unwrap();
    assert!(output.status.success(), "git {args:?}: {}", String::from_utf8_lossy(&output.stderr));
    String::from_utf8_lossy(&output.stdout).trim().to_string()
}

pub fn refusal(result: Result<String, Error>) -> String {
    match result {
        Err(Error::Refused(cause)) => cause,
        other => panic!("expected a refusal, got {other:?}"),
    }
}

pub fn findings(result: Result<String, Error>) -> String {
    match result {
        Err(Error::Findings(text)) => text,
        other => panic!("expected findings, got {other:?}"),
    }
}

pub fn stdout(output: &Output) -> String {
    String::from_utf8_lossy(&output.stdout).to_string()
}

pub fn stderr(output: &Output) -> String {
    String::from_utf8_lossy(&output.stderr).to_string()
}

pub fn object(entries: &[(&str, Value)]) -> Value {
    Value::Object(entries.iter().map(|(key, value)| (key.to_string(), value.clone())).collect())
}

pub struct Folder(pub PathBuf);

impl Folder {
    pub fn new(name: &str) -> Folder {
        let number = COUNTER.fetch_add(1, Ordering::SeqCst);
        let path = std::env::temp_dir().join(format!("rusu-test-{}-{number}-{name}", std::process::id()));
        std::fs::create_dir_all(&path).unwrap();
        Folder(path)
    }
}

impl Drop for Folder {
    fn drop(&mut self) {
        rusu::files::remove_tree(&self.0);
    }
}

pub fn git(folder: &Path, args: &[&str]) {
    let output = Command::new("git")
        .current_dir(folder)
        .args([
            "-c",
            "user.name=test",
            "-c",
            "user.email=test@example.com",
            "-c",
            "commit.gpgsign=false",
            "-c",
            "tag.gpgsign=false",
            "-c",
            "core.autocrlf=false",
        ])
        .args(args)
        .env_remove("GIT_DIR")
        .env_remove("GIT_WORK_TREE")
        .output()
        .unwrap();
    assert!(output.status.success(), "git {args:?}: {}", String::from_utf8_lossy(&output.stderr));
}

pub fn put(folder: &Path, path: &str, text: &str) {
    let target = folder.join(path);
    std::fs::create_dir_all(target.parent().unwrap()).unwrap();
    std::fs::write(target, text).unwrap();
}

pub fn text(folder: &Path, path: &str) -> String {
    std::fs::read_to_string(folder.join(path)).unwrap()
}
