use std::collections::BTreeSet;
use std::path::{Component, Path};

use crate::command;
use crate::error::Error;
use crate::plans::git;
use crate::plans::paths::{self, covered_by};
use crate::plans::tree;

pub const USAGE: &str = "usage: rusu boundary set [--include <path>] [--exclude <path>] [--remove-include <path>] [--remove-exclude <path>]\n\nSet the boundary of covered code, _rusu/plans/boundary.json, which no other command writes. Run it when `rusu coverage add` refuses a file outside the boundary and prints this command, or when setting a project up. Every flag repeats.\n\n  --include <path>          add a file or folder to the boundary\n  --exclude <path>          carve a folder back out of an include\n  --remove-include <path>   drop an include by its stored path\n  --remove-exclude <path>   drop an exclude by its stored path";

const FLAGS: [&str; 4] = ["--include", "--exclude", "--remove-include", "--remove-exclude"];

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &FLAGS, &[], USAGE)?;
    if !parsed.positionals.is_empty() {
        return Err(Error::Usage(USAGE.to_string()));
    }

    let root = git::repo_root(start)?;
    if !tree::plan_tree(&root).is_dir() {
        return Err(Error::Refused(format!("no plan tree at {}/", tree::PLAN_TREE_DIR)));
    }
    if FLAGS.iter().all(|flag| parsed.values(flag).is_empty()) {
        return Err(Error::Refused("nothing to do; pass --include/--exclude or a remove flag".to_string()));
    }

    let boundary = tree::read_boundary(&root)?;
    let mut include: BTreeSet<String> = boundary.include.into_iter().collect();
    for raw in parsed.values("--include") {
        include.insert(normalize(&raw, start, &root)?);
    }
    let mut exclude: BTreeSet<String> = boundary.exclude.into_iter().collect();
    for raw in parsed.values("--exclude") {
        exclude.insert(normalize(&raw, start, &root)?);
    }
    remove_entries(&mut include, &parsed.values("--remove-include"), start, &root, "include")?;
    remove_entries(&mut exclude, &parsed.values("--remove-exclude"), start, &root, "exclude")?;

    let includes: Vec<&String> = include.iter().collect();
    let stray: Vec<&str> = exclude.iter().filter(|entry| !covered_by(entry, &includes)).map(String::as_str).collect();
    if !stray.is_empty() {
        return Err(Error::Refused(format!("these excludes fall under no include (they carve nothing):\n  {}", stray.join("\n  "))));
    }

    tree::write_boundary(&root, &include, &exclude)?;
    Ok(format!(
        "boundary: {} include, {} exclude -> {}/{}",
        include.len(),
        exclude.len(),
        tree::PLAN_TREE_DIR,
        tree::BOUNDARY_FILENAME
    ))
}

fn normalize(raw: &str, start: &Path, root: &Path) -> Result<String, Error> {
    let path = paths::resolve_arg(raw, start, root)?;
    if !path.exists() {
        return Err(Error::Refused(format!("path not found: {raw}")));
    }
    if !paths::is_within(&path, root) {
        return Err(Error::Refused(format!("path is outside the repository: {raw}")));
    }
    let rel = paths::relative(&path, root)?;
    tree::reject_rusu_folder(&rel, raw)?;
    Ok(rel)
}

fn remove_entries(current: &mut BTreeSet<String>, targets: &[String], start: &Path, root: &Path, kind: &str) -> Result<(), Error> {
    for raw in targets {
        let mut candidates = vec![as_written(raw)];
        let resolved = paths::real(&start.join(raw));
        if paths::is_within(&resolved, root) {
            candidates.push(paths::relative(&resolved, root)?);
        }
        let matched: Vec<String> = candidates.into_iter().filter(|candidate| current.contains(candidate)).collect();
        if matched.is_empty() {
            return Err(Error::Refused(format!("{kind} entry not currently stored (nothing removed): {raw}")));
        }
        for entry in matched {
            current.remove(&entry);
        }
    }
    Ok(())
}

fn as_written(raw: &str) -> String {
    let parts: Vec<String> = Path::new(raw)
        .components()
        .filter_map(|part| match part {
            Component::Normal(name) => Some(name.to_string_lossy().to_string()),
            Component::ParentDir => Some("..".to_string()),
            _ => None,
        })
        .collect();
    if parts.is_empty() {
        return paths::REPO_ROOT_REL.to_string();
    }
    parts.join("/")
}
