mod support;

use std::io::Write;
use std::process::Stdio;
use std::time::Duration;

use rusu::error::Error;
use rusu::json::{self, Value};
use rusu::questions::lock;
use rusu::questions::raise;
use rusu::questions::store::{is_id, PROJECT_STORE, USER_STORE};
use rusu::user;
use support::{refusal, stdout, Repo};

const ROOT: &str = "_rusu/plans";
const RAISED: u64 = 1_797_840_191;
const ASK: &str = r#"{"header": "Store", "problem": "It's split in two.", "question": "Which store holds it?"}"#;

fn tree() -> Repo {
    let repo = Repo::new();
    repo.write(&format!("{ROOT}/README.md"), "# Intent");
    repo.write(&format!("{ROOT}/MEMORY.md"), "# Memory");
    repo.write(&format!("{ROOT}/files/README.md"), "# Intent");
    repo.write(&format!("{ROOT}/files/MEMORY.md"), "# Memory");
    repo.write(&format!("{ROOT}/files/ingest.md"), "# ingest plan");
    repo.write(&format!("{ROOT}/files/_docs/source.md"), "# a source");
    repo.write(&format!("{ROOT}/loose/notes.md"), "# a folder without a README");
    repo.write("src/a.rs", "code\n");
    repo.write("_rusu/.gitignore", include_str!("../../engine/root/_rusu/.gitignore"));
    repo.commit("tree");
    repo
}

fn raise_from(repo: &Repo, folder: &str, args: &[&str], input: &str) -> Result<String, Error> {
    let words: Vec<String> = args.iter().map(|arg| arg.to_string()).collect();
    let text = input.to_string();
    raise::raise(&repo.root.join(folder), &words, move || Ok(Some(text)), |_| None, || RAISED)
}

fn raise(repo: &Repo, input: &str) -> String {
    raise_from(repo, "", &[], input).unwrap()
}

fn ask(extra: &str) -> String {
    format!("{}, {extra}}}", ASK.trim_end_matches('}'))
}

fn run(repo: &Repo, args: &[&str]) -> Result<String, Error> {
    let mut words = vec!["questions"];
    words.extend(args);
    repo.run(&words)
}

fn stores(repo: &Repo) -> (Option<String>, Option<String>) {
    (repo.read(PROJECT_STORE), repo.read(USER_STORE))
}

#[test]
fn raise_stores_a_question_under_a_new_id_and_prints_the_id() {
    let repo = tree();
    let id = raise(&repo, ASK);
    assert!(is_id(&id), "{id}");
    let store = repo.json(PROJECT_STORE).unwrap();
    let expected =
        json::parse(r#"{"header": "Store", "problem": "It's split in two.", "question": "Which store holds it?", "options": [], "multiSelect": false, "createdAt": "2026-12-21T08:03:11Z"}"#).unwrap();
    assert_eq!(store.get(&id), Some(&expected));
    assert!(repo.read(PROJECT_STORE).unwrap().ends_with("}\n"));
    assert_eq!(repo.read(USER_STORE), None);
}

#[test]
fn raise_keeps_the_ids_in_order_and_never_reuses_one() {
    let repo = tree();
    let mut ids: Vec<String> = (0..20).map(|_| raise(&repo, ASK)).collect();
    ids.extend((0..5).map(|_| raise(&repo, &ask(r#""user": true"#))));
    let mut unique = ids.clone();
    unique.sort();
    unique.dedup();
    assert_eq!(unique.len(), ids.len());
    let keys: Vec<String> = repo.json(PROJECT_STORE).unwrap().as_object().unwrap().iter().map(|(key, _)| key.clone()).collect();
    let mut sorted = keys.clone();
    sorted.sort();
    assert_eq!(keys, sorted);
    assert_eq!(keys.len(), 20);
}

#[test]
fn raise_with_json_prints_one_object() {
    let repo = tree();
    let out = raise_from(&repo, "", &["--json"], ASK).unwrap();
    let value = json::parse(&out).unwrap();
    assert!(is_id(value.get("id").and_then(Value::as_text).unwrap()));
}

#[test]
fn a_question_about_the_user_goes_to_the_store_git_ignores() {
    let repo = tree();
    let id = raise(&repo, &ask(r#""user": true"#));
    assert_eq!(repo.read(PROJECT_STORE), None);
    assert!(repo.json(USER_STORE).unwrap().get(&id).is_some());
    assert_eq!(repo.git(&["status", "--porcelain", "--", "_rusu/user"]), "");
    assert!(run(&repo, &["list"]).unwrap().contains("(this user alone)"));
}

#[test]
fn raise_takes_the_path_of_a_plan_from_the_repository_root() {
    let repo = tree();
    for (given, stored) in [
        ("_rusu/plans/files/ingest.md", "_rusu/plans/files/ingest.md"),
        ("_rusu/plans/files", "_rusu/plans/files"),
        ("_rusu/plans/files/", "_rusu/plans/files"),
        ("_rusu/plans/files/README.md", "_rusu/plans/files"),
        ("_rusu/plans", "_rusu/plans"),
        ("_rusu/plans/README.md", "_rusu/plans"),
    ] {
        let id = raise_from(&repo, "src", &[], &ask(&format!(r#""path": "{given}""#))).unwrap();
        let path = run(&repo, &["show", &id, "--json"]).map(|out| json::parse(&out).unwrap()).unwrap();
        assert_eq!(path.get("path").and_then(Value::as_text), Some(stored), "{given}");
    }
}

#[test]
fn raise_refuses_a_path_that_is_no_plan() {
    let repo = tree();
    for path in [
        "_rusu/plans/files/MEMORY.md",
        "_rusu/plans/files/_docs/source.md",
        "_rusu/plans/files/_docs",
        "_rusu/plans/loose",
        "_rusu/plans/loose/notes.md",
        "_rusu/plans/files/gone.md",
        "src/a.rs",
        "files/ingest.md",
        "../outside",
        "",
    ] {
        let cause = refusal(raise_from(&repo, "", &[], &ask(&format!(r#""path": "{path}""#))));
        assert!(cause.contains("is no plan folder and no plan file"), "{path}: {cause}");
    }
    assert!(refusal(raise_from(&repo, "", &[], &ask(r#""path": 3"#))).contains("`path` is not a string"));
    assert_eq!(stores(&repo), (None, None));
}

#[test]
fn raise_refuses_input_that_breaks_the_shape_of_a_question() {
    let repo = tree();
    let cases = [
        ("", "standard input is empty"),
        ("not json", "standard input is not JSON"),
        ("[1, 2]", "is not a JSON object"),
        (r#"{"header": "h", "problem": "p"}"#, "`question` is missing"),
        (r#"{"problem": "p", "question": "q?"}"#, "`header` is missing"),
        (r#"{"header": "h", "question": "q?"}"#, "`problem` is missing"),
        (r#"{"header": "  ", "problem": "p", "question": "q?"}"#, "`header` is empty"),
        (r#"{"header": 1, "problem": "p", "question": "q?"}"#, "`header` is not a string"),
        (r#"{"header": "h", "problem": "p", "question": "q"}"#, "does not end in a question mark"),
        (r#"{"header": "h", "problem": "p", "question": "q?", "id": "q-0000"}"#, "the key `id` is unknown"),
        (r#"{"header": "h", "problem": "p", "question": "q?", "answer": {}}"#, "the key `answer` is unknown"),
        (r#"{"header": "h", "problem": "p", "question": "q?", "provider": "codex"}"#, "the key `provider` is unknown"),
        (
            r#"{"header": "h", "problem": "p", "question": "q?", "createdAt": "2026-12-21T08:03:11Z"}"#,
            "the key `createdAt` is unknown",
        ),
        (r#"{"header": "h", "problem": "p", "question": "q?", "session": "s-1"}"#, "the key `session` is unknown"),
        (r#"{"header": "h", "problem": "p", "question": "q?", "user": "yes"}"#, "`user` is not true or false"),
        (r#"{"header": "h", "problem": "p", "question": "q?", "multiSelect": 1}"#, "`multiSelect` is not true or false"),
        (r#"{"header": "h", "problem": "p", "question": "q?", "multiSelect": true}"#, "has no options"),
    ];
    for (input, expected) in cases {
        let cause = refusal(raise_from(&repo, "", &[], input));
        assert!(cause.contains(expected), "{input}: {cause}");
    }
    assert_eq!(stores(&repo), (None, None));
}

#[test]
fn raise_refuses_options_that_break_their_rules() {
    let repo = tree();
    let cases = [
        (r#""options": [{"label": "A", "description": "a"}]"#, "holds one option"),
        (r#""options": [{"label": "A", "description": "a"}, {"label": "a", "description": "b"}]"#, "share the label"),
        (r#""options": [{"label": "A", "description": "a"}, {"label": "Other", "description": "b"}]"#, "labelled Other"),
        (r#""options": [{"label": "A", "description": "a"}, {"label": "OTHER", "description": "b"}]"#, "labelled Other"),
        (r#""options": [{"label": "A", "description": "a"}, {"label": "B"}]"#, "each with a `label` and a `description`"),
        (
            r#""options": [{"label": "A", "description": "a"}, {"label": "B", "description": " "}]"#,
            "each with a `label` and a `description`",
        ),
        (
            r#""options": [{"label": "A", "description": "a"}, {"label": "B", "description": "b", "x": 1}]"#,
            "each with a `label` and a `description`",
        ),
        (r#""options": ["A", "B"]"#, "each with a `label` and a `description`"),
        (r#""options": {"label": "A"}"#, "each with a `label` and a `description`"),
    ];
    for (extra, expected) in cases {
        let cause = refusal(raise_from(&repo, "", &[], &ask(extra)));
        assert!(cause.contains(expected), "{extra}: {cause}");
    }
    assert_eq!(stores(&repo), (None, None));
    let id = raise(&repo, &ask(r#""options": [], "multiSelect": false"#));
    assert!(is_id(&id));
}

#[test]
fn raise_refuses_arguments_a_terminal_and_a_repository_without_rusu() {
    let repo = tree();
    assert_eq!(raise_from(&repo, "", &["extra"], ASK), Err(Error::Usage(raise::USAGE.to_string())));
    assert_eq!(raise_from(&repo, "", &["--user"], ASK), Err(Error::Usage(raise::USAGE.to_string())));
    let terminal = raise::raise(&repo.root, &[], || Ok(None), |_| None, || RAISED);
    assert!(refusal(terminal).contains("standard input is a terminal"));
    let bare = Repo::new();
    assert!(refusal(raise_from(&bare, "", &[], ASK)).contains("does not run on Rusu"));
    assert_eq!(stores(&repo), (None, None));
}

#[test]
fn list_prints_one_line_per_question_in_the_order_of_the_ids() {
    let repo = tree();
    assert_eq!(run(&repo, &["list"]), Ok("no questions".to_string()));
    let ingest = raise(&repo, &ask(r#""path": "_rusu/plans/files/ingest.md""#));
    let loose = raise(&repo, ASK);
    let out = run(&repo, &["list"]).unwrap();
    let lines: Vec<&str> = out.lines().collect();
    assert_eq!(lines.len(), 2);
    let mut ids = [ingest.clone(), loose.clone()];
    ids.sort();
    assert!(lines[0].starts_with(&ids[0]) && lines[1].starts_with(&ids[1]), "{out}");
    let ingest_line = lines.iter().find(|line| line.starts_with(&ingest)).unwrap();
    assert!(
        ingest_line.contains("open") && ingest_line.contains("_rusu/plans/files/ingest.md") && ingest_line.ends_with("Store"),
        "{out}"
    );
    let loose_line = lines.iter().find(|line| line.starts_with(&loose)).unwrap();
    assert!(loose_line.contains(" - "), "{out}");
}

#[test]
fn list_keeps_what_its_filters_name() {
    let repo = tree();
    let ingest = raise(&repo, &ask(r#""path": "_rusu/plans/files/ingest.md""#));
    let folder = raise(&repo, &ask(r#""path": "_rusu/plans/files""#));
    let root = raise(&repo, &ask(r#""path": "_rusu/plans""#));
    let loose = raise(&repo, ASK);
    run(&repo, &["answer", &folder, "--text", "yes"]).unwrap();
    let ids = |args: &[&str]| -> Vec<String> {
        let mut words = vec!["list", "--json"];
        words.extend(args);
        let out = run(&repo, &words).unwrap();
        json::parse(&out)
            .unwrap()
            .as_list()
            .unwrap()
            .iter()
            .map(|item| item.get("id").and_then(Value::as_text).unwrap().to_string())
            .collect()
    };
    let sorted = |mut list: Vec<String>| {
        list.sort();
        list
    };
    assert_eq!(ids(&[]), sorted(vec![ingest.clone(), folder.clone(), root.clone(), loose.clone()]));
    assert_eq!(ids(&["--under", "_rusu/plans/files"]), sorted(vec![ingest.clone(), folder.clone()]));
    assert_eq!(ids(&["--under", "_rusu/plans/files/README.md"]), sorted(vec![ingest.clone(), folder.clone()]));
    assert_eq!(ids(&["--under", "_rusu/plans/files/ingest.md"]), vec![ingest.clone()]);
    assert_eq!(ids(&["--under", "_rusu/plans"]), sorted(vec![ingest.clone(), folder.clone(), root.clone()]));
    assert_eq!(ids(&["--under", "_rusu/plans/fil"]), Vec::<String>::new());
    assert_eq!(ids(&["--answered"]), vec![folder.clone()]);
    assert_eq!(ids(&["--no-path"]), vec![loose.clone()]);
    assert_eq!(ids(&["--no-path", "--answered"]), Vec::<String>::new());
    assert!(refusal(run(&repo, &["list", "--no-path", "--under", "_rusu/plans"])).contains("exclude each other"));
    assert_eq!(ids(&["--open", "--under", "_rusu/plans/files"]), vec![ingest.clone()]);
    let from_folder = support::run_in(&repo.path("_rusu/plans"), &["questions", "list", "--under", "files", "--answered"]).unwrap();
    assert!(from_folder.starts_with(&folder) && from_folder.lines().count() == 1, "{from_folder}");
    assert_eq!(run(&repo, &["list", "--under", "src", "--open"]), Ok("no question matches".to_string()));
    assert!(refusal(run(&repo, &["list", "--open", "--answered"])).contains("exclude each other"));
    assert_eq!(run(&repo, &["list", "extra"]), Err(Error::Usage(rusu::questions::list::USAGE.to_string())));
}

#[test]
fn show_prints_a_question_in_full() {
    let repo = tree();
    let id = raise(
        &repo,
        &ask(r#""path": "_rusu/plans/files", "options": [{"label": "A", "description": "one"}, {"label": "B", "description": "two"}], "multiSelect": true"#),
    );
    let out = run(&repo, &["show", &id]).unwrap();
    for part in [
        &format!("{id} (open)"),
        "path: _rusu/plans/files",
        "header: Store",
        "problem: It's split in two.",
        "question: Which store holds it?",
        "  - A: one",
        "  - B: two",
        "several",
    ] {
        assert!(out.contains(part), "{part}: {out}");
    }
    assert!(!out.contains("answer:") && !out.contains("note:"), "{out}");
    let value = json::parse(&run(&repo, &["show", &id, "--json"]).unwrap()).unwrap();
    assert_eq!(value.get("id").and_then(Value::as_text), Some(id.as_str()));
    assert_eq!(value.get("user"), Some(&Value::Bool(false)));
    assert_eq!(value.get("pathMissing"), Some(&Value::Bool(false)));
    assert_eq!(value.get("multiSelect"), Some(&Value::Bool(true)));
    assert_eq!(value.get("answer"), None);
    let loose = raise(&repo, ASK);
    assert_eq!(json::parse(&run(&repo, &["show", &loose, "--json"]).unwrap()).unwrap().get("pathMissing"), None);
    assert!(refusal(run(&repo, &["show", "q-zzzz"])).contains("no question q-zzzz"));
    assert_eq!(run(&repo, &["show"]), Err(Error::Usage(rusu::questions::show::USAGE.to_string())));
}

#[test]
fn raise_stores_the_moment_it_runs_at() {
    let repo = tree();
    let id = raise(&repo, ASK);
    let stored = json::parse(&repo.read(PROJECT_STORE).unwrap()).unwrap();
    assert_eq!(stored.get(&id).unwrap().get("createdAt").and_then(Value::as_text), Some("2026-12-21T08:03:11Z"));
    assert!(run(&repo, &["show", &id]).unwrap().contains("raised at: 2026-12-21T08:03:11Z"));
    let shown = json::parse(&run(&repo, &["show", &id, "--json"]).unwrap()).unwrap();
    assert_eq!(shown.get("createdAt").and_then(Value::as_text), Some("2026-12-21T08:03:11Z"));
    run(&repo, &["answer", &id, "--text", "the first"]).unwrap();
    assert!(run(&repo, &["show", &id]).unwrap().contains("raised at: 2026-12-21T08:03:11Z"));
    repo.write(PROJECT_STORE, &entry(""));
    assert!(!run(&repo, &["show", "q-7f3a"]).unwrap().contains("raised at"));
}

#[test]
fn raise_stores_the_tool_and_the_session_it_runs_in() {
    let repo = tree();
    let session = |name: &str| (name == "CLAUDE_CODE_SESSION_ID").then(|| "fbea79f7-7052".to_string());
    let id = raise::raise(&repo.root, &[], || Ok(Some(ASK.to_string())), session, || RAISED).unwrap();
    let stored = json::parse(&repo.read(PROJECT_STORE).unwrap()).unwrap();
    let entry = stored.get(&id).unwrap();
    assert_eq!(entry.get("provider").and_then(Value::as_text), Some("claude-code"));
    assert_eq!(entry.get("session").and_then(Value::as_text), Some("fbea79f7-7052"));
    assert!(run(&repo, &["show", &id]).unwrap().contains("raised in: claude-code session fbea79f7-7052"));
    let shown = json::parse(&run(&repo, &["show", &id, "--json"]).unwrap()).unwrap();
    assert_eq!(shown.get("session").and_then(Value::as_text), Some("fbea79f7-7052"));
    run(&repo, &["answer", &id, "--text", "the first"]).unwrap();
    assert!(run(&repo, &["show", &id]).unwrap().contains("raised in: claude-code session fbea79f7-7052"));
    let plain = raise(&repo, ASK);
    assert!(!run(&repo, &["show", &plain]).unwrap().contains("raised in"));
    assert_eq!(json::parse(&repo.read(PROJECT_STORE).unwrap()).unwrap().get(&plain).unwrap().get("provider"), None);
}

#[test]
fn a_question_whose_path_is_gone_stays_and_carries_a_note() {
    let repo = tree();
    let id = raise(&repo, &ask(r#""path": "_rusu/plans/files/ingest.md""#));
    let before = repo.read(PROJECT_STORE);
    std::fs::remove_file(repo.path("_rusu/plans/files/ingest.md")).unwrap();
    assert!(run(&repo, &["list"]).unwrap().contains("(note: this question's path no longer exists)"));
    assert!(run(&repo, &["show", &id]).unwrap().contains("note: this question's path no longer exists"));
    let value = json::parse(&run(&repo, &["show", &id, "--json"]).unwrap()).unwrap();
    assert_eq!(value.get("pathMissing"), Some(&Value::Bool(true)));
    assert_eq!(repo.read(PROJECT_STORE), before);
}

#[test]
fn answer_stores_the_choice_and_the_words_of_the_user() {
    let repo = tree();
    let id = raise(
        &repo,
        &ask(r#""options": [{"label": "A", "description": "one"}, {"label": "B", "description": "two"}, {"label": "C", "description": "three"}], "multiSelect": true"#),
    );
    assert_eq!(
        run(&repo, &["answer", &id, "--select", "C", "--select", "A", "--select", "C", "--text", " both of them "]),
        Ok(format!("answered {id}"))
    );
    let answer = repo.json(PROJECT_STORE).unwrap().get(&id).unwrap().get("answer").cloned().unwrap();
    assert_eq!(answer, json::parse(r#"{"selected": ["A", "C"], "text": "both of them"}"#).unwrap());
    let shown = run(&repo, &["show", &id]).unwrap();
    assert!(
        shown.contains(&format!("{id} (answered)")) && shown.contains("  selected: A, C") && shown.contains("  text: both of them"),
        "{shown}"
    );
    let replaced = json::parse(&run(&repo, &["answer", &id, "--select=B", "--json"]).unwrap()).unwrap();
    assert_eq!(replaced.get("answer").cloned().unwrap(), json::parse(r#"{"selected": ["B"], "text": ""}"#).unwrap());
    assert!(run(&repo, &["list", "--answered"]).unwrap().contains("answered"));
}

#[test]
fn answer_refuses_what_the_question_cannot_take() {
    let repo = tree();
    let single = raise(&repo, &ask(r#""options": [{"label": "A", "description": "one"}, {"label": "B", "description": "two"}]"#));
    let open = raise(&repo, ASK);
    let before = repo.read(PROJECT_STORE);
    assert!(refusal(run(&repo, &["answer", &single])).contains("needs --select"));
    assert!(refusal(run(&repo, &["answer", &single, "--text", "  "])).contains("needs --select"));
    assert!(refusal(run(&repo, &["answer", &single, "--select", "a"])).contains("no option labelled `a`: its labels are A, B"));
    assert!(refusal(run(&repo, &["answer", &single, "--select", "A", "--select", "B"])).contains("takes one option"));
    assert!(refusal(run(&repo, &["answer", &open, "--select", "A"])).contains("has no options"));
    assert!(refusal(run(&repo, &["answer", "q-0000", "--text", "x"])).contains("no question q-0000"));
    assert_eq!(run(&repo, &["answer", "--text", "x"]), Err(Error::Usage(rusu::questions::answer::USAGE.to_string())));
    assert_eq!(run(&repo, &["answer", &open, "--text"]), Err(Error::Usage(rusu::questions::answer::USAGE.to_string())));
    assert_eq!(repo.read(PROJECT_STORE), before);
    assert_eq!(run(&repo, &["answer", &single, "--select", "A", "--select", "A"]), Ok(format!("answered {single}")));
    assert_eq!(run(&repo, &["answer", &open, "--text", "fine"]), Ok(format!("answered {open}")));
}

#[test]
fn answer_writes_the_store_the_question_sits_in() {
    let repo = tree();
    let project = raise(&repo, ASK);
    let own = raise(&repo, &ask(r#""user": true"#));
    let before = repo.read(PROJECT_STORE);
    run(&repo, &["answer", &own, "--text", "mine"]).unwrap();
    assert_eq!(repo.read(PROJECT_STORE), before);
    assert!(repo.json(USER_STORE).unwrap().get(&own).unwrap().get("answer").is_some());
    assert!(repo.json(PROJECT_STORE).unwrap().get(&project).unwrap().get("answer").is_none());
}

#[test]
fn resolve_removes_questions_of_both_stores_and_deletes_an_empty_store() {
    let repo = tree();
    let first = raise(&repo, ASK);
    let second = raise(&repo, ASK);
    let own = raise(&repo, &ask(r#""user": true"#));
    assert_eq!(run(&repo, &["resolve", &first, &own, &first]), Ok(format!("resolved {first}, {own}")));
    assert_eq!(repo.read(USER_STORE), None);
    let left: Vec<String> = repo.json(PROJECT_STORE).unwrap().as_object().unwrap().iter().map(|(key, _)| key.clone()).collect();
    assert_eq!(left, vec![second.clone()]);
    let out = run(&repo, &["resolve", &second, "--json"]).unwrap();
    assert_eq!(json::parse(&out).unwrap(), json::parse(&format!(r#"{{"resolved": ["{second}"]}}"#)).unwrap());
    assert_eq!(stores(&repo), (None, None));
    assert_eq!(run(&repo, &["list"]), Ok("no questions".to_string()));
}

#[test]
fn resolve_removes_nothing_when_one_id_is_unknown() {
    let repo = tree();
    let id = raise(&repo, ASK);
    let before = repo.read(PROJECT_STORE);
    assert!(refusal(run(&repo, &["resolve", &id, "q-0000"])).contains("no question q-0000"));
    assert_eq!(repo.read(PROJECT_STORE), before);
    assert_eq!(run(&repo, &["resolve"]), Err(Error::Usage(rusu::questions::resolve::USAGE.to_string())));
}

#[test]
fn a_store_that_is_no_store_of_questions_is_refused_with_its_path() {
    let repo = tree();
    for (text, expected) in [
        ("[]", "is not a JSON object"),
        ("{", "is not valid JSON"),
        (r#"{"7f3a": {}}"#, "the key is no id"),
        (r#"{"q-7f3a": {"header": "h", "problem": "p"}}"#, "`question` is not a string"),
        (
            r#"{"q-7f3a": {"header": "h", "problem": "p", "question": "q?", "options": [], "multiSelect": false, "answer": {"selected": []}}}"#,
            "`answer` is not",
        ),
    ] {
        repo.write(PROJECT_STORE, text);
        let cause = refusal(run(&repo, &["list"]));
        assert!(cause.contains(PROJECT_STORE) && cause.contains(expected), "{text}: {cause}");
    }
}

fn entry(extra: &str) -> String {
    let base = r#""header": "h", "problem": "p", "question": "q?", "options": [], "multiSelect": false"#;
    let parts = if extra.is_empty() { base.to_string() } else { format!("{base}, {extra}") };
    format!(r#"{{"q-7f3a": {{{parts}}}}}"#)
}

const TWO: &str = r#""options": [{"label": "A", "description": "a"}, {"label": "B", "description": "b"}]"#;

#[test]
fn a_store_is_checked_by_every_rule_of_a_question_when_it_is_read() {
    let repo = tree();
    let with = |options: &str, rest: &str| format!(r#"{{"q-7f3a": {{"header": "h", "problem": "p", "question": "q?", "options": {options}, "multiSelect": false{rest}}}}}"#);
    let pair = r#"[{"label": "A", "description": "a"}, {"label": "B", "description": "b"}]"#;
    let cases = [
        (with("[]", r#", "provider": "codex""#), "`provider` and `session`"),
        (with("[]", r#", "provider": "codex", "session": "two words""#), "`provider` and `session`"),
        (
            r#"{"q-7f3a": {"header": " ", "problem": "p", "question": "q?", "options": [], "multiSelect": false}}"#.to_string(),
            "`header` is empty",
        ),
        (
            r#"{"q-7f3a": {"header": "a\nb", "problem": "p", "question": "q?", "options": [], "multiSelect": false}}"#.to_string(),
            "`header` holds a line break",
        ),
        (
            r#"{"q-7f3a": {"header": "h", "problem": "a\tb", "question": "q?", "options": [], "multiSelect": false}}"#.to_string(),
            "holds a control character",
        ),
        (
            r#"{"q-7f3a": {"header": "h", "problem": "p", "question": "q", "options": [], "multiSelect": false}}"#.to_string(),
            "does not end in a question mark",
        ),
        (
            r#"{"q-7f3a": {"header": "h", "problem": "p", "question": " ? ", "options": [], "multiSelect": false}}"#.to_string(),
            "only a question mark",
        ),
        (
            r#"{"q-7f3a": {"header": "h", "problem": "p", "question": "q?", "options": [], "multiSelect": true}}"#.to_string(),
            "has no options",
        ),
        (with(r#"[{"label": "A", "description": "a"}]"#, ""), "holds one option"),
        (with(r#"[{"label": "A", "description": "a"}, {"label": "other", "description": "b"}]"#, ""), "labelled Other"),
        (with(r#"[{"label": "Straße", "description": "a"}, {"label": "STRASSE", "description": "b"}]"#, ""), "share the label"),
        (with(r#"[{"label": "A", "description": ""}, {"label": "B", "description": "b"}]"#, ""), "that are not empty"),
        (
            with(r#"[{"label": "A", "description": "a", "x": 1}, {"label": "B", "description": "b"}]"#, ""),
            "`options` holds an option that is not",
        ),
        (entry(r#""path": "src/a.rs""#), "is no plan folder and no plan file"),
        (entry(r#""path": "_rusu/plans/files/README.md""#), "is no plan folder and no plan file"),
        (entry(r#""path": "_rusu/plans/files/_docs/source.md""#), "is no plan folder and no plan file"),
        (entry(r#""id": "q-7f3a""#), "the key `id` is unknown to a store"),
        (entry(r#""header": "again""#), "the key `header` stands twice"),
        (
            r#"{"q-7f3a": {"header": "h", "problem": "p", "question": "q?", "multiSelect": false}}"#.to_string(),
            "`options` is not a list",
        ),
        (
            r#"{"q-7f3a": {"header": "h", "problem": "p", "question": "q?", "options": []}}"#.to_string(),
            "`multiSelect` is not true or false",
        ),
        (entry(r#""answer": {"selected": [], "text": ""}"#), "no selected label and no text"),
        (entry(r#""answer": {"selected": [], "text": "a\rb"}"#), "holds a control character"),
        (entry(r#""answer": {"selected": ["A"], "text": ""}"#), "has no options"),
        (entry(r#""answer": {"selected": [], "text": "t", "extra": 1}"#), "`answer` is not"),
        (with(pair, r#", "answer": {"selected": ["a"], "text": ""}"#), "no option has that label"),
        (with(pair, r#", "answer": {"selected": ["A", "B"], "text": ""}"#), "takes one"),
        (with(pair, r#", "answer": {"selected": ["A", "A"], "text": ""}"#), "selects `A` twice"),
        (entry(r#""createdAt": "yesterday""#), "`createdAt` is not a moment"),
        (entry(r#""createdAt": 1797840191"#), "`createdAt` is not a moment"),
    ];
    for (text, expected) in cases {
        repo.write(PROJECT_STORE, &text);
        let cause = refusal(run(&repo, &["list"]));
        assert!(
            cause.contains(PROJECT_STORE) && cause.contains(expected) && cause.contains("the shape of a store entry"),
            "{text}: {cause}"
        );
        repo.write(USER_STORE, &text);
        std::fs::remove_file(repo.path(PROJECT_STORE)).unwrap();
        let cause = refusal(run(&repo, &["show", "q-7f3a"]));
        assert!(cause.contains(USER_STORE) && cause.contains(expected), "{text}: {cause}");
        std::fs::remove_file(repo.path(USER_STORE)).unwrap();
    }
    repo.write(
        PROJECT_STORE,
        &format!(
            r#"{{"q-7f3a": {{"path": "_rusu/plans/gone.md", "header": "h", "problem": "one\ntwo", "question": "q?", {TWO}, "multiSelect": true, "answer": {{"selected": ["A", "B"], "text": ""}}}}}}"#
        ),
    );
    assert!(run(&repo, &["show", "q-7f3a"]).unwrap().contains("note: this question's path no longer exists"));
}

#[test]
fn a_store_that_is_no_json_object_is_refused_with_the_fix() {
    let repo = tree();
    for text in ["{", "[]"] {
        repo.write(PROJECT_STORE, text);
        let cause = refusal(run(&repo, &["list"]));
        assert!(cause.contains(PROJECT_STORE) && cause.contains("mend it to one JSON object"), "{text}: {cause}");
    }
}

#[test]
fn an_id_that_stands_twice_is_refused_with_both_places_and_a_free_id() {
    let repo = tree();
    let twice = r#"{
  "q-7f3a": {"header": "First", "problem": "p", "question": "q?", "options": [], "multiSelect": false},
  "q-7f3a": {"header": "Second", "problem": "p", "question": "q?", "options": [], "multiSelect": false}
}"#;
    repo.write(PROJECT_STORE, twice);
    let cause = refusal(run(&repo, &["list"]));
    assert!(
        cause.contains(&format!("{PROJECT_STORE} holds the id `q-7f3a` twice")) && cause.contains("`First`") && cause.contains("`Second`") && cause.contains("rename one of them to `q-"),
        "{cause}"
    );
    assert!(!cause.contains("`q-7f3a`, an id no store holds"), "{cause}");
    let once = r#"{"q-7f3a": {"header": "Project", "problem": "p", "question": "q?", "options": [], "multiSelect": false}}"#;
    repo.write(PROJECT_STORE, once);
    repo.write(USER_STORE, &once.replace("Project", "Mine"));
    for args in [vec!["list"], vec!["show", "q-7f3a"], vec!["resolve", "q-7f3a"], vec!["answer", "q-7f3a", "--text", "x"]] {
        let cause = refusal(run(&repo, &args));
        assert!(
            cause.contains(&format!("stands in {PROJECT_STORE}, as the question `Project`, and in {USER_STORE}, as the question `Mine`")) && cause.contains("rename one of them"),
            "{args:?}: {cause}"
        );
    }
    assert!(refusal(raise_from(&repo, "", &[], ASK)).contains("stands in"));
    assert_eq!(repo.read(PROJECT_STORE).as_deref(), Some(once));
}

#[test]
fn raise_refuses_prose_that_breaks_the_rules_of_its_characters() {
    let repo = tree();
    let cases = [
        (r#"{"header": "two\nlines", "problem": "p", "question": "q?"}"#, "`header` holds a line break"),
        (r#"{"header": "a\u2028b", "problem": "p", "question": "q?"}"#, "`header` holds a line break"),
        (r#"{"header": "h", "problem": "a\tb", "question": "q?"}"#, "`problem` holds a control character"),
        (r#"{"header": "h", "problem": "p", "question": "a\u0007b?"}"#, "`question` holds a control character"),
        (r#"{"header": "h", "problem": "p", "question": "?"}"#, "only a question mark"),
        (r#"{"header": "h", "problem": "p", "question": " ?? "}"#, "only a question mark"),
    ];
    for (input, expected) in cases {
        let cause = refusal(raise_from(&repo, "", &[], input));
        assert!(cause.contains(expected), "{input}: {cause}");
    }
    for options in [
        r#"[{"label": "Straße", "description": "a"}, {"label": "STRASSE", "description": "b"}]"#,
        r#"[{"label": "Ärger", "description": "a"}, {"label": "äRGER", "description": "b"}]"#,
        r#"[{"label": "ΟΔΟΣ", "description": "a"}, {"label": "οδοσ", "description": "b"}]"#,
    ] {
        let cause = refusal(raise_from(&repo, "", &[], &ask(&format!(r#""options": {options}"#))));
        assert!(cause.contains("share the label"), "{options}: {cause}");
    }
    let cause = refusal(raise_from(
        &repo,
        "",
        &[],
        &ask(r#""options": [{"label": "A\tB", "description": "a"}, {"label": "C", "description": "b"}]"#),
    ));
    assert!(cause.contains("holds a control character"), "{cause}");
    assert_eq!(stores(&repo), (None, None));
    let id = raise(&repo, r#"{"header": "h", "problem": "one\ntwo", "question": "Which one?"}"#);
    assert!(run(&repo, &["show", &id]).unwrap().contains("problem: one\ntwo"));
    let cause = refusal(run(&repo, &["answer", &id, "--text", "a\tb"]));
    assert!(cause.contains("holds a control character"), "{cause}");
}

#[test]
fn commands_that_write_at_the_same_moment_all_land() {
    let repo = tree();
    let children: Vec<_> = (0..24)
        .map(|_| {
            let mut child = repo
                .binary("", &["questions", "raise"])
                .stdin(Stdio::piped())
                .stdout(Stdio::piped())
                .stderr(Stdio::piped())
                .spawn()
                .unwrap();
            child.stdin.take().unwrap().write_all(ASK.as_bytes()).unwrap();
            child
        })
        .collect();
    let mut ids: Vec<String> = children
        .into_iter()
        .map(|child| {
            let output = child.wait_with_output().unwrap();
            assert!(output.status.success(), "{}", support::stderr(&output));
            stdout(&output).trim().to_string()
        })
        .collect();
    ids.sort();
    let stored: Vec<String> = repo.json(PROJECT_STORE).unwrap().as_object().unwrap().iter().map(|(key, _)| key.clone()).collect();
    assert_eq!(stored, ids);
    let answers: Vec<_> = ids
        .iter()
        .map(|id| repo.binary("", &["questions", "answer", id, "--text", "yes"]).stdout(Stdio::piped()).spawn().unwrap())
        .collect();
    for child in answers {
        assert!(child.wait_with_output().unwrap().status.success());
    }
    let answered = json::parse(&run(&repo, &["list", "--answered", "--json"]).unwrap()).unwrap();
    assert_eq!(answered.as_list().map(Vec::len), Some(ids.len()));
    assert!(repo.read(lock::LOCK).is_none());
}

#[test]
fn a_lock_left_behind_is_named_with_the_fix_and_reading_needs_no_lock() {
    let repo = tree();
    let id = raise(&repo, ASK);
    repo.write(lock::LOCK, "4242\n");
    let cause = match lock::hold_waiting(&repo.root, Duration::from_millis(50)) {
        Err(Error::Refused(cause)) => cause,
        _ => panic!("the lock was taken"),
    };
    assert!(
        cause.contains(lock::LOCK) && cause.contains("process 4242") && cause.contains(&format!("delete {}", lock::LOCK)),
        "{cause}"
    );
    assert!(run(&repo, &["show", &id]).is_ok());
    assert!(run(&repo, &["list"]).is_ok());
    std::fs::remove_file(repo.path(lock::LOCK)).unwrap();
    assert!(refusal(run(&repo, &["answer", &id, "--select", "A"])).contains("has no options"));
    assert!(refusal(raise_from(&repo, "", &[], "{}")).contains("is missing"));
    assert!(repo.read(lock::LOCK).is_none());
    let bare = Repo::new();
    assert!(refusal(run(&bare, &["resolve", "q-0000"])).contains("does not run on Rusu"));
}

#[cfg(unix)]
#[test]
fn a_path_that_is_a_link_leading_nowhere_counts_as_gone() {
    let repo = tree();
    let id = raise(&repo, &ask(r#""path": "_rusu/plans/files/ingest.md""#));
    let missing = |repo: &Repo| json::parse(&run(repo, &["show", &id, "--json"]).unwrap()).unwrap().get("pathMissing").cloned();
    std::fs::remove_file(repo.path("_rusu/plans/files/ingest.md")).unwrap();
    std::os::unix::fs::symlink("nowhere.md", repo.path("_rusu/plans/files/ingest.md")).unwrap();
    assert_eq!(missing(&repo), Some(Value::Bool(true)));
    std::fs::remove_file(repo.path("_rusu/plans/files/ingest.md")).unwrap();
    std::os::unix::fs::symlink("README.md", repo.path("_rusu/plans/files/ingest.md")).unwrap();
    assert_eq!(missing(&repo), Some(Value::Bool(false)));
}

#[test]
fn list_refuses_a_path_outside_the_repository_with_the_fix() {
    let repo = tree();
    let outside = repo.root.parent().unwrap().to_string_lossy().to_string();
    for raw in [outside.as_str(), "../.."] {
        let cause = refusal(run(&repo, &["list", "--under", raw]));
        assert!(cause.contains("lies outside the repository") && cause.contains("give a plan folder or plan file"), "{raw}: {cause}");
    }
}

#[test]
fn the_group_answers_with_its_usage() {
    let repo = tree();
    assert_eq!(run(&repo, &[]), Err(Error::Usage(rusu::questions::USAGE.to_string())));
    assert_eq!(run(&repo, &["--help"]), Ok(rusu::questions::USAGE.to_string()));
    assert_eq!(run(&repo, &["raise", "--help"]), Ok(raise::USAGE.to_string()));
    assert_eq!(run(&repo, &["other"]), Err(Error::Usage(rusu::questions::USAGE.to_string())));
}

#[test]
fn the_usage_of_the_group_and_of_the_binary_name_every_flag_of_list() {
    let line = rusu::questions::list::USAGE.lines().next().unwrap().trim_start_matches("usage: rusu questions ");
    assert!(line.contains("--no-path"), "{line}");
    assert!(rusu::questions::USAGE.contains(&format!("  {line}\n")), "{}", rusu::questions::USAGE);
    assert!(rusu::USAGE.contains(&format!("  questions {line}\n")));
    let group = rusu::USAGE.split("\n\n").find(|group| group.starts_with("the questions")).unwrap();
    assert!(group.lines().skip(1).filter(|line| !line.starts_with("    ")).all(|line| line.starts_with("  questions ")), "{group}");
}

#[test]
fn the_binary_reads_standard_input_and_prints_json_without_the_notice() {
    let repo = tree();
    repo.write(rusu::record::RECORD_PATH, "source = \"https://example.com/rusu\"\nversion = \"0.1.0\"\n");
    repo.write(user::GUIDE, "the guide\n");
    let notice = user::notice(&repo.root).unwrap();
    let mut child = repo.binary("src", &["questions", "raise", "--json"]).stdin(Stdio::piped()).stdout(Stdio::piped()).spawn().unwrap();
    child.stdin.take().unwrap().write_all(ask(r#""path": "_rusu/plans/files""#).as_bytes()).unwrap();
    let output = child.wait_with_output().unwrap();
    assert!(output.status.success());
    let id = json::parse(&stdout(&output)).unwrap().get("id").and_then(Value::as_text).unwrap().to_string();
    let listed = stdout(&repo.binary("src", &["questions", "list", "--json"]).output().unwrap());
    assert_eq!(json::parse(&listed).unwrap().as_list().map(Vec::len), Some(1));
    let plain = stdout(&repo.binary("src", &["questions", "list"]).output().unwrap());
    assert!(plain.starts_with(&id) && plain.ends_with(&format!("{notice}\n")), "{plain}");
    let shown = stdout(&repo.binary("", &["questions", "show", &id, "--json"]).output().unwrap());
    assert!(json::parse(&shown).is_ok(), "{shown}");
}
