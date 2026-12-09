pub mod check;
pub mod error;
pub mod install;
pub mod record;
pub mod sha256;
pub mod source;
pub mod update;
pub mod version;

use error::Error;

pub const HOME: &str = "https://github.com/jorispdejong/rusu";

pub const USAGE: &str = "usage: rusu <command>\n\ncommands:\n  version            print the version of this command\n  update             replace this command with its newest release\n  install [--source <address>]\n                     place the newest version of Rusu in the project of the current folder\n  check [--source <address>]\n                     compare the version the project records with the newest version of the source";

pub fn binary_version() -> &'static str {
    option_env!("RUSU_VERSION").unwrap_or(env!("CARGO_PKG_VERSION"))
}

pub fn run(args: &[String]) -> Result<String, Error> {
    let Some(command) = args.first() else {
        return Err(Error::Usage(USAGE.to_string()));
    };
    match command.as_str() {
        "version" | "--version" | "-V" => Ok(format!("rusu {}", binary_version())),
        "help" | "--help" | "-h" => Ok(USAGE.to_string()),
        "check" => {
            let start = std::env::current_dir().map_err(|cause| Error::Io("the current directory".to_string(), cause.to_string()))?;
            check::run(&start, &args[1..])
        }
        "install" => {
            let project = std::env::current_dir().map_err(|cause| Error::Io("the current directory".to_string(), cause.to_string()))?;
            install::run(&project, &args[1..])
        }
        "update" => update::run(&args[1..]),
        other => Err(Error::Usage(format!("unknown command `{other}`\n\n{USAGE}"))),
    }
}
