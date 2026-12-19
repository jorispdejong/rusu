use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::plans::git;
use crate::plans::json::{self, Value};
use crate::plans::paths;
use crate::plans::plan_md::README_FILENAME;
use crate::plans::questions::{self, Choice, Question, Store, Stored};
use crate::plans::tree::{self, PLAN_TREE_DIR, RUSU_DIR};

pub const USAGE: &str = "usage: rusu questions raise [--json] <<'EOF'\n{\"header\": \"...\", \"problem\": \"...\", \"question\": \"...?\", ...}\nEOF\n\nRead one question as one JSON object on standard input, store it and print its id. A question with `user` true is about this user alone and goes to _rusu/user/questions.json, which git ignores. Every other question goes to _rusu/questions.json, which the agent commits by its path with the plan it marked. The command never touches a plan.\n\n  header             a short label\n  problem            the situation in plain words\n  question           one sentence that ends in a question mark\n  path               optional: the plan folder or plan file the question blocks, from the repository root\n  options            optional: none, or two or more of {\"label\": \"...\", \"description\": \"...\"}, with labels that differ and none named Other\n  multiSelect        optional: true when several options can be chosen\n  user               optional: true when the question is about this user alone\n  --json             print {\"id\": \"q-7f3a\"} instead of the bare id";

const KEYS: [&str; 7] = ["header", "problem", "question", "path", "options", "multiSelect", "user"];
const NOT_PLAN_FILES: [&str; 3] = ["MEMORY.md", "QUESTIONS.md", "DRIFT.md"];
const OTHER_LABEL: &str = "Other";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    raise(start, args, crate::standard_input)
}

pub fn raise(start: &Path, args: &[String], input: impl FnOnce() -> Result<Option<String>, Error>) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &["--json"], USAGE)?;
    if !parsed.positionals.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }
    let root = git::repo_root(start)?;
    if !root.join(RUSU_DIR).is_dir() {
        return Err(Error::Refused(format!(
            "{} holds no {RUSU_DIR}/ folder, so it does not run on Rusu: run `rusu init` first",
            root.display()
        )));
    }
    let Some(text) = input()? else {
        return Err(Error::Refused(
            "rusu questions raise reads one JSON object on standard input, and standard input is a terminal: pipe the object in, such as through a quoted heredoc, `rusu questions raise <<'EOF'`"
                .to_string(),
        ));
    };
    let (mut question, store) = read_input(&text, &root)?;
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
    if !question.question.ends_with('?') {
        return Err(refused("`question` does not end in a question mark: it is one sentence that asks the question"));
    }
    if question.multi_select && question.options.is_empty() {
        return Err(refused("`multiSelect` is true and the question has no options: give the options, or leave `multiSelect` out"));
    }
    let store = if flag(&value, "user")? { Store::User } else { Store::Project };
    Ok((question, store))
}

fn prose(value: &Value, key: &str) -> Result<String, Error> {
    match value.get(key) {
        None => Err(refused(&format!("`{key}` is missing: every question has a `header`, a `problem` and a `question`"))),
        Some(Value::Text(text)) if !text.trim().is_empty() => Ok(text.trim().to_string()),
        Some(Value::Text(_)) => Err(refused(&format!("`{key}` is empty: write it out"))),
        Some(_) => Err(refused(&format!("`{key}` is not a string: write it as text in double quotes"))),
    }
}

fn flag(value: &Value, key: &str) -> Result<bool, Error> {
    match value.get(key) {
        None => Ok(false),
        Some(Value::Bool(flag)) => Ok(*flag),
        Some(_) => Err(refused(&format!("`{key}` is not true or false"))),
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
        let choice = Choice {
            label: part("label")?,
            description: part("description")?,
        };
        if choice.label.eq_ignore_ascii_case(OTHER_LABEL) {
            return Err(refused("an option is labelled Other, and whatever shows a question adds that option itself: leave it out"));
        }
        if choices.iter().any(|earlier| earlier.label.eq_ignore_ascii_case(&choice.label)) {
            return Err(refused(&format!("two options share the label `{}`: give each option a label of its own", choice.label)));
        }
        choices.push(choice);
    }
    if choices.len() == 1 {
        return Err(refused("`options` holds one option: give none, or two or more"));
    }
    Ok(choices)
}

fn path(value: &Value, root: &Path) -> Result<Option<String>, Error> {
    let Some(given) = value.get("path") else {
        return Ok(None);
    };
    let raw = given.as_text().ok_or_else(|| refused("`path` is not a string"))?;
    let refuse = || {
        refused(&format!(
            "`path` {raw} is no plan folder and no plan file under {PLAN_TREE_DIR}/: give it from the repository root, such as {PLAN_TREE_DIR}/files or {PLAN_TREE_DIR}/files/ingest.md, or leave `path` out"
        ))
    };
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
    let is_plan_file =
        full.is_file() && rel.ends_with(".md") && full.file_name().and_then(|name| name.to_str()).is_some_and(|name| !NOT_PLAN_FILES.contains(&name)) && full.parent().is_some_and(in_plan_folder);
    if beside_plans || !(is_plan_folder || is_plan_file) {
        return Err(refuse());
    }
    Ok(Some(rel))
}

fn refused(cause: &str) -> Error {
    Error::Refused(cause.to_string())
}
