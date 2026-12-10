pub mod check;
pub mod engine;
pub mod error;
pub mod files;
pub mod init;
pub mod library;
pub mod record;
pub mod sha256;
pub mod source;
pub mod update;
pub mod upgrade;
pub mod version;

use error::Error;

pub const HOME: &str = "https://github.com/jorispdejong/rusu";

pub const USAGE: &str = "usage: rusu <command>\n\nthe project of the current folder:\n  init [--source <address>]\n                     place the newest version of Rusu in the project\n  upgrade            bring the project to the newest version of Rusu\n  upgrade --check [--source <address>]\n                     compare the version the project records with the newest version of the source\n  upgrade --finish   swap the merged engine in and record the new version\n  upgrade --abort    drop an open upgrade and leave the project as it is\n\nthe library:\n  library list       print each template of the library with the moment a project takes it\n  library show <name>\n                     print one template\n\nthis command:\n  self update        replace this command with its newest release\n  --version          print the version of this command\n  --help             print this text";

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
            upgrade::run(&start, &args[1..])
        }
        "init" => {
            let project = std::env::current_dir().map_err(|cause| Error::Io("the current directory".to_string(), cause.to_string()))?;
            init::run(&project, &args[1..])
        }
        "library" => {
            let start = std::env::current_dir().map_err(|cause| Error::Io("the current directory".to_string(), cause.to_string()))?;
            library::run(&start, &args[1..])
        }
        "self" => match args.get(1).map(String::as_str) {
            Some("update") => update::run(&args[2..]),
            Some("--help") => Ok(SELF_USAGE.to_string()),
            _ => Err(Error::Usage(SELF_USAGE.to_string())),
        },
        other => Err(Error::Usage(format!("unknown command `{other}`\n\n{USAGE}"))),
    }
}
