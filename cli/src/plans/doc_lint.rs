use std::collections::{BTreeSet, HashSet};
use std::path::Path;

use crate::command;
use crate::error::Error;
use crate::files;
use crate::plans::cleanup;
use crate::plans::git;
use crate::plans::paths;
use crate::plans::tree::{self, PLAN_TREE_DIR};

pub const USAGE: &str = "usage: rusu cleanup lint <folder>\n\nThe mechanical floor of a cleanup slice: broken relative links in the folder's own docs, and code names the docs assert that match nothing in the code. Advisory and read-only; exits with one while findings remain.\n\n  <folder>           the plan folder to lint";

const EXTERNAL: [&str; 4] = ["http://", "https://", "mailto:", "#"];
const PATH_FORBIDDEN: &str = "<>*{}$|()'\" ";
const SYSTEM_FOLDERS: [&str; 2] = [PLAN_TREE_DIR, "_rusu/docs"];
const SHORT_NAME: usize = 4;
const LINE_BREAKS: [char; 10] = ['\n', '\r', '\u{0b}', '\u{0c}', '\u{1c}', '\u{1d}', '\u{1e}', '\u{85}', '\u{2028}', '\u{2029}'];

pub fn run(start: &Path, args: &[String]) -> Result<String, Error> {
    let parsed = command::parse(args, &[], &[], USAGE)?;
    let [folder_arg] = parsed.positionals.as_slice() else {
        return Err(Error::Usage(USAGE.to_string()));
    };
    let root = git::repo_root(start)?;
    let folder = paths::resolve_arg(folder_arg, start, &root)?;
    let folder_rel = cleanup::require_plan_folder(&folder, &root, folder_arg)?;

    let tracked: BTreeSet<String> = git::tracked_files(&root, std::slice::from_ref(&folder_rel))?.into_iter().collect();
    let slice = cleanup::build_slice(&folder, &root, &tracked, &cleanup::read_ledger(&root)?)?;
    let all_tracked = git::tracked_files(&root, &[".".to_string()])?;
    let pathspecs = search_pathspecs(&root)?;

    let mut links = Vec::new();
    let mut ghosts = Vec::new();
    for md in slice.own_mds.iter().filter(|md| root.join(md).exists()) {
        links.extend(broken_links(md, &root)?);
        ghosts.extend(ghost_names(md, &root, &all_tracked, &pathspecs)?);
    }

    if links.is_empty() && ghosts.is_empty() {
        return Ok(format!("{folder_rel}: nothing flagged"));
    }
    let mut lines = section("broken links (fix them - rusu cleanup mark refuses these)", &links);
    lines.extend(section("names with no match in the code (drift to true up)", &ghosts));
    Err(Error::Findings(lines.join("\n")))
}

pub fn broken_links(md_rel: &str, root: &Path) -> Result<Vec<String>, Error> {
    let md_path = root.join(md_rel);
    let base = md_path.parent().unwrap_or(root);
    let mut out = Vec::new();
    for (number, line) in prose_lines(&md_path)? {
        for target in link_targets(&without_spans(&line)) {
            if EXTERNAL.iter().any(|prefix| target.starts_with(prefix)) || target.contains('<') {
                continue;
            }
            let path = target.split('#').next().unwrap_or_default();
            if !path.is_empty() && !base.join(path).exists() {
                out.push(format!("{md_rel}:{number}  ({target})"));
            }
        }
    }
    Ok(out)
}

fn section(title: &str, lines: &[String]) -> Vec<String> {
    if lines.is_empty() {
        return Vec::new();
    }
    let mut out = vec![format!("{title}:")];
    out.extend(lines.iter().map(|line| format!("  {line}")));
    out.push(String::new());
    out
}

fn prose_lines(md_path: &Path) -> Result<Vec<(usize, String)>, Error> {
    let text = std::fs::read_to_string(md_path).map_err(|cause| files::io(md_path, cause))?;
    let mut in_fence = false;
    let mut out = Vec::new();
    for (index, line) in split_lines(&text).into_iter().enumerate() {
        let stripped = line.trim();
        if stripped.starts_with("```") || stripped.starts_with("~~~") {
            in_fence = !in_fence;
            continue;
        }
        if !in_fence {
            out.push((index + 1, line.to_string()));
        }
    }
    Ok(out)
}

fn split_lines(text: &str) -> Vec<&str> {
    let mut lines = Vec::new();
    let mut rest = text;
    while !rest.is_empty() {
        let Some(at) = rest.find(LINE_BREAKS) else {
            lines.push(rest);
            break;
        };
        lines.push(&rest[..at]);
        let width = if rest[at..].starts_with("\r\n") { 2 } else { rest[at..].chars().next().map_or(1, char::len_utf8) };
        rest = &rest[at + width..];
    }
    lines
}

fn spans(line: &str) -> Vec<(usize, usize)> {
    let mut found = Vec::new();
    let mut at = 0;
    while let Some(open) = line[at..].find('`').map(|offset| at + offset) {
        match line[open + 1..].find('`').map(|offset| open + 1 + offset) {
            Some(close) if close > open + 1 => {
                found.push((open, close + 1));
                at = close + 1;
            }
            Some(_) => at = open + 1,
            None => break,
        }
    }
    found
}

fn span_texts(line: &str) -> Vec<&str> {
    spans(line).into_iter().map(|(open, close)| &line[open + 1..close - 1]).collect()
}

fn without_spans(line: &str) -> String {
    let mut out = String::new();
    let mut at = 0;
    for (open, close) in spans(line) {
        out.push_str(&line[at..open]);
        at = close;
    }
    out.push_str(&line[at..]);
    out
}

fn link_targets(line: &str) -> Vec<String> {
    let chars: Vec<char> = line.chars().collect();
    let mut targets = Vec::new();
    let mut at = 0;
    while at < chars.len() {
        if chars[at] == '[' {
            if let Some((target, end)) = link_at(&chars, at) {
                targets.push(target);
                at = end;
                continue;
            }
        }
        at += 1;
    }
    targets
}

fn link_at(chars: &[char], open: usize) -> Option<(String, usize)> {
    let close = open + 1 + chars[open + 1..].iter().position(|c| *c == ']')?;
    if chars.get(close + 1) != Some(&'(') {
        return None;
    }
    let first = close + 2;
    let length = chars[first..].iter().take_while(|c| **c != ')' && !c.is_whitespace()).count();
    if length == 0 || chars.get(first + length) != Some(&')') {
        return None;
    }
    Some((chars[first..first + length].iter().collect(), first + length + 1))
}

fn identifiers(span: &str) -> Vec<&str> {
    let bytes = span.as_bytes();
    let starts = |at: usize| bytes.get(at).is_some_and(|b| b.is_ascii_alphabetic() || *b == b'_');
    let continues = |at: usize| bytes.get(at).is_some_and(|b| b.is_ascii_alphanumeric() || *b == b'_');
    let mut found = Vec::new();
    let mut at = 0;
    while at < bytes.len() {
        if !starts(at) {
            at += 1;
            continue;
        }
        let begin = at;
        at += 1;
        while continues(at) {
            at += 1;
        }
        while bytes.get(at) == Some(&b'.') && starts(at + 1) {
            at += 2;
            while continues(at) {
                at += 1;
            }
        }
        found.push(&span[begin..at]);
    }
    found
}

fn search_pathspecs(root: &Path) -> Result<Vec<String>, Error> {
    let boundary = tree::read_boundary(root)?;
    if boundary.include.is_empty() {
        return Ok(SYSTEM_FOLDERS.iter().map(|folder| format!(":(exclude){folder}")).collect());
    }
    let mut pathspecs = boundary.include.clone();
    pathspecs.extend(boundary.exclude.iter().map(|path| format!(":(exclude){path}")));
    Ok(pathspecs)
}

fn ghost_names(md_rel: &str, root: &Path, all_tracked: &[String], pathspecs: &[String]) -> Result<Vec<String>, Error> {
    let mut out = Vec::new();
    let mut seen = HashSet::new();
    for (number, line) in prose_lines(&root.join(md_rel))? {
        for span in span_texts(&line) {
            for name in candidate_names(span, all_tracked) {
                if !seen.insert(name.to_string()) {
                    continue;
                }
                if !name_exists(name, root, all_tracked, pathspecs)? {
                    out.push(format!("{md_rel}:{number}  `{name}`"));
                }
            }
        }
    }
    Ok(out)
}

fn candidate_names<'a>(span: &'a str, all_tracked: &[String]) -> Vec<&'a str> {
    if span.contains('/') {
        if span.chars().any(|c| PATH_FORBIDDEN.contains(c)) || !span.chars().any(char::is_alphanumeric) {
            return Vec::new();
        }
        return vec![span];
    }
    let mut names = Vec::new();
    for run in span.split(|c: char| !c.is_alphanumeric() && !"_-.".contains(c)) {
        let file = run.trim_start_matches('-').trim_end_matches(['-', '.']);
        if stem(file).contains(char::is_alphanumeric) && names_a_file(file, all_tracked) {
            names.push(file);
        } else {
            names.extend(identifiers(run).into_iter().filter(|token| code_like(token)));
        }
    }
    names
}

fn code_like(token: &str) -> bool {
    let joined = token.contains('_') || token.contains('.');
    if token.len() < SHORT_NAME && !joined {
        return false;
    }
    let has_upper = token.chars().any(|c| c.is_ascii_uppercase());
    let has_lower = token.chars().any(|c| c.is_ascii_lowercase());
    let all_upper = has_upper && !has_lower;
    let inner_upper = token.chars().skip(1).any(|c| c.is_ascii_uppercase());
    joined || all_upper || (inner_upper && has_lower)
}

fn name_exists(name: &str, root: &Path, all_tracked: &[String], pathspecs: &[String]) -> Result<bool, Error> {
    let stripped = name.trim_end_matches('/');
    if name.contains('/') {
        let inner = format!("/{stripped}/");
        let under = format!("{stripped}/");
        let ending = format!("/{stripped}");
        return Ok(all_tracked
            .iter()
            .any(|file| file == stripped || file.starts_with(&under) || file.ends_with(&ending) || file.contains(&inner)));
    }
    if names_a_file(name, all_tracked) {
        let ending = format!("/{name}");
        return Ok(all_tracked.iter().any(|file| file == name || file.ends_with(&ending)));
    }
    if all_tracked.iter().any(|file| stem(file) == name) {
        return Ok(true);
    }
    if grep_hits(name, root, pathspecs)? {
        return Ok(true);
    }
    let parts: Vec<&str> = name.split('.').collect();
    if parts.len() < 2 {
        return Ok(false);
    }
    for part in parts {
        if !grep_hits(part, root, pathspecs)? {
            return Ok(false);
        }
    }
    Ok(true)
}

fn stem(file: &str) -> &str {
    let name = file.rsplit('/').next().unwrap_or_default();
    name.rsplit_once('.').map_or(name, |(stem, _)| stem)
}

fn names_a_file(name: &str, all_tracked: &[String]) -> bool {
    let Some((_, extension)) = name.rsplit_once('.') else {
        return false;
    };
    let suffix = format!(".{extension}");
    all_tracked.iter().any(|file| file.ends_with(&suffix))
}

fn grep_hits(needle: &str, root: &Path, pathspecs: &[String]) -> Result<bool, Error> {
    let mut args = vec!["grep", "-I", "-q", "-F", needle, "--"];
    args.extend(pathspecs.iter().map(String::as_str));
    Ok(git::run(&args, root)?.is_some())
}

#[cfg(test)]
mod tests {
    use super::{candidate_names, identifiers, link_targets, span_texts, split_lines, without_spans};

    #[test]
    fn finds_the_target_of_each_link() {
        assert_eq!(link_targets("[a](one.md) and [b](two.md#x) [c] (no) [d](has space) [e]()"), vec!["one.md", "two.md#x"]);
        assert_eq!(link_targets("[[nested](inner.md)"), vec!["inner.md"]);
    }

    #[test]
    fn reads_the_code_spans_of_a_line() {
        assert_eq!(span_texts("a `one` b ``x `two`"), vec!["one", "x "]);
        assert_eq!(without_spans("keep `drop` keep"), "keep  keep");
    }

    #[test]
    fn reads_dotted_identifiers() {
        assert_eq!(identifiers("Loader.load_rows(x) 9abc a.9"), vec!["Loader.load_rows", "x", "abc", "a"]);
    }

    #[test]
    fn keeps_only_names_that_read_as_code() {
        assert_eq!(candidate_names("load_rows plain Loader.go HTTP getRows abc", &[]), vec!["load_rows", "Loader.go", "HTTP", "getRows"]);
        assert_eq!(candidate_names("services/x.py", &[]), vec!["services/x.py"]);
        assert!(candidate_names("a/<b>", &[]).is_empty());
        assert!(candidate_names("/", &[]).is_empty());
    }

    #[test]
    fn keeps_the_name_of_a_file_whole() {
        let tracked = ["docs/notes.md".to_string()];
        assert_eq!(
            candidate_names("cat set-up-project.md 1_shape.md .hidden.md.", &tracked),
            vec!["set-up-project.md", "1_shape.md", ".hidden.md"]
        );
        assert_eq!(candidate_names("<name>-notes.md", &tracked), vec!["notes.md"]);
        assert!(candidate_names("*.md", &tracked).is_empty());
        assert_eq!(candidate_names("first_row-last_row", &tracked), vec!["first_row", "last_row"]);
        assert_eq!(candidate_names("set-up_project.rs", &tracked), vec!["up_project.rs"]);
    }

    #[test]
    fn splits_lines_where_python_does() {
        assert_eq!(split_lines("a\r\nb\rc\u{2028}d\n"), vec!["a", "b", "c", "d"]);
        assert_eq!(split_lines(""), Vec::<&str>::new());
    }
}
