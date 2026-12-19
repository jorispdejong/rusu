use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::plans::git;
use crate::plans::json::{self, Value};
use crate::plans::paths;
use crate::plans::plan_md::README_FILENAME;
use crate::plans::questions::{self, Choice, Question, Store, Stored};
use crate::plans::questions_lock;
use crate::plans::questions_rules as rules;
use crate::plans::tree::{self, PLAN_TREE_DIR};

pub const USAGE: &str = "usage: rusu questions raise [--json] <<'EOF'\n{\"header\": \"...\", \"problem\": \"...\", \"question\": \"...?\", ...}\nEOF\n\nRead one question as one JSON object on standard input, store it and print its id. A question with `user` true is about this user alone and goes to _rusu/user/questions.json, which git ignores. Every other question goes to _rusu/questions.json, which the agent commits by its path with the plan it marked. The command never touches a plan.\n\n  header             a short label on one line\n  problem            the situation in plain words\n  question           one sentence that ends in a question mark\n  path               optional: the plan folder or plan file the question blocks, from the repository root\n  options            optional: none, or two or more of {\"label\": \"...\", \"description\": \"...\"}, with labels that differ whatever their case and none named Other\n  multiSelect        optional: true when several options can be chosen\n  user               optional: true when the question is about this user alone\n  --json             print {\"id\": \"q-7f3a\"} instead of the bare id";

const KEYS: [&str; 7] = ["header", "problem", "question", "path", "options", "multiSelect", "user"];

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    raise(start, args, crate::standard_input)
}

pub fn raise(start: &Path, args: &[String], input: impl FnOnce() -> Result<Option<String>, Error>) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &["--json"], USAGE)?;
    if !parsed.positionals.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }
    let root = git::repo_root(start)?;
    questions::require_rusu(&root)?;
    let Some(text) = input()? else {
        return Err(Error::Refused(
            "rusu questions raise reads one JSON object on standard input, and standard input is a terminal: pipe the object in, such as through a quoted heredoc, `rusu questions raise <<'EOF'`"
                .to_string(),
        ));
    };
    let (mut question, store) = read_input(&text, &root)?;
    let _lock = questions_lock::hold(&root)?;
    let mut all = questions::read_all(&root)?;
    question.id = questions::new_id(&all)?;
    let id = question.id.clone();
    all.push(Stored { question, store });
    questions::write_store(&root, store, &questions::store_of(&all, store))?;
    if parsed.has("--json") {
        return Ok(json::render(&Value::Object(vec![("id".to_string(), json::text(&id))])));
    }
    Ok(id)
}

fn read_input(text: &str, root: &Path) -> Result<(Question, Store), Error> {
    if text.trim().is_empty() {
        return Err(refused("standard input is empty: it holds one JSON object with at least `header`, `problem` and `question`"));
    }
    let value = json::parse(text).map_err(|cause| refused(&format!("standard input is not JSON ({cause}): send one JSON object")))?;
    let Some(entries) = value.as_object() else {
        return Err(refused("standard input is not a JSON object: send one object with at least `header`, `problem` and `question`"));
    };
    if let Some((key, _)) = entries.iter().find(|(key, _)| !KEYS.contains(&key.as_str())) {
        return Err(refused(&format!("the key `{key}` is unknown: the keys are {}", KEYS.join(", "))));
    }
    let question = Question {
        id: String::new(),
        path: path(&value, root)?,
        header: prose(&value, "header")?,
        problem: prose(&value, "problem")?,
        question: prose(&value, "question")?,
        options: options(&value)?,
        multi_select: flag(&value, "multiSelect")?,
        answer: None,
    };
    rules::check(&question).map_err(|cause| refused(&cause))?;
    let store = if flag(&value, "user")? { Store::User } else { Store::Project };
    Ok((question, store))
}

fn prose(value: &Value, key: &str) -> Result<String, Error> {
    match value.get(key) {
        None => Err(refused(&format!("`{key}` is missing: every question has a `header`, a `problem` and a `question`, so add it"))),
        Some(Value::Text(text)) => Ok(text.trim().to_string()),
        Some(_) => Err(refused(&format!("`{key}` is not a string: write it as text in double quotes"))),
    }
}

fn flag(value: &Value, key: &str) -> Result<bool, Error> {
    match value.get(key) {
        None => Ok(false),
        Some(Value::Bool(flag)) => Ok(*flag),
        Some(_) => Err(refused(&format!("`{key}` is not true or false: write true or false, or leave it out"))),
    }
}

fn options(value: &Value) -> Result<Vec<Choice>, Error> {
    let Some(given) = value.get("options") else {
        return Ok(Vec::new());
    };
    let shape = || refused("`options` is a list of objects, each with a `label` and a `description` that are not empty");
    let items = given.as_list().ok_or_else(shape)?;
    let mut choices: Vec<Choice> = Vec::new();
    for item in items {
        let entries = item.as_object().ok_or_else(shape)?;
        if entries.iter().any(|(key, _)| key != "label" && key != "description") {
            return Err(shape());
        }
        let part = |key: &str| {
            item.get(key)
                .and_then(Value::as_text)
                .map(str::trim)
                .filter(|text| !text.is_empty())
                .map(str::to_string)
                .ok_or_else(shape)
        };
        choices.push(Choice {
            label: part("label")?,
            description: part("description")?,
        });
    }
    Ok(choices)
}

fn path(value: &Value, root: &Path) -> Result<Option<String>, Error> {
    let Some(given) = value.get("path") else {
        return Ok(None);
    };
    let raw = given
        .as_text()
        .ok_or_else(|| refused(&format!("`path` is not a string: write it as text from the repository root, such as \"{PLAN_TREE_DIR}/files\"")))?;
    let refuse = || refused(&rules::path_refusal(raw));
    if raw.trim().is_empty() {
        return Err(refuse());
    }
    let resolved = paths::real(&root.join(raw.replace('\\', "/")));
    let plan_tree = tree::plan_tree(root);
    if !paths::is_within(&resolved, &plan_tree) {
        return Err(refuse());
    }
    let rel = questions::without_readme(&paths::relative(&resolved, root)?);
    let full = root.join(&rel);
    let in_plan_folder = |folder: &Path| folder.join(README_FILENAME).is_file();
    let beside_plans = rel.split('/').skip(PLAN_TREE_DIR.split('/').count()).any(|part| part.starts_with('_'));
    let is_plan_folder = full.is_dir() && in_plan_folder(&full);
    let is_plan_file = full.is_file()
        && rel.ends_with(".md")
        && full.file_name().and_then(|name| name.to_str()).is_some_and(|name| !rules::NOT_PLAN_FILES.contains(&name))
        && full.parent().is_some_and(in_plan_folder);
    if beside_plans || !(is_plan_folder || is_plan_file) {
        return Err(refuse());
    }
    Ok(Some(rel))
}

fn refused(cause: &str) -> Error {
    Error::Refused(cause.to_string())
}
