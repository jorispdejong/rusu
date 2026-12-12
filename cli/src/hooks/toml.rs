use std::collections::BTreeSet;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Value {
    String(String),
    Strings(Vec<String>),
}

pub type Table = Vec<(String, Value)>;

#[derive(Debug, Default, PartialEq, Eq)]
pub struct Document {
    pub root: Table,
    pub tables: Vec<(String, Table)>,
    pub arrays: Vec<(String, Vec<Table>)>,
}

impl Document {
    pub fn array(&self, name: &str) -> &[Table] {
        self.arrays.iter().find(|(key, _)| key == name).map(|(_, tables)| tables.as_slice()).unwrap_or(&[])
    }
}

pub fn get<'a>(table: &'a Table, key: &str) -> Option<&'a Value> {
    table.iter().find(|(name, _)| name == key).map(|(_, value)| value)
}

enum Target {
    Root,
    Table(usize),
    Array(usize),
}

struct Reader<'a> {
    chars: Vec<char>,
    at: usize,
    text: &'a str,
}

pub fn parse(text: &str) -> Result<Document, String> {
    let mut reader = Reader {
        chars: text.chars().collect(),
        at: 0,
        text,
    };
    let mut document = Document::default();
    let mut headers: BTreeSet<String> = BTreeSet::new();
    let mut target = Target::Root;
    loop {
        reader.skip_blank_lines();
        let Some(next) = reader.peek() else {
            return Ok(document);
        };
        if next == '[' {
            target = reader.header(&mut document, &mut headers)?;
        } else {
            let (key, value) = reader.key_value()?;
            let table = match target {
                Target::Root => &mut document.root,
                Target::Table(index) => &mut document.tables[index].1,
                Target::Array(index) => document.arrays[index].1.last_mut().expect("an array of tables holds the table its header opened"),
            };
            if get(table, &key).is_some() {
                return Err(reader.error(&format!("the key {key} is defined twice")));
            }
            table.push((key, value));
        }
        reader.end_of_line()?;
    }
}

impl Reader<'_> {
    fn peek(&self) -> Option<char> {
        self.chars.get(self.at).copied()
    }

    fn line(&self) -> usize {
        self.chars[..self.at.min(self.chars.len())].iter().filter(|&&c| c == '\n').count() + 1
    }

    fn error(&self, reason: &str) -> String {
        let line = self.line();
        let shown = self.text.lines().nth(line - 1).unwrap_or("").trim();
        format!("line {line}: {reason}: {shown}")
    }

    fn skip_spaces(&mut self) {
        while matches!(self.peek(), Some(' ' | '\t')) {
            self.at += 1;
        }
    }

    fn skip_comment(&mut self) {
        if self.peek() == Some('#') {
            while !matches!(self.peek(), None | Some('\n')) {
                self.at += 1;
            }
        }
    }

    fn skip_blank_lines(&mut self) {
        loop {
            self.skip_spaces();
            self.skip_comment();
            match self.peek() {
                Some('\n') => self.at += 1,
                Some('\r') if self.chars.get(self.at + 1) == Some(&'\n') => self.at += 2,
                _ => return,
            }
        }
    }

    fn end_of_line(&mut self) -> Result<(), String> {
        self.skip_spaces();
        self.skip_comment();
        match self.peek() {
            None | Some('\n') => Ok(()),
            Some('\r') if self.chars.get(self.at + 1) == Some(&'\n') => Ok(()),
            _ => Err(self.error("more text after a value")),
        }
    }

    fn header(&mut self, document: &mut Document, headers: &mut BTreeSet<String>) -> Result<Target, String> {
        self.at += 1;
        let array = self.peek() == Some('[');
        if array {
            self.at += 1;
        }
        self.skip_spaces();
        let name = self.key()?;
        self.skip_spaces();
        let closing = if array { "]]" } else { "]" };
        for expected in closing.chars() {
            if self.peek() != Some(expected) {
                return Err(self.error("a table header this reader does not support"));
            }
            self.at += 1;
        }
        if get(&document.root, &name).is_some() {
            return Err(self.error(&format!("the table {name} is also a key")));
        }
        if array {
            if document.tables.iter().any(|(key, _)| *key == name) {
                return Err(self.error(&format!("the table {name} is also an array of tables")));
            }
            headers.insert(name.clone());
            if let Some(index) = document.arrays.iter().position(|(key, _)| *key == name) {
                document.arrays[index].1.push(Table::new());
                return Ok(Target::Array(index));
            }
            document.arrays.push((name, vec![Table::new()]));
            return Ok(Target::Array(document.arrays.len() - 1));
        }
        if !headers.insert(name.clone()) {
            return Err(self.error(&format!("the table {name} is defined twice")));
        }
        document.tables.push((name, Table::new()));
        Ok(Target::Table(document.tables.len() - 1))
    }

    fn key_value(&mut self) -> Result<(String, Value), String> {
        let key = self.key()?;
        self.skip_spaces();
        if self.peek() != Some('=') {
            return Err(self.error("a key without = and a value"));
        }
        self.at += 1;
        self.skip_spaces();
        let value = match self.peek() {
            Some('[') => Value::Strings(self.strings()?),
            Some('"' | '\'') => Value::String(self.string()?),
            _ => return Err(self.error("a value that is not a string or an array of strings")),
        };
        Ok((key, value))
    }

    fn key(&mut self) -> Result<String, String> {
        let key = match self.peek() {
            Some('"' | '\'') => self.string()?,
            _ => {
                let begin = self.at;
                while matches!(self.peek(), Some(c) if c.is_ascii_alphanumeric() || c == '_' || c == '-') {
                    self.at += 1;
                }
                if begin == self.at {
                    return Err(self.error("a line that is not a key, a value or a table header"));
                }
                self.chars[begin..self.at].iter().collect()
            }
        };
        self.skip_spaces();
        if self.peek() == Some('.') {
            return Err(self.error("a dotted key this reader does not support"));
        }
        Ok(key)
    }

    fn strings(&mut self) -> Result<Vec<String>, String> {
        self.at += 1;
        let mut items = Vec::new();
        loop {
            self.skip_blank_lines();
            match self.peek() {
                Some(']') => {
                    self.at += 1;
                    return Ok(items);
                }
                Some('"' | '\'') => items.push(self.string()?),
                _ => return Err(self.error("an array that holds something other than strings")),
            }
            self.skip_blank_lines();
            match self.peek() {
                Some(',') => self.at += 1,
                Some(']') => {}
                _ => return Err(self.error("an array without a comma between its items")),
            }
        }
    }

    fn string(&mut self) -> Result<String, String> {
        let quote = self.peek().expect("a string starts at a quote");
        if self.chars.get(self.at + 1) == Some(&quote) && self.chars.get(self.at + 2) == Some(&quote) {
            return Err(self.error("a multi-line string this reader does not support"));
        }
        self.at += 1;
        let mut value = String::new();
        loop {
            let c = match self.peek() {
                None | Some('\n') => return Err(self.error("a string without its closing quote")),
                Some(c) => c,
            };
            self.at += 1;
            match c {
                c if c == quote => return Ok(value),
                '\\' if quote == '"' => value.push(self.escape()?),
                c => value.push(c),
            }
        }
    }

    fn escape(&mut self) -> Result<char, String> {
        let Some(c) = self.peek() else {
            return Err(self.error("a string without its closing quote"));
        };
        self.at += 1;
        let simple = match c {
            'b' => '\u{8}',
            't' => '\t',
            'n' => '\n',
            'f' => '\u{c}',
            'r' => '\r',
            '"' => '"',
            '\\' => '\\',
            'u' => return self.unicode(4),
            'U' => return self.unicode(8),
            _ => return Err(self.error(&format!("an unknown escape \\{c}"))),
        };
        Ok(simple)
    }

    fn unicode(&mut self, digits: usize) -> Result<char, String> {
        let hex: String = self.chars.iter().skip(self.at).take(digits).collect();
        self.at += digits;
        if hex.len() != digits || !hex.chars().all(|c| c.is_ascii_hexdigit()) {
            return Err(self.error("an escape without its hex digits"));
        }
        u32::from_str_radix(&hex, 16)
            .ok()
            .and_then(char::from_u32)
            .ok_or_else(|| self.error("an escape that names no character"))
    }
}

#[cfg(test)]
mod tests {
    use super::{get, parse, Value};

    fn text(value: &str) -> Value {
        Value::String(value.to_string())
    }

    #[test]
    fn reads_an_array_of_tables_with_strings_and_arrays_of_strings() {
        let document = parse("# rules\n[[staged]]\nname = \"one\" # trailing\nfiles = '*.py'\nrun = [\n  \"a\", # first\n  'b',\n]\n\n[[staged]]\n\"name\" = \"two\"\nrun = []\n").unwrap();
        let tables = document.array("staged");
        assert_eq!(tables.len(), 2);
        assert_eq!(get(&tables[0], "name"), Some(&text("one")));
        assert_eq!(get(&tables[0], "files"), Some(&text("*.py")));
        assert_eq!(get(&tables[0], "run"), Some(&Value::Strings(vec!["a".to_string(), "b".to_string()])));
        assert_eq!(get(&tables[1], "name"), Some(&text("two")));
        assert_eq!(get(&tables[1], "run"), Some(&Value::Strings(vec![])));
        assert!(document.array("other").is_empty());
    }

    #[test]
    fn reads_the_escapes_of_a_double_quoted_string_and_none_in_a_single_quoted_one() {
        let document = parse("a = \"\\t\\\"\\\\\\u00e9\\U0001F600\"\nb = '\\.py$'\r\nc = \"é\"\n").unwrap();
        assert_eq!(get(&document.root, "a"), Some(&text("\t\"\\é😀")));
        assert_eq!(get(&document.root, "b"), Some(&text("\\.py$")));
        assert_eq!(get(&document.root, "c"), Some(&text("é")));
    }

    #[test]
    fn keeps_a_plain_table_apart_from_the_arrays() {
        let document = parse("top = 'x'\n[tool]\nname = 'y'\n[[staged]]\nname = 'z'\n").unwrap();
        assert_eq!(get(&document.root, "top"), Some(&text("x")));
        assert_eq!(document.tables.len(), 1);
        assert_eq!(document.array("staged").len(), 1);
    }

    #[test]
    fn refuses_what_lies_outside_its_part_of_toml_with_the_line() {
        for (source, reason) in [
            ("a = 3\n", "line 1: a value that is not a string"),
            ("a = [1]\n", "line 1: an array that holds something other than strings"),
            ("\na = 'x\n", "line 2: a string without its closing quote"),
            ("a = 'x' b\n", "line 1: more text after a value"),
            ("a.b = 'x'\n", "line 1: a dotted key"),
            ("a = 'x'\na = 'y'\n", "line 2: the key a is defined twice"),
            ("[t]\n[t]\n", "line 2: the table t is defined twice"),
            ("[t]\n[[t]]\n", "line 2: the table t is also an array of tables"),
            ("[[t]]\n[t]\n", "line 2: the table t is defined twice"),
            ("t = 'x'\n[[t]]\n", "line 2: the table t is also a key"),
            ("a = \"\"\"x\"\"\"\n", "line 1: a multi-line string"),
            ("a = \"\\q\"\n", "line 1: an unknown escape"),
            ("a = ['x' 'y']\n", "line 1: an array without a comma"),
            ("= 'x'\n", "line 1: a line that is not a key"),
            ("[[t]\n", "line 1: a table header"),
        ] {
            let error = parse(source).unwrap_err();
            assert!(error.starts_with(reason), "{source:?} gave {error:?}");
        }
    }
}
