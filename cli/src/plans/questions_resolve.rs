use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::plans::git;
use crate::plans::json::{self, Value};
use crate::plans::questions::{self, Store, Stored};
use crate::plans::questions_lock;

pub const USAGE: &str = "usage: rusu questions resolve <id>... [--json]\n\nRemove each named question, answered or open. When one id names no question, nothing is removed. A store left without a question is deleted.\n\n  <id>...            the ids of the questions, such as q-7f3a\n  --json             print {\"resolved\": [...]} with the ids removed";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &["--json"], USAGE)?;
    if parsed.positionals.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }
    let mut ids: Vec<String> = Vec::new();
    for id in &parsed.positionals {
        if !ids.contains(id) {
            ids.push(id.clone());
        }
    }
    let root = git::repo_root(start)?;
    let _lock = questions_lock::hold(&root)?;
    let all = questions::read_all(&root)?;
    for id in &ids {
        questions::find(&all, id)?;
    }
    let (removed, kept): (Vec<Stored>, Vec<Stored>) = all.into_iter().partition(|stored| ids.contains(&stored.question.id));
    for store in [Store::Project, Store::User] {
        if removed.iter().any(|stored| stored.store == store) {
            questions::write_store(&root, store, &questions::store_of(&kept, store))?;
        }
    }
    if parsed.has("--json") {
        return Ok(json::render(&Value::Object(vec![("resolved".to_string(), Value::List(ids.iter().map(|id| json::text(id)).collect()))])));
    }
    Ok(format!("resolved {}", ids.join(", ")))
}
