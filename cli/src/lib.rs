pub mod check;
pub mod error;
pub mod init;
pub mod record;
pub mod sha256;
pub mod source;
pub mod update;
pub mod version;

use error::Error;

pub const HOME: &str = "https://github.com/jorispdejong/rusu";

pub const USAGE: &str = "usage: rusu <command>\n\nthe project of the current folder:\n  init [--source <address>]\n                     place the newest version of Rusu in the project\n  upgrade --check [--source <address>]\n                     compare the version the project records with the newest version of the source\n\nthis command:\n  self update        replace this command with its newest release\n  --version          print the version of this command\n  --help             print this text";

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
        "upgrade" => {
            let start = std::env::current_dir().map_err(|cause| Error::Io("the current directory".to_string(), cause.to_string()))?;
            match args.get(1).map(String::as_str) {
                Some("--check") => check::run(&start, &args[2..]),
                _ => Err(Error::Usage(check::USAGE.to_string())),
            }
        }
        "init" => {
            let project = std::env::current_dir().map_err(|cause| Error::Io("the current directory".to_string(), cause.to_string()))?;
            init::run(&project, &args[1..])
        }
        "self" => match args.get(1).map(String::as_str) {
            Some("update") => update::run(&args[2..]),
            Some("--help") => Ok(SELF_USAGE.to_string()),
            _ => Err(Error::Usage(SELF_USAGE.to_string())),
        },
        other => Err(Error::Usage(format!("unknown command `{other}`\n\n{USAGE}"))),
    }
}
