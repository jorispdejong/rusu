pub mod check;
pub mod install;

use std::path::Path;

use crate::command::{group, Command};
use crate::error::Error;

pub const USAGE: &str =
    "usage: rusu hooks <command>\n\ncommands:\n  install            write the git hook of Rusu into this clone\n  check              compare the hook of this clone with the hook this command carries";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let commands = [
        Command {
            name: "install",
            usage: install::USAGE,
            run: install::run,
        },
        Command {
            name: "check",
            usage: check::USAGE,
            run: check::run,
        },
    ];
    group(start, args, USAGE, &commands)
}
