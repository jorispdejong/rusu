use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::plans::git;
use crate::plans::json;
use crate::plans::questions::{self, Answer};
use crate::plans::questions_lock;
use crate::plans::questions_rules;

pub const USAGE: &str = "usage: rusu questions answer <id> [--select <label>]... [--text <words>] [--json]\n\nStore the answer of the user to one question. An answer to an answered question replaces the earlier one.\n\n  <id>               the id of the question, such as q-7f3a\n  --select <label>   an option the user chose; repeat it for each option of a question where several can be chosen\n  --text <words>     the user's own words\n  --json             print the question with its answer as one JSON object";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &["--select", "--text"], &["--json"], USAGE)?;
    let [id] = parsed.positionals.as_slice() else {
        return Err(Error::Usage(USAGE.to_string()));
    };
    let chosen = parsed.values("--select");
    let text = parsed.value("--text").unwrap_or_default().trim().to_string();
    if chosen.is_empty() && text.is_empty() {
        return Err(Error::Refused("an answer needs --select <label>, --text <words> or both".to_string()));
    }
    let root = git::repo_root(start)?;
    let _lock = questions_lock::hold(&root)?;
    let mut all = questions::read_all(&root)?;
    let index = all.iter().position(|stored| stored.question.id == *id).ok_or_else(|| questions::unknown(id))?;
    let question = &all[index].question;
    if !chosen.is_empty() && question.options.is_empty() {
        return Err(Error::Refused(format!("{id} has no options to select: answer it with --text <words>")));
    }
    if let Some(missing) = chosen.iter().find(|label| !question.options.iter().any(|choice| choice.label == **label)) {
        let labels: Vec<&str> = question.options.iter().map(|choice| choice.label.as_str()).collect();
        return Err(Error::Refused(format!("{id} has no option labelled `{missing}`: its labels are {}", labels.join(", "))));
    }
    let selected: Vec<String> = question.options.iter().filter(|choice| chosen.contains(&choice.label)).map(|choice| choice.label.clone()).collect();
    if selected.len() > 1 && !question.multi_select {
        return Err(Error::Refused(format!(
            "{id} takes one option, and the answer selects {}: select one, and put the rest in --text",
            selected.len()
        )));
    }
    let answer = Answer { selected, text };
    questions_rules::check_answer(question, &answer).map_err(Error::Refused)?;
    all[index].question.answer = Some(answer);
    let store = all[index].store;
    questions::write_store(&root, store, &questions::store_of(&all, store))?;
    if parsed.has("--json") {
        return Ok(json::render(&questions::shown_value(&all[index], &root)));
    }
    Ok(format!("answered {id}"))
}
