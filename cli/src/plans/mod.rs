pub mod boundary;
pub mod cleanup;
pub mod cleanup_mark;
pub mod cleanup_status;
pub mod coverage_add;
pub mod coverage_remove;
pub mod detector;
pub mod doc_lint;
pub mod drift_check;
pub mod drift_file;
pub mod find;
pub mod git;
pub mod history;
pub mod history_reads;
pub mod json;
pub mod paths;
pub mod plan_md;
pub mod tree;

use std::path::Path;

use crate::command::{group, Command};
use crate::error::Error;

pub const COVERAGE_USAGE: &str = "usage: rusu coverage <command>\n\ncommands:\n  add <plan.md> <path...>\n                     cover these files under this plan, stamped at HEAD\n  remove <plan.md> [path...]\n                     drop these files from this plan";

pub const BOUNDARY_USAGE: &str = "usage: rusu boundary <command>\n\ncommands:\n  set                add or drop the paths that bound the covered code";

pub const DRIFT_USAGE: &str = "usage: rusu drift <command>\n\ncommands:\n  check [folder] [--verbose]\n                     compare every covered file with its stamp and refresh the drift report";

pub const PLANS_USAGE: &str = "usage: rusu plans <command>\n\ncommands:\n  find <term...>     print the plans whose covered files match the terms";

pub const CLEANUP_USAGE: &str = "usage: rusu cleanup <command>\n\ncommands:\n  status [--under <folder>] [--pick] [--verbose]\n                     print the cleanup state of every plan folder\n  mark <folder>      record the verdict of a cleanup run on one plan folder\n  lint <folder>      print the broken links and the unknown code names of one plan folder";

pub fn coverage(start: &Path, args: &[String]) -> Result<String, Error> {
    let commands = [
        Command {
            name: "add",
            usage: coverage_add::USAGE,
            run: coverage_add::run,
        },
        Command {
            name: "remove",
            usage: coverage_remove::USAGE,
            run: coverage_remove::run,
        },
    ];
    group(start, args, COVERAGE_USAGE, &commands)
}

pub fn boundary(start: &Path, args: &[String]) -> Result<String, Error> {
    group(
        start,
        args,
        BOUNDARY_USAGE,
        &[Command {
            name: "set",
            usage: boundary::USAGE,
            run: boundary::run,
        }],
    )
}

pub fn drift(start: &Path, args: &[String]) -> Result<String, Error> {
    group(
        start,
        args,
        DRIFT_USAGE,
        &[Command {
            name: "check",
            usage: drift_check::USAGE,
            run: drift_check::run,
        }],
    )
}

pub fn plans(start: &Path, args: &[String]) -> Result<String, Error> {
    group(
        start,
        args,
        PLANS_USAGE,
        &[Command {
            name: "find",
            usage: find::USAGE,
            run: find::run,
        }],
    )
}

pub fn cleanup(start: &Path, args: &[String]) -> Result<String, Error> {
    let commands = [
        Command {
            name: "status",
            usage: cleanup_status::USAGE,
            run: cleanup_status::run,
        },
        Command {
            name: "mark",
            usage: cleanup_mark::USAGE,
            run: cleanup_mark::run,
        },
        Command {
            name: "lint",
            usage: doc_lint::USAGE,
            run: doc_lint::run,
        },
    ];
    group(start, args, CLEANUP_USAGE, &commands)
}
