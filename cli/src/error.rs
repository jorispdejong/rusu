use std::fmt;

#[derive(Debug, PartialEq, Eq)]
pub enum Error {
    Usage(String),
    Io(String, String),
    NoRecord(String),
    BadRecord(String, String),
    Git(String),
    NoVersions(String),
    Update(String),
}

impl fmt::Display for Error {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Error::Usage(text) => write!(f, "{text}"),
            Error::Io(what, cause) => write!(f, "cannot read or write {what}: {cause}"),
            Error::NoRecord(start) => write!(f, "no _rusu/rusu.toml in {start} or in any folder above it"),
            Error::BadRecord(path, cause) => write!(f, "{path} is not a valid record: {cause}"),
            Error::Git(cause) => write!(f, "git failed: {cause}"),
            Error::NoVersions(source) => write!(f, "the source {source} has no version tag such as v1.2.3"),
            Error::Update(cause) => write!(f, "the update failed and this command is unchanged: {cause}"),
        }
    }
}

impl std::error::Error for Error {}
