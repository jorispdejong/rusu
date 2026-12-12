use std::collections::BTreeSet;
use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::plans::cleanup::{self, Ledger, CLEANED_VERDICT, CLEANUP_FILENAME, DEFERRED_VERDICT, NO_CLEANUP_VERDICT};
use crate::plans::doc_lint;
use crate::plans::git::{self, SHORT_SHA_LENGTH};
use crate::plans::json::{self, Value};
use crate::plans::paths;
use crate::plans::tree::{self, DRIFT_FILENAME};

pub const USAGE: &str = "usage: rusu cleanup mark <folder> [--no-cleanup | --defer | --undefer | --reopen] [--note <text>]\n\nRecord a verdict for a plan folder in the cleanup ledger (cleanup.json), stamped at HEAD. Run it after the cleanup commit and after the coverage stamp is itself committed; then commit the ledger as the slice's final commit. The ledger describes the current tree only: entries naming vanished folders are pruned on every write.\n\n  <folder>           the plan folder the verdict is about\n  --no-cleanup       the slice was inspected and needs no cleanup\n  --defer            defer this folder and its whole subtree: skipped regardless of changes until undeferred (requires --note)\n  --undefer          remove this folder's deferral\n  --reopen           withdraw a premature cleaned/no-cleanup verdict so the slice reads never-cleaned again\n  --note <text>      what cleaning this slice surfaced that the plans and code do not say; most marks carry none (required with --defer)";

const VERDICT_SWITCHES: [&str; 4] = ["--no-cleanup", "--defer", "--undefer", "--reopen"];
const EXEMPT_UNTRACKED: [&str; 2] = [DRIFT_FILENAME, CLEANUP_FILENAME];

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &["--note"], &VERDICT_SWITCHES, USAGE)?;
    let [folder_arg] = parsed.positionals.as_slice() else {
        return Err(Error::Usage(USAGE.to_string()));
    };
    if VERDICT_SWITCHES.iter().filter(|switch| parsed.has(switch)).count() > 1 {
        return Err(Error::Usage(USAGE.to_string()));
    }
    let note = parsed.value("--note").unwrap_or_default().trim().to_string();
    if parsed.has("--defer") && note.is_empty() {
        return Err(Error::Refused("--defer requires --note: the deferral's reason is the part that must stay visible".to_string()));
    }

    let root = git::repo_root(start)?;
    let folder = paths::resolve_arg(folder_arg, start, &root)?;
    let folder_rel = cleanup::require_plan_folder(&folder, &root, folder_arg)?;
    let key = cleanup::slice_key(&folder, &root)?;
    let mut ledger = cleanup::read_ledger(&root)?;

    if parsed.has("--reopen") {
        return reopen(ledger, &key, &folder_rel, &root);
    }
    if parsed.has("--undefer") {
        return undefer(ledger, &key, &folder_rel, &root);
    }
    if parsed.has("--defer") {
        let entry = vec![
            ("verdict".to_string(), json::text(DEFERRED_VERDICT)),
            ("date".to_string(), json::text(&head_date(&root)?)),
            ("note".to_string(), json::text(&note)),
        ];
        ledger.insert(key, Value::Object(entry));
        return close(ledger, &root, &format!("deferred {folder_rel} (whole subtree, until undeferred)"));
    }

    if let Some(covering) = cleanup::deferral_for(&key, &ledger) {
        return Err(Error::Refused(format!(
            "{folder_rel} is deferred (via ledger entry '{covering}'); undefer it before recording a cleanup verdict"
        )));
    }

    let watched = check_settled(&folder, &folder_rel, &root, &ledger)?;
    let head = git::head(&root)?;
    let verdict = if parsed.has("--no-cleanup") { NO_CLEANUP_VERDICT } else { CLEANED_VERDICT };
    let mut entry = vec![
        ("verdict".to_string(), json::text(verdict)),
        ("at".to_string(), json::text(&head)),
        ("date".to_string(), json::text(&head_date(&root)?)),
    ];
    if !note.is_empty() {
        entry.push(("note".to_string(), json::text(&note)));
    }
    entry.push(("files".to_string(), Value::List(watched.iter().map(|file| json::text(file)).collect())));
    ledger.insert(key, Value::Object(entry));
    let short: String = head.chars().take(SHORT_SHA_LENGTH).collect();
    close(ledger, &root, &format!("marked {folder_rel} {verdict} @ {short}"))
}

fn reopen(mut ledger: Ledger, key: &str, folder_rel: &str, root: &Path) -> Result<String, Error> {
    let Some(entry) = ledger.get(key) else {
        return Err(Error::Refused(format!("{folder_rel} has no ledger entry to reopen")));
    };
    if cleanup::verdict_of(entry) == Some(DEFERRED_VERDICT) {
        return Err(Error::Refused(format!("{folder_rel} is deferred; a deferral is lifted with --undefer, not reopened")));
    }
    ledger.remove(key);
    close(ledger, root, &format!("reopened {folder_rel} - it reads never-cleaned again and its old note is discarded"))
}

fn undefer(mut ledger: Ledger, key: &str, folder_rel: &str, root: &Path) -> Result<String, Error> {
    if ledger.get(key).and_then(cleanup::verdict_of) != Some(DEFERRED_VERDICT) {
        return Err(Error::Refused(format!(
            "{folder_rel} carries no deferral of its own (a deferral is undone at the folder it was set on)"
        )));
    }
    ledger.remove(key);
    close(ledger, root, &format!("undeferred {folder_rel}"))
}

fn check_settled(folder: &Path, folder_rel: &str, root: &Path, ledger: &Ledger) -> Result<Vec<String>, Error> {
    let tracked: BTreeSet<String> = git::tracked_files(root, &[folder_rel.to_string()])?.into_iter().collect();
    let slice = cleanup::build_slice(folder, root, &tracked, ledger)?;
    let watched = slice.watched_files();

    let own_prefix = format!("{folder_rel}/");
    let mut blocking: Vec<String> = git::untracked_files(root, &[folder_rel.to_string()])?
        .into_iter()
        .filter(|file| {
            let name = file.rsplit('/').next().unwrap_or_default();
            let own = file.strip_prefix(&own_prefix).is_some_and(|rest| !rest.contains('/'));
            own && !EXEMPT_UNTRACKED.contains(&name)
        })
        .collect();
    blocking.sort();
    refuse_listed("these slice files are untracked; the verdict stamps HEAD, so commit them first:", &blocking)?;

    let dirty = git::dirty_files(root, &watched)?;
    refuse_listed("these slice files have uncommitted changes; commit first, then mark:", &dirty)?;

    let live = git::live_paths(root)?;
    let missing: Vec<String> = slice.covered.iter().filter(|file| !live.contains(*file)).cloned().collect();
    refuse_listed("coverage names files that are gone at HEAD; reconcile the coverage first (rusu coverage remove):", &missing)?;

    let unstamped = cleanup::stale_stamps(folder, root)?;
    refuse_listed(
        "these covered files changed after their coverage stamp; stamp them again first (rusu coverage add), then mark:",
        &unstamped,
    )?;

    let mut dead_links = Vec::new();
    for md in &slice.own_mds {
        dead_links.extend(doc_lint::broken_links(md, root)?);
    }
    refuse_listed(
        "these plan docs link paths that do not exist; fix the links (rusu cleanup lint shows the full sweep), then mark:",
        &dead_links,
    )?;
    Ok(watched)
}

fn refuse_listed(message: &str, listed: &[String]) -> Result<(), Error> {
    if listed.is_empty() {
        return Ok(());
    }
    Err(Error::Refused(format!("{message}\n  {}", listed.join("\n  "))))
}

fn close(ledger: Ledger, root: &Path, message: &str) -> Result<String, Error> {
    let deferrals: BTreeSet<String> = ledger
        .iter()
        .filter(|(_, entry)| cleanup::verdict_of(entry) == Some(DEFERRED_VERDICT))
        .map(|(key, _)| key.clone())
        .collect();
    let pruned = cleanup::write_ledger(root, ledger)?;
    let mut lines: Vec<String> = pruned
        .iter()
        .map(|key| {
            if deferrals.contains(key) {
                format!(
                    "pruned '{key}' - WARNING: this was a DEFERRAL and its folder is gone; the do-not-clean decision is gone with it. If the concern lives on under a new name, defer it again there."
                )
            } else {
                format!("pruned '{key}' - its folder no longer exists, so the entry describes nothing")
            }
        })
        .collect();
    lines.push(format!("{message} - the ledger is the slice's final commit"));
    lines.push(tree::commit_hint(&cleanup::ledger_path(root), root, "Update cleanup ledger")?);
    Ok(lines.join("\n"))
}

fn head_date(root: &Path) -> Result<String, Error> {
    Ok(git::run(&["show", "-s", "--format=%cs", "HEAD"], root)?.unwrap_or_default())
}
