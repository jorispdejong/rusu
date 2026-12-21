use std::collections::hash_map::RandomState;
use std::collections::BTreeSet;
use std::hash::{BuildHasher, Hasher};
use std::path::{Path, PathBuf};

use crate::error::Error;
use crate::files;
use crate::json::Entries;
use crate::json::{self, Value};
use crate::questions::moment;
use crate::questions::origin;
use crate::questions::rules;

pub const PROJECT_STORE: &str = "_rusu/questions.json";
pub const USER_STORE: &str = "_rusu/user/questions.json";

const ID_PREFIX: &str = "q-";
const ID_DIGITS: usize = 4;
const ID_SPACE: u32 = 1 << 16;
const PATH_MISSING_NOTE: &str = "this question's path no longer exists";
const STORE_KEYS: [&str; 10] = ["path", "header", "problem", "question", "options", "multiSelect", "answer", "createdAt", "provider", "session"];
const ENTRY_SHAPE: &str = r#""q-7f3a": {"path": "_rusu/plans/files", "header": "...", "problem": "...", "question": "...?", "options": [{"label": "...", "description": "..."}, {"label": "...", "description": "..."}], "multiSelect": false, "answer": {"selected": ["..."], "text": "..."}}, where `path` and `answer` are optional and `options` is [] or holds two or more, and where `createdAt`, and `provider` and `session` together, can follow"#;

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
pub struct Origin {
    pub provider: String,
    pub session: String,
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
    pub created_at: Option<String>,
    pub origin: Option<Origin>,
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

pub fn require_rusu(root: &Path) -> Result<(), Error> {
    let folder = Path::new(PROJECT_STORE).parent().unwrap_or(Path::new(PROJECT_STORE));
    if root.join(folder).is_dir() {
        return Ok(());
    }
    Err(Error::Refused(format!(
        "{} holds no {}/ folder, so it does not run on Rusu: run `rusu init` first",
        root.display(),
        files::slashed(folder)
    )))
}

pub fn read_all(root: &Path) -> Result<Vec<Stored>, Error> {
    let project = raw_entries(root, Store::Project)?;
    let user = raw_entries(root, Store::User)?;
    refuse_an_id_twice(&project, &user)?;
    let mut all = Vec::new();
    for (store, entries) in [(Store::Project, &project), (Store::User, &user)] {
        for (id, value) in entries {
            let question = question_from(id, value).map_err(|what| malformed(store, id, &what))?;
            all.push(Stored { question, store });
        }
    }
    all.sort_by(|a, b| a.question.id.cmp(&b.question.id));
    Ok(all)
}

pub fn write(root: &Path, kept_in: Store, questions: &[Question]) -> Result<(), Error> {
    let path = kept_in.path(root);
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
    json::write_file(&path, entries)
}

pub fn questions_in(all: &[Stored], kept_in: Store) -> Vec<Question> {
    all.iter().filter(|stored| stored.store == kept_in).map(|stored| stored.question.clone()).collect()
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
    free_id(&all.iter().map(|stored| stored.question.id.as_str()).collect())
}

fn free_id(taken: &BTreeSet<&str>) -> Result<String, Error> {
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
    question.path.as_ref().is_some_and(|path| !root.join(path).exists())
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
    if let Some(created_at) = &question.created_at {
        lines.push(format!("raised at: {created_at}"));
    }
    if let Some(origin) = &question.origin {
        lines.push(format!("raised in: {} session {}", origin.provider, origin.session));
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
    if let Some(created_at) = &question.created_at {
        entries.push(("createdAt".to_string(), json::text(created_at)));
    }
    if let Some(origin) = &question.origin {
        entries.push(("provider".to_string(), json::text(&origin.provider)));
        entries.push(("session".to_string(), json::text(&origin.session)));
    }
    entries
}

fn raw_entries(root: &Path, store: Store) -> Result<Entries, Error> {
    let path = store.path(root);
    if !path.exists() {
        return Ok(Vec::new());
    }
    let text = std::fs::read_to_string(&path).map_err(|cause| files::io(&path, cause))?;
    let value = json::parse_keeping_duplicates(&text).map_err(|cause| broken_store(store, &format!("is not valid JSON ({cause})")))?;
    match value {
        Value::Object(entries) => Ok(entries),
        _ => Err(broken_store(store, "is not a JSON object")),
    }
}

fn refuse_an_id_twice(project: &Entries, user: &Entries) -> Result<(), Error> {
    let taken: BTreeSet<&str> = project.iter().chain(user).map(|(id, _)| id.as_str()).collect();
    let fix = || {
        let free = free_id(&taken).map(|id| format!("`{id}`")).unwrap_or_else(|_| "an id no store holds".to_string());
        format!("when the two are one question, delete one of them; otherwise rename one of them to {free}, an id no store holds")
    };
    for (store, entries) in [(Store::Project, project), (Store::User, user)] {
        for (index, (id, value)) in entries.iter().enumerate() {
            if let Some((_, twin)) = entries[index + 1..].iter().find(|(other, _)| other == id) {
                return Err(Error::Refused(format!(
                    "{} holds the id `{id}` twice, as the question {} and as the question {}. A merge that kept a question of each branch under one id leaves this: {}",
                    store.rel(),
                    header_of(value),
                    header_of(twin),
                    fix()
                )));
            }
        }
    }
    if let Some((id, value)) = project.iter().find(|(id, _)| user.iter().any(|(other, _)| other == id)) {
        let twin = user.iter().find(|(other, _)| other == id).map(|(_, twin)| twin).unwrap_or(value);
        return Err(Error::Refused(format!(
            "the id `{id}` stands in {PROJECT_STORE}, as the question {}, and in {USER_STORE}, as the question {}. No two questions share an id across both stores: {}",
            header_of(value),
            header_of(twin),
            fix()
        )));
    }
    Ok(())
}

fn header_of(value: &Value) -> String {
    value
        .get("header")
        .and_then(Value::as_text)
        .map(|header| format!("`{header}`"))
        .unwrap_or_else(|| "without a header".to_string())
}

fn question_from(id: &str, value: &Value) -> Result<Question, String> {
    if !is_id(id) {
        return Err("the key is no id such as q-7f3a".to_string());
    }
    let Some(entries) = value.as_object() else {
        return Err("it is not a JSON object".to_string());
    };
    for (index, (key, _)) in entries.iter().enumerate() {
        if !STORE_KEYS.contains(&key.as_str()) {
            return Err(format!("the key `{key}` is unknown to a store"));
        }
        if entries[..index].iter().any(|(earlier, _)| earlier == key) {
            return Err(format!("the key `{key}` stands twice"));
        }
    }
    let text = |key: &str| value.get(key).and_then(Value::as_text).map(str::to_string).ok_or_else(|| format!("`{key}` is not a string"));
    let (header, problem, asked) = (text("header")?, text("problem")?, text("question")?);
    let path = match value.get("path") {
        None => None,
        Some(Value::Text(path)) => Some(path.clone()),
        Some(_) => return Err("`path` is not a string".to_string()),
    };
    let options = match value.get("options") {
        Some(Value::List(items)) => items
            .iter()
            .map(choice_from)
            .collect::<Option<Vec<_>>>()
            .ok_or("`options` holds an option that is not a `label` and a `description`")?,
        _ => return Err("`options` is not a list".to_string()),
    };
    let multi_select = match value.get("multiSelect") {
        Some(Value::Bool(flag)) => *flag,
        _ => return Err("`multiSelect` is not true or false".to_string()),
    };
    let answer = match value.get("answer") {
        None => None,
        Some(answer) => Some(answer_from(answer).ok_or("`answer` is not `selected` and `text`")?),
    };
    let created_at = match value.get("createdAt") {
        None => None,
        Some(Value::Text(stamp)) if moment::is_stamp(stamp) => Some(stamp.clone()),
        Some(_) => return Err("`createdAt` is not a moment in UTC such as 2026-12-21T08:03:11Z".to_string()),
    };
    let origin = match (value.get("provider"), value.get("session")) {
        (None, None) => None,
        (Some(Value::Text(provider)), Some(Value::Text(session))) if origin::is_provider(provider) && origin::is_session(session) => Some(Origin {
            provider: provider.clone(),
            session: session.clone(),
        }),
        _ => return Err("`provider` and `session` are not the tool and the session a question was raised in; they stand together or not at all".to_string()),
    };
    let question = Question {
        id: id.to_string(),
        path,
        header,
        problem,
        question: asked,
        options,
        multi_select,
        answer,
        created_at,
        origin,
    };
    rules::check(&question)?;
    if let Some(answer) = &question.answer {
        rules::check_answer(&question, answer)?;
    }
    Ok(question)
}

fn choice_from(value: &Value) -> Option<Choice> {
    exactly(value, &["label", "description"])?;
    Some(Choice {
        label: value.get("label")?.as_text()?.to_string(),
        description: value.get("description")?.as_text()?.to_string(),
    })
}

fn answer_from(value: &Value) -> Option<Answer> {
    exactly(value, &["selected", "text"])?;
    let selected = value.get("selected")?.as_list()?.iter().map(|label| label.as_text().map(str::to_string)).collect::<Option<Vec<_>>>()?;
    Some(Answer {
        selected,
        text: value.get("text")?.as_text()?.to_string(),
    })
}

fn exactly(value: &Value, keys: &[&str]) -> Option<()> {
    let entries = value.as_object()?;
    let names: Vec<&str> = entries.iter().map(|(key, _)| key.as_str()).collect();
    (names.len() == keys.len() && keys.iter().all(|key| names.contains(key))).then_some(())
}

fn broken_store(store: Store, what: &str) -> Error {
    Error::Refused(format!(
        "{} {what}. Only the rusu questions commands write it, so a merge by hand left it broken: mend it to one JSON object that holds each question under its id, as {ENTRY_SHAPE}",
        store.rel()
    ))
}

fn malformed(store: Store, id: &str, what: &str) -> Error {
    Error::Refused(format!(
        "{} holds an entry `{id}` that is no question: {what}. Only the rusu questions commands write the file, so a merge by hand left it broken: mend the entry to the shape of a store entry, {ENTRY_SHAPE}",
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
    use super::{is_id, new_id, Question, Store, Stored};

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
                created_at: None,
                origin: None,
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
}
