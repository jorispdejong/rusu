use std::path::Path;
use std::process::Command;

use crate::error::Error;
use crate::record;
use crate::source;
use crate::version::Version;

pub const USAGE: &str =
    "usage: rusu library <command>\n\ncommands:\n  list               print each template of the library with the moment a project takes it\n  show <name>        print one template";

pub const INDEX: &str = "library/index.toml";

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Entry {
    pub folder: String,
    pub name: String,
    pub when: String,
    pub needs: Vec<String>,
}

impl Entry {
    pub fn path(&self) -> String {
        format!("library/{}/{}.md", self.folder, self.name)
    }
}

enum Request<'a> {
    List,
    Show(&'a str),
}

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let request = match args.iter().map(String::as_str).collect::<Vec<_>>().as_slice() {
        ["--help"] => return Ok(USAGE.to_string()),
        ["list"] => Request::List,
        ["show", name] => Request::Show(name),
        _ => return Err(Error::Usage(USAGE.to_string())),
    };
    let record = record::read(&record::find(start)?)?;
    let entries = index(&record.source, record.version)?;
    match request {
        Request::List => Ok(render(&entries)),
        Request::Show(name) => {
            let entry = entries
                .iter()
                .find(|entry| entry.name == name)
                .ok_or_else(|| Error::Library(format!("the library holds no template `{name}`: `rusu library list` prints the names")))?;
            Ok(fetch(&record.source, record.version, &entry.path())?.trim_end().to_string())
        }
    }
}

pub fn index(source: &str, version: Version) -> Result<Vec<Entry>, Error> {
    let text = fetch(source, version, INDEX)?;
    parse(&text).map_err(|cause| Error::Library(format!("{INDEX} of {source} at version {version} is not a valid index: {cause}")))
}

pub fn fetch(source: &str, version: Version, path: &str) -> Result<String, Error> {
    let missing = || Error::Library(format!("the source {source} holds no {path} at version {version}"));
    if Path::new(source).is_dir() {
        return source::git(Path::new(source), &["show", &format!("{}:{path}", version.tag())]).map_err(|_| missing());
    }
    let address = raw_address(source, version, path).ok_or_else(|| Error::Library(format!("the source {source} is neither a folder nor a GitHub repository, so it serves no single file")))?;
    let output = Command::new("curl")
        .args(["--fail", "--silent", "--show-error", "--location", &address])
        .output()
        .map_err(|cause| Error::Library(format!("`curl` could not start: {cause}")))?;
    if output.status.success() {
        Ok(String::from_utf8_lossy(&output.stdout).to_string())
    } else {
        Err(missing())
    }
}

pub fn raw_address(source: &str, version: Version, path: &str) -> Option<String> {
    let repository = source.strip_prefix("https://github.com/")?.trim_end_matches('/');
    let repository = repository.strip_suffix(".git").unwrap_or(repository);
    let mut parts = repository.split('/');
    let (owner, name) = (parts.next()?, parts.next()?);
    if owner.is_empty() || name.is_empty() || parts.next().is_some() {
        return None;
    }
    Some(format!("https://raw.githubusercontent.com/{owner}/{name}/{}/{path}", version.tag()))
}

pub fn render(entries: &[Entry]) -> String {
    entries
        .iter()
        .map(|entry| {
            let mut text = format!("{}\n  when: {}", entry.name, entry.when);
            if !entry.needs.is_empty() {
                text.push_str(&format!("\n  needs: {}", entry.needs.join(", ")));
            }
            text
        })
        .collect::<Vec<_>>()
        .join("\n\n")
}

pub fn parse(text: &str) -> Result<Vec<Entry>, String> {
    let mut entries: Vec<Entry> = Vec::new();
    for (index, raw) in text.lines().enumerate() {
        let line = raw.trim();
        if line.is_empty() {
            continue;
        }
        let number = index + 1;
        if let Some(table) = line.strip_prefix('[').and_then(|rest| rest.strip_suffix(']')) {
            let (folder, name) = table
                .split_once('.')
                .filter(|(folder, name)| !folder.is_empty() && !name.is_empty())
                .ok_or_else(|| format!("line {number} names no table such as [conventions.python]"))?;
            entries.push(Entry {
                folder: folder.to_string(),
                name: name.to_string(),
                when: String::new(),
                needs: Vec::new(),
            });
            continue;
        }
        let (key, value) = line.split_once('=').ok_or_else(|| format!("line {number} has no `=`"))?;
        let entry = entries.last_mut().ok_or_else(|| format!("line {number} comes before any table"))?;
        match key.trim() {
            "when" => entry.when = record::unquote(value.trim()).ok_or_else(|| format!("line {number} holds no quoted value"))?,
            "needs" => entry.needs = names(value.trim()).ok_or_else(|| format!("line {number} holds no list of quoted names"))?,
            other => return Err(format!("line {number} holds the unknown key `{other}`")),
        }
    }
    match entries.iter().find(|entry| entry.when.is_empty()) {
        Some(entry) => Err(format!("the table [{}.{}] has no `when`", entry.folder, entry.name)),
        None => Ok(entries),
    }
}

fn names(value: &str) -> Option<Vec<String>> {
    let inner = value.strip_prefix('[')?.strip_suffix(']')?.trim();
    if inner.is_empty() {
        return Some(Vec::new());
    }
    inner.split(',').map(|name| record::unquote(name.trim())).collect()
}

#[cfg(test)]
mod tests {
    use super::{parse, raw_address, render, Entry};
    use crate::version::Version;

    fn entry(name: &str, when: &str, needs: &[&str]) -> Entry {
        Entry {
            folder: "conventions".to_string(),
            name: name.to_string(),
            when: when.to_string(),
            needs: needs.iter().map(|name| name.to_string()).collect(),
        }
    }

    #[test]
    fn reads_a_table_with_its_moment_and_what_it_needs() {
        let text = "[conventions.python]\nwhen = \"The project holds Python.\"\n\n[conventions.fastapi]\nwhen = \"FastAPI.\"\nneeds = [\"python\", \"tests\"]\n";
        assert_eq!(
            parse(text),
            Ok(vec![entry("python", "The project holds Python.", &[]), entry("fastapi", "FastAPI.", &["python", "tests"])])
        );
    }

    #[test]
    fn names_a_broken_line_by_its_number() {
        assert_eq!(parse("when = \"x\"\n"), Err("line 1 comes before any table".to_string()));
        assert_eq!(parse("[conventions]\n"), Err("line 1 names no table such as [conventions.python]".to_string()));
        assert_eq!(parse("[conventions.a]\nwhen = x\n"), Err("line 2 holds no quoted value".to_string()));
        assert_eq!(parse("[conventions.a]\nwhen = \"x\"\nneeds = \"b\"\n"), Err("line 3 holds no list of quoted names".to_string()));
        assert_eq!(parse("[conventions.a]\nwhen = \"x\"\nextra = \"y\"\n"), Err("line 3 holds the unknown key `extra`".to_string()));
    }

    #[test]
    fn refuses_a_table_without_its_moment() {
        assert_eq!(parse("[conventions.a]\nneeds = [\"b\"]\n"), Err("the table [conventions.a] has no `when`".to_string()));
    }

    #[test]
    fn prints_what_a_template_needs_only_when_it_needs_something() {
        assert_eq!(
            render(&[entry("python", "Python.", &[]), entry("fastapi", "FastAPI.", &["python"])]),
            "python\n  when: Python.\n\nfastapi\n  when: FastAPI.\n  needs: python"
        );
    }

    #[test]
    fn reaches_one_file_of_a_github_repository() {
        let version = Version::parse("0.4.0").unwrap();
        let expected = Some("https://raw.githubusercontent.com/example/rusu/v0.4.0/library/index.toml".to_string());
        assert_eq!(raw_address("https://github.com/example/rusu", version, "library/index.toml"), expected);
        assert_eq!(raw_address("https://github.com/example/rusu.git", version, "library/index.toml"), expected);
        assert_eq!(raw_address("https://example.com/example/rusu", version, "library/index.toml"), None);
        assert_eq!(raw_address("https://github.com/example", version, "library/index.toml"), None);
    }
}
