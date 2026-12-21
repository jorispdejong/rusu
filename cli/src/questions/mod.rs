pub mod answer;
pub mod list;
pub mod lock;
pub mod moment;
pub mod origin;
pub mod raise;
pub mod resolve;
pub mod rules;
pub mod show;
pub mod store;

use std::path::Path;

use crate::command::{group, Command};
use crate::error::Error;

pub const USAGE: &str = "usage: rusu questions <command>\n\ncommands:\n  raise [--json]     store the question read as one JSON object on standard input and print its id\n  list [--under <path> | --no-path] [--open | --answered] [--json]\n                     print one line per question\n  show <id> [--json] print one question in full\n  answer <id> [--select <label>]... [--text <words>] [--json]\n                     store the answer of the user\n  resolve <id>... [--json]\n                     remove these questions\n\n`rusu questions <command> --help` says how a command is called.";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let commands = [
        Command {
            name: "raise",
            usage: raise::USAGE,
            run: raise::run,
        },
        Command {
            name: "list",
            usage: list::USAGE,
            run: list::run,
        },
        Command {
            name: "show",
            usage: show::USAGE,
            run: show::run,
        },
        Command {
            name: "answer",
            usage: answer::USAGE,
            run: answer::run,
        },
        Command {
            name: "resolve",
            usage: resolve::USAGE,
            run: resolve::run,
        },
    ];
    group(start, args, USAGE, &commands)
}
