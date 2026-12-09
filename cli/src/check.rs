use std::path::Path;

use crate::error::Error;
use crate::record;
use crate::source;

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let override_source = parse_args(args)?;
    let record = record::read(&record::find(start)?)?;
    let address = override_source.unwrap_or(record.source);
    let newest = source::newest(&address)?;
    if newest > record.version {
        Ok(format!("newer version: {newest} (the project records {})", record.version))
    } else {
        Ok(format!("up to date: {}", record.version))
    }
}

fn parse_args(args: &[String]) -> Result<Option<String>, Error> {
    match args {
        [] => Ok(None),
        [flag, address] if flag == "--source" => Ok(Some(address.clone())),
        _ => Err(Error::Usage("usage: rusu check [--source <address>]".to_string())),
    }
}
