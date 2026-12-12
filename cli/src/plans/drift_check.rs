use std::path::Path;

use crate::error::Error;

pub const USAGE: &str = "usage: rusu drift check [folder] [--verbose]";

pub fn run(_start: &Path, _args: &[String]) -> Result<String, Error> {
    Err(Error::Usage(USAGE.to_string()))
}
