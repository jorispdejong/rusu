use std::path::{Path, PathBuf};

use crate::error::Error;
use crate::version::Version;

pub const RECORD_PATH: &str = "_rusu/rusu.toml";

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Record {
    pub source: String,
    pub version: Version,
}

pub fn find(start: &Path) -> Result<PathBuf, Error> {
    let mut folder = Some(start);
    while let Some(current) = folder {
        let candidate = current.join(RECORD_PATH);
        if candidate.is_file() {
            return Ok(candidate);
        }
        folder = current.parent();
    }
    Err(Error::NoRecord(start.display().to_string()))
}

pub fn read(path: &Path) -> Result<Record, Error> {
    let shown = path.display().to_string();
    let text = std::fs::read_to_string(path).map_err(|cause| Error::Io(shown.clone(), cause.to_string()))?;
    parse(&text).map_err(|cause| Error::BadRecord(shown, cause))
}

pub fn write(path: &Path, record: &Record) -> Result<(), Error> {
    let shown = path.display().to_string();
    let temporary = path.with_extension("toml.tmp");
    std::fs::write(&temporary, render(record)).map_err(|cause| Error::Io(shown.clone(), cause.to_string()))?;
    std::fs::rename(&temporary, path).map_err(|cause| Error::Io(shown, cause.to_string()))
}

pub fn render(record: &Record) -> String {
    format!("source = \"{}\"\nversion = \"{}\"\n", escape(&record.source), record.version)
}

pub fn parse(text: &str) -> Result<Record, String> {
    let mut source = None;
    let mut version = None;
    for (index, raw) in text.lines().enumerate() {
        let line = raw.trim();
        if line.is_empty() {
            continue;
        }
        let number = index + 1;
        let (key, value) = line.split_once('=').ok_or_else(|| format!("line {number} has no `=`"))?;
        let value = unquote(value.trim()).ok_or_else(|| format!("line {number} holds no quoted value"))?;
        match key.trim() {
            "source" => source = Some(value),
            "version" => version = Some(Version::parse(&value).ok_or_else(|| format!("line {number} holds no version such as 1.2.3"))?),
            other => return Err(format!("line {number} holds the unknown key `{other}`")),
        }
    }
    Ok(Record {
        source: source.ok_or("it names no source")?,
        version: version.ok_or("it names no version")?,
    })
}

fn escape(value: &str) -> String {
    value.replace('\\', "\\\\").replace('"', "\\\"")
}

pub fn unquote(value: &str) -> Option<String> {
    let inner = value.strip_prefix('"')?.strip_suffix('"')?;
    let mut result = String::new();
    let mut characters = inner.chars();
    while let Some(character) = characters.next() {
        if character == '\\' {
            result.push(characters.next()?);
        } else if character == '"' {
            return None;
        } else {
            result.push(character);
        }
    }
    Some(result)
}

#[cfg(test)]
mod tests {
    use super::{parse, render, Record};
    use crate::version::Version;

    fn record(source: &str) -> Record {
        Record {
            source: source.to_string(),
            version: Version::parse("0.3.0").unwrap(),
        }
    }

    #[test]
    fn a_rendered_record_parses_back() {
        for source in ["https://github.com/example/rusu", "C:\\Users\\someone\\rusu", "a \"quoted\" path"] {
            assert_eq!(parse(&render(&record(source))), Ok(record(source)));
        }
    }

    #[test]
    fn a_record_needs_both_values() {
        assert!(parse("source = \"x\"\n").is_err());
        assert!(parse("version = \"0.3.0\"\n").is_err());
    }

    #[test]
    fn a_broken_line_is_named_by_its_number() {
        assert_eq!(parse("source = \"x\"\nversion = \"new\"\n"), Err("line 2 holds no version such as 1.2.3".to_string()));
        assert_eq!(parse("source = \"x\"\nextra = \"y\"\n"), Err("line 2 holds the unknown key `extra`".to_string()));
        assert_eq!(parse("source\n"), Err("line 1 has no `=`".to_string()));
    }
}
