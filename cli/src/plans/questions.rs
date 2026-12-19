use std::collections::hash_map::RandomState;
use std::collections::BTreeSet;
use std::hash::{BuildHasher, Hasher};
use std::path::{Path, PathBuf};

use crate::error::Error;
use crate::files;
use crate::plans::json::{self, Value};
use crate::plans::plan_md::README_FILENAME;
use crate::plans::tree::{self, Entries};

pub const PROJECT_STORE: &str = "_rusu/questions.json";
pub const USER_STORE: &str = "_rusu/user/questions.json";

const ID_PREFIX: &str = "q-";
const ID_DIGITS: usize = 4;
const ID_SPACE: u32 = 1 << 16;
const PATH_MISSING_NOTE: &str = "this question's path no longer exists";

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Store {
    Project,
    User,
}

impl Store {
    pub fn rel(self) -> &'static str {
        match self {
            Store::Project => PROJECT_STORE,
            Store::User => USER_STORE,
        }
    }

    pub fn path(self, root: &Path) -> PathBuf {
        root.join(self.rel())
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Choice {
    pub label: String,
    pub description: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Answer {
    pub selected: Vec<String>,
    pub text: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Question {
    pub id: String,
    pub path: Option<String>,
    pub header: String,
    pub problem: String,
    pub question: String,
    pub options: Vec<Choice>,
    pub multi_select: bool,
    pub answer: Option<Answer>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Stored {
    pub question: Question,
    pub store: Store,
}

pub fn is_id(text: &str) -> bool {
    text.strip_prefix(ID_PREFIX)
        .is_some_and(|digits| digits.len() == ID_DIGITS && digits.chars().all(|c| c.is_ascii_digit() || ('a'..='f').contains(&c)))
}

pub fn read_store(root: &Path, store: Store) -> Result<Vec<Question>, Error> {
    let path = store.path(root);
    let entries = tree::read_json(&path, "a store of questions")?;
    entries.iter().map(|(id, value)| question_from(id, value).map_err(|what| malformed(store, id, &what))).collect()
}

pub fn read_all(root: &Path) -> Result<Vec<Stored>, Error> {
    let mut all = Vec::new();
    for store in [Store::Project, Store::User] {
        all.extend(read_store(root, store)?.into_iter().map(|question| Stored { question, store }));
    }
    all.sort_by(|a, b| a.question.id.cmp(&b.question.id));
    Ok(all)
}

pub fn write_store(root: &Path, store: Store, questions: &[Question]) -> Result<(), Error> {
    let path = store.path(root);
    if questions.is_empty() {
        if files::holds(&path) {
            std::fs::remove_file(&path).map_err(|cause| files::io(&path, cause))?;
        }
        return Ok(());
    }
    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent).map_err(|cause| files::io(parent, cause))?;
    }
    let mut sorted: Vec<&Question> = questions.iter().collect();
    sorted.sort_by(|a, b| a.id.cmp(&b.id));
    let entries: Entries = sorted.into_iter().map(|question| (question.id.clone(), stored_value(question))).collect();
    tree::write_json(&path, entries)
}

pub fn store_of(all: &[Stored], store: Store) -> Vec<Question> {
    all.iter().filter(|stored| stored.store == store).map(|stored| stored.question.clone()).collect()
}

pub fn find<'a>(all: &'a [Stored], id: &str) -> Result<&'a Stored, Error> {
    all.iter().find(|stored| stored.question.id == id).ok_or_else(|| unknown(id))
}

pub fn unknown(id: &str) -> Error {
    Error::Refused(format!(
        "no question {id} in {PROJECT_STORE} or {USER_STORE}: `rusu questions list` prints the ids of the questions there are"
    ))
}

pub fn new_id(all: &[Stored]) -> Result<String, Error> {
    let taken: BTreeSet<&str> = all.iter().map(|stored| stored.question.id.as_str()).collect();
    let start = random_number() % ID_SPACE;
    (0..ID_SPACE)
        .map(|step| format!("{ID_PREFIX}{:04x}", (start + step) % ID_SPACE))
        .find(|id| !taken.contains(id.as_str()))
        .ok_or_else(|| {
            Error::Refused(format!(
                "every id from {ID_PREFIX}0000 to {ID_PREFIX}ffff is taken: resolve the questions that are settled, then raise again"
            ))
        })
}

pub fn path_missing(question: &Question, root: &Path) -> bool {
    question.path.as_ref().is_some_and(|path| !files::holds(&root.join(path)))
}

pub fn shown_value(stored: &Stored, root: &Path) -> Value {
    let question = &stored.question;
    let mut entries = vec![("id".to_string(), json::text(&question.id))];
    entries.extend(question_entries(question));
    entries.push(("user".to_string(), Value::Bool(stored.store == Store::User)));
    if question.path.is_some() {
        entries.push(("pathMissing".to_string(), Value::Bool(path_missing(question, root))));
    }
    Value::Object(entries)
}

pub fn shown_text(stored: &Stored, root: &Path) -> String {
    let question = &stored.question;
    let state = if question.answer.is_some() { "answered" } else { "open" };
    let mut lines = vec![format!("{} ({state})", question.id)];
    if stored.store == Store::User {
        lines.push(format!("store: {USER_STORE}, about this user alone"));
    }
    lines.push(format!("path: {}", question.path.as_deref().unwrap_or("-")));
    if path_missing(question, root) {
        lines.push(format!("note: {PATH_MISSING_NOTE}"));
    }
    lines.push(format!("header: {}", question.header));
    lines.push(format!("problem: {}", question.problem));
    lines.push(format!("question: {}", question.question));
    if !question.options.is_empty() {
        let kind = if question.multi_select {
            "options, several can be chosen:"
        } else {
            "options, one can be chosen:"
        };
        lines.push(kind.to_string());
        lines.extend(question.options.iter().map(|choice| format!("  - {}: {}", choice.label, choice.description)));
    }
    if let Some(answer) = &question.answer {
        lines.push("answer:".to_string());
        if !answer.selected.is_empty() {
            lines.push(format!("  selected: {}", answer.selected.join(", ")));
        }
        if !answer.text.is_empty() {
            lines.push(format!("  text: {}", answer.text));
        }
    }
    lines.join("\n")
}

pub fn listed_text(shown: &[&Stored], root: &Path) -> String {
    let path_width = shown.iter().map(|stored| stored.question.path.as_deref().unwrap_or("-").chars().count()).max().unwrap_or(1);
    shown
        .iter()
        .map(|stored| {
            let question = &stored.question;
            let state = if question.answer.is_some() { "answered" } else { "open" };
            let path = question.path.as_deref().unwrap_or("-");
            let mut line = format!("{}  {state:<8}  {path:<path_width$}  {}", question.id, question.header);
            if stored.store == Store::User {
                line.push_str("  (this user alone)");
            }
            if path_missing(question, root) {
                line.push_str(&format!("  (note: {PATH_MISSING_NOTE})"));
            }
            line
        })
        .collect::<Vec<_>>()
        .join("\n")
}

pub fn without_readme(path: &str) -> String {
    let trimmed = path.trim_end_matches('/');
    match trimmed.strip_suffix(README_FILENAME) {
        Some("") => ".".to_string(),
        Some(folder) if folder.ends_with('/') => folder.trim_end_matches('/').to_string(),
        _ => trimmed.to_string(),
    }
}

fn stored_value(question: &Question) -> Value {
    Value::Object(question_entries(question))
}

fn question_entries(question: &Question) -> Entries {
    let mut entries = Vec::new();
    if let Some(path) = &question.path {
        entries.push(("path".to_string(), json::text(path)));
    }
    entries.push(("header".to_string(), json::text(&question.header)));
    entries.push(("problem".to_string(), json::text(&question.problem)));
    entries.push(("question".to_string(), json::text(&question.question)));
    let options = question
        .options
        .iter()
        .map(|choice| Value::Object(vec![("label".to_string(), json::text(&choice.label)), ("description".to_string(), json::text(&choice.description))]))
        .collect();
    entries.push(("options".to_string(), Value::List(options)));
    entries.push(("multiSelect".to_string(), Value::Bool(question.multi_select)));
    if let Some(answer) = &question.answer {
        let selected = Value::List(answer.selected.iter().map(|label| json::text(label)).collect());
        entries.push((
            "answer".to_string(),
            Value::Object(vec![("selected".to_string(), selected), ("text".to_string(), json::text(&answer.text))]),
        ));
    }
    entries
}

fn question_from(id: &str, value: &Value) -> Result<Question, String> {
    if !is_id(id) {
        return Err("the key is no id such as q-7f3a".to_string());
    }
    if value.as_object().is_none() {
        return Err("it is not a JSON object".to_string());
    }
    let text = |key: &str| value.get(key).and_then(Value::as_text).map(str::to_string).ok_or_else(|| format!("`{key}` is not a string"));
    let path = match value.get("path") {
        None => None,
        Some(Value::Text(path)) => Some(path.clone()),
        Some(_) => return Err("`path` is not a string".to_string()),
    };
    let options = match value.get("options") {
        None => Vec::new(),
        Some(Value::List(items)) => items
            .iter()
            .map(choice_from)
            .collect::<Option<Vec<_>>>()
            .ok_or("`options` holds an option that is not a label and a description")?,
        Some(_) => return Err("`options` is not a list".to_string()),
    };
    let multi_select = match value.get("multiSelect") {
        None => false,
        Some(Value::Bool(flag)) => *flag,
        Some(_) => return Err("`multiSelect` is not true or false".to_string()),
    };
    let answer = match value.get("answer") {
        None => None,
        Some(answer) => Some(answer_from(answer).ok_or("`answer` is not `selected` and `text`")?),
    };
    Ok(Question {
        id: id.to_string(),
        path,
        header: text("header")?,
        problem: text("problem")?,
        question: text("question")?,
        options,
        multi_select,
        answer,
    })
}

fn choice_from(value: &Value) -> Option<Choice> {
    Some(Choice {
        label: value.get("label")?.as_text()?.to_string(),
        description: value.get("description")?.as_text()?.to_string(),
    })
}

fn answer_from(value: &Value) -> Option<Answer> {
    let selected = value.get("selected")?.as_list()?.iter().map(|label| label.as_text().map(str::to_string)).collect::<Option<Vec<_>>>()?;
    Some(Answer {
        selected,
        text: value.get("text")?.as_text()?.to_string(),
    })
}

fn malformed(store: Store, id: &str, what: &str) -> Error {
    Error::Refused(format!(
        "{} holds an entry `{id}` that is no question: {what}. Only the rusu questions commands write the file, so mend the entry by hand, such as after a merge, to the shape `rusu questions show --json` prints",
        store.rel()
    ))
}

fn random_number() -> u32 {
    let mut hasher = RandomState::new().build_hasher();
    hasher.write_u32(std::process::id());
    if let Ok(elapsed) = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH) {
        hasher.write_u128(elapsed.as_nanos());
    }
    let mixed = hasher.finish();
    (mixed ^ (mixed >> 32)) as u32
}

#[cfg(test)]
mod tests {
    use super::{is_id, new_id, without_readme, Question, Store, Stored};

    fn stored(id: &str) -> Stored {
        Stored {
            question: Question {
                id: id.to_string(),
                path: None,
                header: "h".to_string(),
                problem: "p".to_string(),
                question: "q?".to_string(),
                options: Vec::new(),
                multi_select: false,
                answer: None,
            },
            store: Store::Project,
        }
    }

    #[test]
    fn an_id_is_q_and_four_lowercase_hexadecimal_characters() {
        assert!(is_id("q-7f3a"));
        assert!(is_id("q-0000"));
        for wrong in ["q-7F3A", "q-7f3", "q-7f3ab", "x-7f3a", "q-7g3a", "7f3a", "q-"] {
            assert!(!is_id(wrong), "{wrong}");
        }
    }

    #[test]
    fn a_new_id_is_free_in_both_stores() {
        let id = new_id(&[]).unwrap();
        assert!(is_id(&id));
        let all: Vec<Stored> = (0..65535u32).map(|number| stored(&format!("q-{number:04x}"))).collect();
        assert_eq!(new_id(&all).unwrap(), "q-ffff");
        let mut full = all;
        full.push(stored("q-ffff"));
        assert!(new_id(&full).is_err());
    }

    #[test]
    fn a_readme_stands_for_its_folder() {
        assert_eq!(without_readme("_rusu/plans/a/README.md"), "_rusu/plans/a");
        assert_eq!(without_readme("_rusu/plans/a/"), "_rusu/plans/a");
        assert_eq!(without_readme("_rusu/plans/a.md"), "_rusu/plans/a.md");
        assert_eq!(without_readme("README.md"), ".");
        assert_eq!(without_readme("_rusu/plans/NOTREADME.md"), "_rusu/plans/NOTREADME.md");
    }
}
