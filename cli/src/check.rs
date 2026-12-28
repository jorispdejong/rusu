use std::path::Path;

use crate::error::Error;
use crate::record;
use crate::source;
use crate::version::Version;

pub const USAGE: &str = "usage: rusu upgrade --check [--source <address>]";

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    report(start, args, Version::parse(crate::binary_version()))
}

pub fn report(start: &Path, args: &[String], binary: Option<Version>) -> Result<String, Error> {
    let override_source = parse_args(args)?;
    let record = record::read(&record::find(start)?)?;
    let address = override_source.unwrap_or(record.source);
    let newest = source::newest(&address)?;
    let line = if newest > record.version {
        format!("newer version: {newest} (the project records {})", record.version)
    } else {
        format!("up to date: {}", record.version)
    };
    Ok(format!("{line}{}", behind(binary, record.version)))
}

pub fn behind(binary: Option<Version>, recorded: Version) -> String {
    match binary {
        Some(binary) if binary < recorded => format!("\nthis command is {binary}, older than the project: run `rusu self update`"),
        _ => String::new(),
    }
}

pub fn refuse_older(binary: Option<Version>, placed: Version) -> Result<(), Error> {
    match binary {
        Some(binary) if binary < placed => Err(Error::OldBinary(binary.to_string(), placed.to_string())),
        _ => Ok(()),
    }
}

fn parse_args(args: &[String]) -> Result<Option<String>, Error> {
    match args {
        [] => Ok(None),
        [flag, address] if flag == "--source" => Ok(Some(address.clone())),
        _ => Err(Error::Usage(USAGE.to_string())),
    }
}
