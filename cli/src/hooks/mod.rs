pub mod check;
pub mod format;
pub mod glob;
pub mod install;
pub mod project_rules;
pub mod toml;

use std::path::Path;

use crate::command::{group, Command};
use crate::error::Error;

pub const USAGE: &str = "usage: rusu hooks <command>\n\ncommands:\n  install            write the git hooks of Rusu into this clone\n  check              compare the hooks of this clone with the hooks this command carries\n  format <paths-file>\n                     run the staged-file rules of the project over the listed paths";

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
        Command {
            name: "format",
            usage: format::USAGE,
            run: format::run,
        },
    ];
    group(start, args, USAGE, &commands)
}
