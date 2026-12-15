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
    InsideRepository(String, String),
    Installed(String),
    NoEngine(String, String, String),
    OldBinary(String, String),
    Upgrade(String),
    Library(String),
    Refused(String),
    Findings(String),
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
            Error::InsideRepository(folder, repository) => write!(f, "{folder} lies inside the git repository {repository}: run the command in the top folder of the project"),
            Error::Installed(version) => write!(f, "the project already holds Rusu {version}: an upgrade brings it to a newer version"),
            Error::NoEngine(source, version, folder) => write!(f, "the source {source} holds no {folder} at version {version}"),
            Error::OldBinary(binary, newest) => write!(f, "this command is {binary}, older than version {newest}: run `rusu self update`"),
            Error::Upgrade(cause) => write!(f, "{cause}"),
            Error::Library(cause) => write!(f, "{cause}"),
            Error::Refused(cause) => write!(f, "{cause}"),
            Error::Findings(text) => write!(f, "{text}"),
        }
    }
}

impl std::error::Error for Error {}
