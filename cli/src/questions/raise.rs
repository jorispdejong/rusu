use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::git;
use crate::json::{self, Value};
use crate::plans::plan_path;
use crate::questions::lock;
use crate::questions::moment;
use crate::questions::origin;
use crate::questions::rules;
use crate::questions::store::{self, Choice, Question, Store, Stored};

pub const USAGE: &str = "usage: rusu questions raise [--json] <<'EOF'\n{\n  \"path\": \"_rusu/plans/files/ingest.md\",\n  \"header\": \"Split taking in a file\",\n  \"problem\": \"Taking in a file and making it searchable are two separate jobs, and the plan for both has grown long.\",\n  \"question\": \"Should the plan for taking in a file split into a plan for each job?\",\n  \"options\": [\n    {\"label\": \"Split\", \"description\": \"Two plans in a new folder, one for each job.\"},\n    {\"label\": \"Keep one plan\", \"description\": \"The two jobs stay in one plan.\"}\n  ]\n}\nEOF\n\nRead one question as one JSON object on standard input, store it and print its id. Pass the object through a quoted heredoc, so its prose arrives untouched. Without input the command waits and never returns. A question with `user` true goes to _rusu/user/questions.json, which git ignores. Every other question goes to _rusu/questions.json. The command never commits and never touches a plan. It stores the moment the question is raised as `createdAt`, in UTC. It also stores the coding tool and the chat session it runs in, as `provider` and `session`, when the tool gives them to its commands; nothing is passed for that.\n\nThe user reads the question away from your work. So a web page they need for the answer, such as a product to buy or a draft to read, is written as its full address in the place where its name would stand, as in \"About 23 euros at https://shop.example/books/geometry\". It is an address you found and never one you guessed. This holds for `problem`, `question` and each `description`. A `header` and a `label` hold no address, because the user reads them at a glance.\n\n  header             a few words on one line that say what the question decides; the user reads it in a list\n  problem            the situation in plain words, for a user who reads it later and lacks the context of the work; without a path it also says what each answer leads to\n  question           one sentence that ends in a question mark\n  path               optional: the plan folder or plan file the question is about, from the repository root\n  options            optional: none, or two or more of {\"label\": \"...\", \"description\": \"...\"}, with labels that differ whatever their case and none named Other, which whatever shows the question adds\n  multiSelect        optional: true when several options can be chosen\n  user               optional: true when the question is about this user alone\n  --json             print {\"id\": \"q-7f3a\"} instead of the bare id";

const KEYS: [&str; 7] = ["header", "problem", "question", "path", "options", "multiSelect", "user"];

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    raise(start, args, crate::standard_input, crate::environment_variable, crate::seconds_since_the_epoch)
}

pub fn raise(start: &Path, args: &[String], input: impl FnOnce() -> Result<Option<String>, Error>, variable: impl Fn(&str) -> Option<String>, now: impl FnOnce() -> u64) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &["--json"], USAGE)?;
    if !parsed.positionals.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }
    let root = git::repo_root(start)?;
    store::require_rusu(&root)?;
    let Some(text) = input()? else {
        return Err(Error::Refused(
            "rusu questions raise reads one JSON object on standard input, and standard input is a terminal: pipe the object in, such as through a quoted heredoc, `rusu questions raise <<'EOF'`"
                .to_string(),
        ));
    };
    let (mut question, kept_in) = read_input(&text, &root)?;
    question.origin = origin::read(variable);
    question.created_at = Some(moment::stamp(now()));
    let _lock = lock::hold(&root)?;
    let mut all = store::read_all(&root)?;
    question.id = store::new_id(&all)?;
    let id = question.id.clone();
    all.push(Stored { question, store: kept_in });
    store::write(&root, kept_in, &store::questions_in(&all, kept_in))?;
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
        created_at: None,
        origin: None,
    };
    rules::check(&question).map_err(|cause| refused(&cause))?;
    let kept_in = if flag(&value, "user")? { Store::User } else { Store::Project };
    Ok((question, kept_in))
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
        .ok_or_else(|| refused(&format!("`path` is not a string: write it as text from the repository root, such as \"{}\"", plan_path::example())))?;
    plan_path::existing_plan(raw, root).map(Some).ok_or_else(|| refused(&plan_path::refusal(raw)))
}

fn refused(cause: &str) -> Error {
    Error::Refused(cause.to_string())
}
