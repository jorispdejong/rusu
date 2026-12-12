use std::path::Path;

use crate::error::Error;

pub const USAGE: &str = "usage: rusu boundary set [--include <path>] [--exclude <path>] [--remove-include <path>] [--remove-exclude <path>]";

pub fn run(_start: &Path, _args: &[String]) -> Result<String, Error> {
    Err(Error::Usage(USAGE.to_string()))
}
