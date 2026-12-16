mod support;

use rusu::error::Error;
use rusu::plans::detector::{build_report, Finding, Report};
use rusu::plans::drift_check;
use rusu::plans::json::{self, Value};
use support::{findings, object, refusal, stdout, Repo};

const UNKNOWN_COMMIT: &str = "0000000000000000000000000000000000000000";

fn set_boundary(repo: &Repo, include: &[&str], exclude: &[&str]) {
    let list = |items: &[&str]| Value::List(items.iter().map(|item| json::text(item)).collect());
    let text = json::render(&object(&[("include", list(include)), ("exclude", list(exclude))]));
    repo.write("_rusu/plans/boundary.json", &format!("{text}\n"));
}

fn cover(repo: &Repo, md: &str, files: &[&str]) {
    let (folder, md_name) = md.rsplit_once('/').unwrap();
    let coverage_rel = format!("{folder}/coverage.json");
    let head = repo.head();
    let mut entries = match repo.json(&coverage_rel) {
        Some(Value::Object(entries)) => entries,
        _ => Vec::new(),
    };
    let position = entries.iter().position(|(name, _)| name == md_name).unwrap_or_else(|| {
        entries.push((md_name.to_string(), Value::Object(Vec::new())));
        entries.len() - 1
    });
    let Value::Object(stamps) = &mut entries[position].1 else { panic!("not a file->sha object") };
    for file in files {
        stamps.retain(|(name, _)| name != file);
        stamps.push((file.to_string(), json::text(&head)));
    }
    repo.write(&coverage_rel, &format!("{}\n", json::render(&Value::Object(entries))));
}

fn base() -> Repo {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.write("src/b.py", "b");
    repo.write("_rusu/plans/plan-a/p.md", "# p");
    repo.write("_rusu/plans/plan-a/q.md", "# q");
    repo.commit("init");
    set_boundary(&repo, &["src"], &[]);
    repo
}

fn detect(repo: &Repo) -> Report {
    build_report(&repo.root).unwrap()
}

fn findings_for<'a>(report: &'a Report, md_id: &str) -> &'a [Finding] {
    report.by_md.get(md_id).map(Vec::as_slice).unwrap_or_default()
}

fn changed(report: &Report, md_id: &str) -> Vec<(String, Vec<String>)> {
    findings_for(report, md_id)
        .iter()
        .filter_map(|finding| match finding {
            Finding::Changed { rel, commits } => Some((rel.clone(), commits.iter().map(|commit| commit.subject.clone()).collect())),
            _ => None,
        })
        .collect()
}

fn removed(report: &Report, md_id: &str) -> Vec<Finding> {
    findings_for(report, md_id).iter().filter(|finding| matches!(finding, Finding::Removed { .. })).cloned().collect()
}

fn uncovered(report: &Report) -> Vec<String> {
    report.uncovered.iter().map(|found| found.rel.clone()).collect()
}

fn check(repo: &Repo, args: &[&str]) -> Result<String, Error> {
    let mut words = vec!["drift", "check"];
    words.extend(args);
    repo.run(&words)
}

#[test]
fn a_covered_tree_that_matches_its_stamps_has_no_drift() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    assert!(!detect(&repo).has_drift());
}

#[test]
fn a_changed_file_carries_its_commits_and_their_file_counts() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    repo.commit("cover");
    repo.write("src/a.py", "a2");
    repo.write("src/b.py", "b2");
    repo.commit("two-file edit");
    let report = detect(&repo);
    let Finding::Changed { rel, commits } = &findings_for(&report, "plan-a/p.md")[0] else {
        panic!("expected a change")
    };
    assert_eq!(rel, "src/a.py");
    assert_eq!(commits[0].file_count, 2);
    assert_eq!(findings_for(&report, "plan-a/p.md").len(), 1);
}

#[test]
fn a_surgical_commit_and_a_sweep_count_their_own_files() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    repo.commit("cover");
    repo.write("src/a.py", "a2");
    repo.commit("surgical");
    repo.write("src/a.py", "a3");
    repo.write("src/b.py", "b2");
    repo.write("src/c.py", "c");
    repo.commit("sweep");
    let report = detect(&repo);
    let Finding::Changed { commits, .. } = &findings_for(&report, "plan-a/p.md")[0] else {
        panic!("expected a change")
    };
    let counts: Vec<(String, usize)> = commits.iter().map(|commit| (commit.subject.clone(), commit.file_count)).collect();
    assert_eq!(counts, [("sweep".to_string(), 3), ("surgical".to_string(), 1)]);
}

#[test]
fn a_deleted_file_is_removed_without_a_rename_trail() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    repo.remove("src/a.py");
    repo.commit("delete a");
    let found = removed(&detect(&repo), "plan-a/p.md");
    assert_eq!(found.len(), 1);
    let Finding::Removed { rel, renames, .. } = &found[0] else { unreachable!() };
    assert_eq!(rel, "src/a.py");
    assert!(renames.is_empty());
}

#[test]
fn a_renamed_file_is_removed_with_its_trail_and_its_new_path_is_uncovered() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    repo.rename("src/a.py", "src/a_new.py");
    repo.commit("rename a");
    let short = repo.short("HEAD");
    let report = detect(&repo);
    let found = removed(&report, "plan-a/p.md");
    let Finding::Removed { renames, .. } = &found[0] else { panic!("expected a removal") };
    assert_eq!(found.len(), 1);
    assert_eq!(renames.len(), 1);
    assert_eq!((renames[0].dst.as_str(), renames[0].sha.as_str()), ("src/a_new.py", short.as_str()));
    let birth = report.uncovered.iter().find(|found| found.rel == "src/a_new.py").unwrap().birth.clone().unwrap();
    assert_eq!(birth.sha, short);
}

#[test]
fn a_rename_trail_follows_every_hop() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    repo.rename("src/a.py", "src/a2.py");
    repo.commit("rename 1");
    repo.rename("src/a2.py", "src/a3.py");
    repo.commit("rename 2");
    let found = removed(&detect(&repo), "plan-a/p.md");
    let Finding::Removed { renames, .. } = &found[0] else { panic!("expected a removal") };
    let destinations: Vec<&str> = renames.iter().map(|step| step.dst.as_str()).collect();
    assert_eq!(destinations, ["src/a2.py", "src/a3.py"]);
}

#[test]
fn an_edit_before_a_rename_shows_under_the_removal() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    repo.write("src/a.py", "edited");
    repo.commit("edit before move");
    repo.rename("src/a.py", "src/a_new.py");
    repo.commit("move a");
    let found = removed(&detect(&repo), "plan-a/p.md");
    let Finding::Removed { commits, .. } = &found[0] else { panic!("expected a removal") };
    assert!(commits.iter().any(|commit| commit.subject == "edit before move"));
}

#[test]
fn a_rename_before_the_stamp_stays_out_of_the_trail() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/b.py"]);
    repo.rename("src/a.py", "src/a_old.py");
    repo.commit("rename old a away");
    repo.write("src/a.py", "reborn");
    repo.commit("new file at old path");
    cover(&repo, "_rusu/plans/plan-a/q.md", &["src/a.py"]);
    repo.remove("src/a.py");
    repo.commit("delete reborn a");
    let found = removed(&detect(&repo), "plan-a/q.md");
    assert_eq!(found.len(), 1);
    let Finding::Removed { commits, renames, .. } = &found[0] else { unreachable!() };
    assert!(renames.is_empty());
    let subjects: Vec<&str> = commits.iter().map(|commit| commit.subject.as_str()).collect();
    assert!(subjects.contains(&"delete reborn a"));
    assert!(!subjects.contains(&"rename old a away"));
}

#[test]
fn a_file_in_the_boundary_without_a_plan_is_uncovered_with_its_birth() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    let report = detect(&repo);
    assert_eq!(uncovered(&report), ["src/b.py"]);
    assert_eq!(report.uncovered[0].birth.as_ref().unwrap().subject, "init");
}

#[test]
fn a_file_born_and_deleted_after_the_stamp_leaves_no_finding() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    repo.write("src/temp.py", "t");
    repo.commit("add temp");
    repo.remove("src/temp.py");
    repo.commit("remove temp");
    assert!(!detect(&repo).has_drift());
}

#[test]
fn a_file_under_two_plans_drifts_under_both() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    cover(&repo, "_rusu/plans/plan-a/q.md", &["src/a.py"]);
    repo.write("src/a.py", "a2");
    repo.commit("edit a");
    let report = detect(&repo);
    assert_eq!(changed(&report, "plan-a/p.md").len(), 1);
    assert_eq!(changed(&report, "plan-a/q.md").len(), 1);
}

#[test]
fn a_file_under_two_plans_is_reconciled_per_plan() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    cover(&repo, "_rusu/plans/plan-a/q.md", &["src/a.py"]);
    repo.write("src/a.py", "a2");
    repo.commit("edit a");
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    let report = detect(&repo);
    assert!(changed(&report, "plan-a/p.md").is_empty());
    assert_eq!(changed(&report, "plan-a/q.md"), [("src/a.py".to_string(), vec!["edit a".to_string()])]);
}

#[test]
fn an_excluded_file_leaves_no_finding_and_keeps_its_stamp() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    repo.write("src/a.py", "a2");
    repo.commit("edit a");
    set_boundary(&repo, &["src"], &["src/a.py"]);
    let report = detect(&repo);
    assert!(report.by_md.values().flatten().all(|finding| finding.rel() != "src/a.py"));
    assert!(repo.coverage("_rusu/plans/plan-a").unwrap().get("p.md").unwrap().get("src/a.py").is_some());
}

#[test]
fn an_excluded_file_that_is_deleted_leaves_no_finding() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    repo.remove("src/a.py");
    repo.commit("delete a");
    set_boundary(&repo, &["src"], &["src/a.py"]);
    assert!(!detect(&repo).has_drift());
}

#[test]
fn a_covered_file_outside_the_boundary_drifts_only_when_removed() {
    let repo = base();
    repo.write("tools/t.py", "t");
    repo.commit("add a tool");
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py", "tools/t.py"]);
    repo.write("tools/t.py", "t2");
    repo.commit("edit the tool");
    assert!(!detect(&repo).has_drift());
    repo.remove("tools/t.py");
    repo.commit("delete the tool");
    assert_eq!(removed(&detect(&repo), "plan-a/p.md").len(), 1);
}

#[test]
fn the_supporting_docs_of_a_plan_are_never_uncovered() {
    let repo = base();
    repo.write("_rusu/plans/plan-a/_docs/ui.md", "# ui rules");
    repo.commit("add supporting docs");
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    let report = detect(&repo);
    assert!(!report.has_drift());
}

#[test]
fn a_plan_is_named_from_the_root_of_the_plan_tree() {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.write("_rusu/plans/plan-a/deep/p.md", "# p");
    repo.write("_rusu/plans/top.md", "# top");
    repo.commit("init");
    set_boundary(&repo, &["src"], &[]);
    cover(&repo, "_rusu/plans/plan-a/deep/p.md", &["src/a.py"]);
    cover(&repo, "_rusu/plans/top.md", &["src/a.py"]);
    repo.write("src/a.py", "a2");
    repo.commit("edit");
    let ids: Vec<String> = detect(&repo).by_md.into_keys().collect();
    assert_eq!(ids, ["plan-a/deep/p.md", "top.md"]);
}

#[test]
fn a_boundary_at_the_root_leaves_the_rusu_folder_out() {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.write("_rusu/plans/plan-a/p.md", "# p");
    repo.write("_rusu/PROJECT.md", "# project");
    repo.write("_rusu/docs/MANUAL.md", "# manual");
    repo.write("_rusu/conventions/python.md", "# python");
    repo.commit("init");
    set_boundary(&repo, &["."], &[]);
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    assert!(uncovered(&detect(&repo)).is_empty());
}

#[test]
fn a_tracked_file_that_git_ignores_is_out_of_scope() {
    let repo = base();
    repo.write("src/generated/out.py", "out");
    repo.commit("track a generated file");
    repo.write(".gitignore", "src/generated/\n");
    repo.commit("ignore the generated folder");
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    assert!(uncovered(&detect(&repo)).is_empty());
}

#[test]
fn a_stamp_that_names_no_commit_is_lost_and_the_others_are_still_judged() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/q.md", &["src/b.py"]);
    let q = repo.coverage("_rusu/plans/plan-a").unwrap().get("q.md").unwrap().clone();
    let planted = object(&[("p.md", object(&[("src/a.py", json::text(UNKNOWN_COMMIT))])), ("q.md", q)]);
    repo.write("_rusu/plans/plan-a/coverage.json", &json::render(&planted));
    repo.commit("plant a stamp that names no commit");
    repo.write("src/b.py", "b2");
    repo.commit("edit b");
    let report = detect(&repo);
    assert_eq!(
        findings_for(&report, "plan-a/p.md"),
        [Finding::LostStamp {
            rel: "src/a.py".to_string(),
            stamp: UNKNOWN_COMMIT.to_string()
        }]
    );
    assert_eq!(changed(&report, "plan-a/q.md"), [("src/b.py".to_string(), vec!["edit b".to_string()])]);
}

#[test]
fn a_tree_without_plans_or_boundary_has_no_drift() {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.commit("init");
    assert!(!detect(&repo).has_drift());
    assert_eq!(check(&repo, &[]), Ok("_rusu/plans/: no drift - every covered file is reconciled.".to_string()));
}

#[test]
fn a_coverage_file_that_maps_no_files_is_refused() {
    let repo = base();
    repo.write("_rusu/plans/plan-a/coverage.json", r#"{"p.md": "text"}"#);
    assert!(refusal(check(&repo, &[])).ends_with("coverage.json: key p.md is not a file->sha object"));
    repo.write("_rusu/plans/plan-a/coverage.json", r#"{"p.md": {"src/a.py": 1}}"#);
    assert!(refusal(check(&repo, &[])).ends_with("coverage.json: key p.md is not a file->sha object"));
    repo.write("_rusu/plans/plan-a/coverage.json", "{broken");
    assert!(refusal(check(&repo, &[])).contains("coverage.json is not valid JSON"));
}

#[test]
fn drift_is_written_to_the_report_and_returned_as_findings() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    repo.write("src/a.py", "a2");
    repo.commit("edit a");
    assert_eq!(findings(check(&repo, &[])), "_rusu/plans/: drift in 1 plan - see _rusu/plans/DRIFT.md");
    let drift = repo.drift().unwrap();
    assert!(drift.contains("## plan-a/p.md"));
    assert!(drift.contains("- changed src/a.py"));
}

#[test]
fn the_report_holds_the_whole_text_of_every_finding() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    repo.commit("cover");
    repo.write("src/a.py", "a2");
    repo.commit("edit a");
    let edit = repo.short("HEAD");
    let born = repo.short("HEAD~2");
    let expected = format!(
        "# Drift\n\n> Reconcile this by following `_rusu/docs/recursive-planning/drift/CODE.md`. Never edit `coverage.json` or this file by hand.\n> The commands write both, and a stored value is the commit at which a plan and a file last agreed.\n\n## plan-a/p.md\n\n- changed src/a.py\n  {edit} (1 file) \"edit a\"\n\n## Uncovered\n\n- src/b.py\n  {born} (born) \"init\"\n"
    );
    assert_eq!(findings(check(&repo, &[])), "_rusu/plans/: drift in 1 plan, 1 uncovered file(s) - see _rusu/plans/DRIFT.md");
    assert_eq!(repo.drift().unwrap(), expected);
}

#[test]
fn a_clean_tree_writes_no_report_and_deletes_a_stale_one() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    assert_eq!(check(&repo, &[]), Ok("_rusu/plans/: no drift - every covered file is reconciled.".to_string()));
    assert_eq!(repo.drift(), None);
    repo.write("_rusu/plans/DRIFT.md", "stale");
    assert!(check(&repo, &[]).is_ok());
    assert_eq!(repo.drift(), None);
}

#[test]
fn the_uncovered_block_is_rendered() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    findings(check(&repo, &[]));
    let drift = repo.drift().unwrap();
    assert!(drift.contains("## Uncovered"));
    assert!(drift.contains("- src/b.py"));
    assert!(drift.contains("(born)"));
}

#[test]
fn a_removal_is_rendered_with_its_rename() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    repo.rename("src/a.py", "src/a_new.py");
    repo.commit("rename a");
    findings(check(&repo, &[]));
    let drift = repo.drift().unwrap();
    assert!(drift.contains("- removed src/a.py"));
    assert!(drift.contains(&format!("  {} rename -> src/a_new.py", repo.short("HEAD"))));
}

#[test]
fn a_commit_of_one_file_says_file() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py"]);
    repo.commit("cover");
    repo.write("src/a.py", "a2");
    repo.commit("solo");
    findings(check(&repo, &[]));
    let drift = repo.drift().unwrap();
    assert!(drift.contains("(1 file)") && !drift.contains("(1 files)"));
}

#[test]
fn a_lost_stamp_is_rendered_with_its_short_sha() {
    let repo = base();
    repo.write("_rusu/plans/plan-a/coverage.json", &format!(r#"{{"p.md": {{"src/a.py": "{UNKNOWN_COMMIT}"}}}}"#));
    repo.commit("plant a stamp that names no commit");
    findings(check(&repo, &[]));
    let drift = repo.drift().unwrap();
    assert!(drift.contains("- lost stamp src/a.py"));
    assert!(drift.contains("  00000000 names no commit in this repository"));
}

#[test]
fn verbose_adds_the_findings_of_the_scope() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    repo.write("src/a.py", "a2");
    repo.commit("edit a");
    let out = findings(check(&repo, &["--verbose"]));
    let (line, rest) = out.split_once('\n').unwrap();
    assert_eq!(line, "_rusu/plans/: drift in 1 plan - see _rusu/plans/DRIFT.md");
    assert_eq!(format!("{rest}\n"), repo.drift().unwrap());
    let scoped = findings(check(&repo, &["--verbose", "_rusu/plans/plan-a"]));
    assert_eq!(scoped.split_once('\n').unwrap(), ("_rusu/plans/plan-a/: drift in 1 plan - see _rusu/plans/DRIFT.md", rest));
}

#[test]
fn a_folder_that_is_absent_or_outside_the_plan_tree_is_refused() {
    let repo = base();
    assert_eq!(refusal(check(&repo, &["_rusu/plans/ghost"])), "not a folder: _rusu/plans/ghost");
    assert_eq!(refusal(check(&repo, &["src"])), "src is not inside the plan tree (_rusu/plans/)");
    assert_eq!(refusal(check(&repo, &["src/a.py"])), "not a folder: src/a.py");
}

fn two_plans() -> Repo {
    let repo = Repo::new();
    repo.write("src/a.py", "a");
    repo.write("src/b.py", "b");
    repo.write("_rusu/plans/shell/p.md", "# p");
    repo.write("_rusu/plans/files/q.md", "# q");
    repo.write("_rusu/plans/shells/r.md", "# r");
    repo.commit("init");
    set_boundary(&repo, &["src"], &[]);
    cover(&repo, "_rusu/plans/shell/p.md", &["src/a.py"]);
    cover(&repo, "_rusu/plans/files/q.md", &["src/b.py"]);
    cover(&repo, "_rusu/plans/shells/r.md", &["src/b.py"]);
    repo
}

#[test]
fn a_folder_narrows_the_result_to_its_plans_and_still_writes_the_whole_report() {
    let repo = two_plans();
    repo.write("src/b.py", "b2");
    repo.commit("edit b");
    assert_eq!(check(&repo, &["_rusu/plans/shell"]), Ok("_rusu/plans/shell/: no drift - every covered file is reconciled.".to_string()));
    let drift = repo.drift().unwrap();
    assert!(drift.contains("## files/q.md") && drift.contains("## shells/r.md"));
    assert_eq!(findings(check(&repo, &["_rusu/plans/files"])), "_rusu/plans/files/: drift in 1 plan - see _rusu/plans/DRIFT.md");
    assert_eq!(findings(check(&repo, &["_rusu/plans"])), "_rusu/plans/: drift in 2 plans - see _rusu/plans/DRIFT.md");
}

#[test]
fn a_folder_surfaces_its_own_drift_and_leaves_the_uncovered_files_to_the_whole_tree() {
    let repo = two_plans();
    repo.write("src/a.py", "a2");
    repo.write("src/c.py", "c");
    repo.commit("edit a and add c");
    assert_eq!(findings(check(&repo, &["_rusu/plans/shell"])), "_rusu/plans/shell/: drift in 1 plan - see _rusu/plans/DRIFT.md");
    assert_eq!(check(&repo, &["_rusu/plans/files"]), Ok("_rusu/plans/files/: no drift - every covered file is reconciled.".to_string()));
    assert_eq!(findings(check(&repo, &[])), "_rusu/plans/: drift in 1 plan, 1 uncovered file(s) - see _rusu/plans/DRIFT.md");
}

#[test]
fn a_folder_is_read_against_the_start_folder() {
    let repo = two_plans();
    repo.write("src/a.py", "a2");
    repo.commit("edit a");
    assert_eq!(
        findings(repo.run_from("_rusu/plans", &["drift", "check", "shell"])),
        "_rusu/plans/shell/: drift in 1 plan - see _rusu/plans/DRIFT.md"
    );
    assert_eq!(
        findings(repo.run_from("_rusu/plans/shell", &["drift", "check"])),
        "_rusu/plans/: drift in 1 plan - see _rusu/plans/DRIFT.md"
    );
}

#[test]
fn takes_one_folder_and_no_other_flag() {
    let repo = base();
    let usage = Err(Error::Usage(drift_check::USAGE.to_string()));
    assert_eq!(check(&repo, &["_rusu/plans", "_rusu/plans/plan-a"]), usage);
    assert_eq!(check(&repo, &["--other"]), usage);
    assert_eq!(check(&repo, &["--help"]), Ok(drift_check::USAGE.to_string()));
}

#[test]
fn refuses_a_folder_that_is_no_git_repository() {
    let repo = Repo::new();
    assert_eq!(refusal(support::run_in(&repo.base, &["drift", "check"])), "not inside a git repository");
}

#[test]
fn the_binary_prints_drift_to_standard_output_and_fails() {
    let repo = base();
    cover(&repo, "_rusu/plans/plan-a/p.md", &["src/a.py", "src/b.py"]);
    let clean = repo.binary("", &["drift", "check"]).output().unwrap();
    assert!(clean.status.success());
    assert_eq!(stdout(&clean), "_rusu/plans/: no drift - every covered file is reconciled.\n");
    repo.write("src/a.py", "a2");
    repo.commit("edit a");
    let drifted = repo.binary("", &["drift", "check"]).output().unwrap();
    assert_eq!(drifted.status.code(), Some(1));
    assert_eq!(stdout(&drifted), "_rusu/plans/: drift in 1 plan - see _rusu/plans/DRIFT.md\n");
    assert!(drifted.stderr.is_empty());
}
