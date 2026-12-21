pub mod check;
pub mod command;
pub mod engine;
pub mod error;
pub mod files;
pub mod git;
pub mod hooks;
pub mod init;
pub mod json;
pub mod library;
pub mod paths;
pub mod plans;
pub mod questions;
pub mod record;
pub mod setup;
pub mod sha256;
pub mod source;
pub mod update;
pub mod upgrade;
pub mod user;
pub mod version;

use std::io::{IsTerminal, Read};
use std::path::Path;

use error::Error;

pub const HOME: &str = "https://github.com/jorispdejong/rusu";

pub const USAGE: &str = "usage: rusu <command>\n\nthe project of the current folder:\n  init [--source <address>]\n                     place the newest version of Rusu in the project, or go on from where its setup stands,\n                     or set up a user who has no USER.md yet\n  init --finish      end the setup once every part of it has its answer\n  upgrade            bring the project to the newest version of Rusu\n  upgrade --check [--source <address>]\n                     compare the version the project records with the newest version of the source\n  upgrade --finish   swap the merged engine in and record the new version\n  upgrade --abort    drop an open upgrade and leave the project as it is\n\nthe plans of the project:\n  coverage add <plan.md> <path...>\n                     cover these files under this plan, stamped at HEAD\n  coverage remove <plan.md> [path...]\n                     drop these files from this plan\n  boundary set       add or drop the paths that bound the covered code\n  drift check [folder] [--verbose]\n                     compare every covered file with its stamp and refresh the drift report\n  plans find <term...>\n                     print the plans whose covered files match the terms\n  cleanup status [--under <folder>] [--pick] [--verbose]\n                     print the cleanup state of every plan folder\n  cleanup mark <folder>\n                     record the verdict of a cleanup run on one plan folder\n  cleanup lint <folder>\n                     print the broken links and the unknown code names of one plan folder\n\nthe questions that wait for the user:\n  questions raise [--json]\n                     store the question read as one JSON object on standard input and print its id\n  questions list [--under <path> | --no-path] [--open | --answered] [--json]\n                     print one line per question that waits for the user\n  questions show <id> [--json]\n                     print one question in full\n  questions answer <id> [--select <label>]... [--text <words>] [--json]\n                     store the answer of the user\n  questions resolve <id>... [--json]\n                     remove these questions\n\nthe git hook of the project:\n  hooks install      write the git hook of Rusu into this clone\n  hooks check        compare the hook of this clone with the hook this command carries\n\nthe library:\n  library list       print each template of the library with the moment a project takes it\n  library show <name>\n                     print one template\n\nthis command:\n  self update        replace this command with its newest release\n  --version          print the version of this command\n  --help             print this text";

pub const SELF_USAGE: &str = "usage: rusu self <command>\n\ncommands:\n  update             replace this command with its newest release";

pub fn binary_version() -> &'static str {
    option_env!("RUSU_VERSION").unwrap_or(env!("CARGO_PKG_VERSION"))
}

pub fn run(args: &[String]) -> Result<String, Error> {
    let Some(command) = args.first() else {
        return Err(Error::Usage(USAGE.to_string()));
    };
    match command.as_str() {
        "--version" => Ok(format!("rusu {}", binary_version())),
        "help" | "--help" => Ok(USAGE.to_string()),
        "upgrade" => upgrade::run(&current_dir()?, &args[1..]),
        "init" => init::run(&current_dir()?, &args[1..]),
        "library" => library::run(&current_dir()?, &args[1..]),
        "coverage" => with_user_notice(plans::coverage, &args[1..]),
        "boundary" => with_user_notice(plans::boundary, &args[1..]),
        "drift" => with_user_notice(plans::drift, &args[1..]),
        "plans" => with_user_notice(plans::plans, &args[1..]),
        "questions" => with_user_notice(questions::run, &args[1..]),
        "cleanup" => with_user_notice(plans::cleanup, &args[1..]),
        "hooks" => hooks::run(&current_dir()?, &args[1..]),
        "self" => match args.get(1).map(String::as_str) {
            Some("update") => update::run(&args[2..]),
            Some("--help") => Ok(SELF_USAGE.to_string()),
            _ => Err(Error::Usage(SELF_USAGE.to_string())),
        },
        other => Err(Error::Usage(format!("unknown command `{other}`\n\n{USAGE}"))),
    }
}

fn with_user_notice(command: fn(&Path, &[String]) -> Result<String, Error>, args: &[String]) -> Result<String, Error> {
    let start = current_dir()?;
    let result = command(&start, args);
    if args.iter().take_while(|arg| arg.as_str() != "--").any(|arg| arg == "--help" || arg == "--json") {
        return result;
    }
    user::with_notice(result, &start)
}

pub fn standard_input() -> Result<Option<String>, Error> {
    let mut input = std::io::stdin();
    if input.is_terminal() {
        return Ok(None);
    }
    let mut text = String::new();
    input.read_to_string(&mut text).map_err(|cause| Error::Io("standard input".to_string(), cause.to_string()))?;
    Ok(Some(text))
}

pub fn environment_variable(name: &str) -> Option<String> {
    std::env::var(name).ok()
}

pub fn seconds_since_the_epoch() -> u64 {
    std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|elapsed| elapsed.as_secs()).unwrap_or(0)
}

fn current_dir() -> Result<std::path::PathBuf, Error> {
    std::env::current_dir().map_err(|cause| Error::Io("the current directory".to_string(), cause.to_string()))
}
