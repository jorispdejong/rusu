use std::path::Path;

use crate::error::Error;
use crate::files;

#[derive(Debug, Clone, PartialEq)]
pub enum Value {
    Null,
    Bool(bool),
    Number(String),
    Text(String),
    List(Vec<Value>),
    Object(Vec<(String, Value)>),
}

impl Value {
    pub fn as_object(&self) -> Option<&Vec<(String, Value)>> {
        match self {
            Value::Object(entries) => Some(entries),
            _ => None,
        }
    }

    pub fn as_list(&self) -> Option<&Vec<Value>> {
        match self {
            Value::List(items) => Some(items),
            _ => None,
        }
    }

    pub fn as_text(&self) -> Option<&str> {
        match self {
            Value::Text(text) => Some(text),
            _ => None,
        }
    }

    pub fn get(&self, key: &str) -> Option<&Value> {
        self.as_object()?.iter().find(|(name, _)| name == key).map(|(_, value)| value)
    }
}

pub type Entries = Vec<(String, Value)>;

pub fn read_file(path: &Path, what: &str) -> Result<Entries, Error> {
    if !path.exists() {
        return Ok(Vec::new());
    }
    let text = std::fs::read_to_string(path).map_err(|cause| files::io(path, cause))?;
    let value = parse(&text).map_err(|cause| Error::Refused(format!("{} is not valid JSON ({cause})", path.display())))?;
    match value {
        Value::Object(entries) => Ok(entries),
        _ => Err(Error::Refused(format!("{} is not a JSON object ({what})", path.display()))),
    }
}

pub fn write_file(path: &Path, entries: Entries) -> Result<(), Error> {
    files::write_atomically(path, &format!("{}\n", render(&Value::Object(entries))))
}

pub fn text(value: &str) -> Value {
    Value::Text(value.to_string())
}

pub fn parse(text: &str) -> Result<Value, String> {
    read(text, false)
}

pub fn parse_keeping_duplicates(text: &str) -> Result<Value, String> {
    read(text, true)
}

fn read(text: &str, keep_duplicates: bool) -> Result<Value, String> {
    let mut reader = Reader {
        chars: text.chars().collect(),
        at: 0,
        keep_duplicates,
    };
    reader.skip_space();
    let value = reader.value()?;
    reader.skip_space();
    if reader.at < reader.chars.len() {
        return Err(reader.fail("more text after the value"));
    }
    Ok(value)
}

pub fn render(value: &Value) -> String {
    let mut out = String::new();
    write(value, 0, &mut out);
    out
}

struct Reader {
    chars: Vec<char>,
    at: usize,
    keep_duplicates: bool,
}

impl Reader {
    fn fail(&self, what: &str) -> String {
        let before = &self.chars[..self.at.min(self.chars.len())];
        let line = before.iter().filter(|c| **c == '\n').count() + 1;
        let column = before.iter().rev().take_while(|c| **c != '\n').count() + 1;
        format!("{what} at line {line} column {column}")
    }

    fn peek(&self) -> Option<char> {
        self.chars.get(self.at).copied()
    }

    fn skip_space(&mut self) {
        while matches!(self.peek(), Some(' ' | '\t' | '\n' | '\r')) {
            self.at += 1;
        }
    }

    fn word(&mut self, word: &str, value: Value) -> Result<Value, String> {
        let end = self.at + word.chars().count();
        if end <= self.chars.len() && self.chars[self.at..end].iter().copied().eq(word.chars()) {
            self.at = end;
            return Ok(value);
        }
        Err(self.fail("expected a value"))
    }

    fn value(&mut self) -> Result<Value, String> {
        match self.peek() {
            Some('{') => self.object(),
            Some('[') => self.list(),
            Some('"') => Ok(Value::Text(self.string()?)),
            Some('t') => self.word("true", Value::Bool(true)),
            Some('f') => self.word("false", Value::Bool(false)),
            Some('n') => self.word("null", Value::Null),
            Some(c) if c == '-' || c.is_ascii_digit() => self.number(),
            _ => Err(self.fail("expected a value")),
        }
    }

    fn object(&mut self) -> Result<Value, String> {
        self.at += 1;
        let mut entries: Vec<(String, Value)> = Vec::new();
        self.skip_space();
        if self.peek() == Some('}') {
            self.at += 1;
            return Ok(Value::Object(entries));
        }
        loop {
            self.skip_space();
            if self.peek() != Some('"') {
                return Err(self.fail("expected a key in double quotes"));
            }
            let key = self.string()?;
            self.skip_space();
            if self.peek() != Some(':') {
                return Err(self.fail("expected `:`"));
            }
            self.at += 1;
            self.skip_space();
            let value = self.value()?;
            match entries.iter_mut().find(|(name, _)| *name == key) {
                Some(entry) if !self.keep_duplicates => entry.1 = value,
                _ => entries.push((key, value)),
            }
            self.skip_space();
            match self.peek() {
                Some(',') => self.at += 1,
                Some('}') => {
                    self.at += 1;
                    return Ok(Value::Object(entries));
                }
                _ => return Err(self.fail("expected `,` or `}`")),
            }
        }
    }

    fn list(&mut self) -> Result<Value, String> {
        self.at += 1;
        let mut items = Vec::new();
        self.skip_space();
        if self.peek() == Some(']') {
            self.at += 1;
            return Ok(Value::List(items));
        }
        loop {
            self.skip_space();
            items.push(self.value()?);
            self.skip_space();
            match self.peek() {
                Some(',') => self.at += 1,
                Some(']') => {
                    self.at += 1;
                    return Ok(Value::List(items));
                }
                _ => return Err(self.fail("expected `,` or `]`")),
            }
        }
    }

    fn string(&mut self) -> Result<String, String> {
        self.at += 1;
        let mut text = String::new();
        loop {
            let Some(c) = self.peek() else {
                return Err(self.fail("a string without its closing quote"));
            };
            self.at += 1;
            match c {
                '"' => return Ok(text),
                '\\' => text.push(self.escape()?),
                c if (c as u32) < 0x20 => return Err(self.fail("a control character inside a string")),
                c => text.push(c),
            }
        }
    }

    fn escape(&mut self) -> Result<char, String> {
        let Some(c) = self.peek() else {
            return Err(self.fail("a string without its closing quote"));
        };
        self.at += 1;
        match c {
            '"' => Ok('"'),
            '\\' => Ok('\\'),
            '/' => Ok('/'),
            'b' => Ok('\u{8}'),
            'f' => Ok('\u{c}'),
            'n' => Ok('\n'),
            'r' => Ok('\r'),
            't' => Ok('\t'),
            'u' => self.unicode(),
            _ => Err(self.fail("an unknown escape")),
        }
    }

    fn unicode(&mut self) -> Result<char, String> {
        let first = self.hex4()?;
        if (0xD800..0xDC00).contains(&first) {
            if self.peek() == Some('\\') && self.chars.get(self.at + 1) == Some(&'u') {
                self.at += 2;
                let second = self.hex4()?;
                if (0xDC00..0xE000).contains(&second) {
                    let code = 0x10000 + ((first - 0xD800) << 10) + (second - 0xDC00);
                    return char::from_u32(code).ok_or_else(|| self.fail("an invalid unicode escape"));
                }
            }
            return Err(self.fail("half of a surrogate pair"));
        }
        char::from_u32(first).ok_or_else(|| self.fail("an invalid unicode escape"))
    }

    fn hex4(&mut self) -> Result<u32, String> {
        let end = self.at + 4;
        if end > self.chars.len() {
            return Err(self.fail("a short unicode escape"));
        }
        let digits: String = self.chars[self.at..end].iter().collect();
        let code = u32::from_str_radix(&digits, 16).map_err(|_| self.fail("an invalid unicode escape"))?;
        self.at = end;
        Ok(code)
    }

    fn number(&mut self) -> Result<Value, String> {
        let start = self.at;
        if self.peek() == Some('-') {
            self.at += 1;
        }
        let digits = self.digits();
        if digits == 0 {
            return Err(self.fail("expected a digit"));
        }
        if self.peek() == Some('.') {
            self.at += 1;
            if self.digits() == 0 {
                return Err(self.fail("expected a digit"));
            }
        }
        if matches!(self.peek(), Some('e' | 'E')) {
            self.at += 1;
            if matches!(self.peek(), Some('+' | '-')) {
                self.at += 1;
            }
            if self.digits() == 0 {
                return Err(self.fail("expected a digit"));
            }
        }
        Ok(Value::Number(self.chars[start..self.at].iter().collect()))
    }

    fn digits(&mut self) -> usize {
        let start = self.at;
        while matches!(self.peek(), Some(c) if c.is_ascii_digit()) {
            self.at += 1;
        }
        self.at - start
    }
}

fn write(value: &Value, depth: usize, out: &mut String) {
    match value {
        Value::Null => out.push_str("null"),
        Value::Bool(true) => out.push_str("true"),
        Value::Bool(false) => out.push_str("false"),
        Value::Number(number) => out.push_str(number),
        Value::Text(text) => write_string(text, out),
        Value::List(items) if items.is_empty() => out.push_str("[]"),
        Value::List(items) => {
            out.push('[');
            for (index, item) in items.iter().enumerate() {
                out.push_str(if index == 0 { "\n" } else { ",\n" });
                indent(depth + 1, out);
                write(item, depth + 1, out);
            }
            out.push('\n');
            indent(depth, out);
            out.push(']');
        }
        Value::Object(entries) if entries.is_empty() => out.push_str("{}"),
        Value::Object(entries) => {
            out.push('{');
            for (index, (key, item)) in entries.iter().enumerate() {
                out.push_str(if index == 0 { "\n" } else { ",\n" });
                indent(depth + 1, out);
                write_string(key, out);
                out.push_str(": ");
                write(item, depth + 1, out);
            }
            out.push('\n');
            indent(depth, out);
            out.push('}');
        }
    }
}

fn indent(depth: usize, out: &mut String) {
    for _ in 0..depth {
        out.push_str("  ");
    }
}

fn write_string(text: &str, out: &mut String) {
    out.push('"');
    for c in text.chars() {
        match c {
            '"' => out.push_str("\\\""),
            '\\' => out.push_str("\\\\"),
            '\n' => out.push_str("\\n"),
            '\r' => out.push_str("\\r"),
            '\t' => out.push_str("\\t"),
            '\u{8}' => out.push_str("\\b"),
            '\u{c}' => out.push_str("\\f"),
            c if (c as u32) < 0x20 => out.push_str(&format!("\\u{:04x}", c as u32)),
            c => out.push(c),
        }
    }
    out.push('"');
}

#[cfg(test)]
mod tests {
    use super::{parse, parse_keeping_duplicates, render, text, Value};

    #[test]
    fn reads_every_kind_of_value() {
        let value = parse(" {\"a\": [1, -2.5e3, true, false, null], \"b\": {\"c\": \"d\"}} ").unwrap();
        let numbers = vec![Value::Number("1".to_string()), Value::Number("-2.5e3".to_string()), Value::Bool(true), Value::Bool(false), Value::Null];
        assert_eq!(value.get("a"), Some(&Value::List(numbers)));
        assert_eq!(value.get("b").and_then(|b| b.get("c")).and_then(Value::as_text), Some("d"));
    }

    #[test]
    fn reads_the_escapes_of_a_string() {
        assert_eq!(parse(r#""a\"b\\c\/d\n\t\u00e9\ud83d\ude00""#), Ok(text("a\"b\\c/d\n\t\u{e9}\u{1F600}")));
    }

    #[test]
    fn keeps_the_last_value_of_a_key_given_twice() {
        assert_eq!(parse(r#"{"a": 1, "b": 2, "a": 3}"#).unwrap(), parse(r#"{"a": 3, "b": 2}"#).unwrap());
    }

    #[test]
    fn keeps_every_value_of_a_key_given_twice_when_asked() {
        let number = |digits: &str| Value::Number(digits.to_string());
        let inner = Value::Object(vec![("c".to_string(), number("4")), ("c".to_string(), number("5"))]);
        let expected = Value::Object(vec![("a".to_string(), number("1")), ("a".to_string(), number("3")), ("b".to_string(), inner)]);
        assert_eq!(parse_keeping_duplicates(r#"{"a": 1, "a": 3, "b": {"c": 4, "c": 5}}"#), Ok(expected));
    }

    #[test]
    fn refuses_text_that_is_not_json() {
        for broken in ["", "{", "{\"a\" 1}", "[1,]", "{\"a\": 1} x", "\"open", "01x", "tru", "{a: 1}", "\"\\ud83d\""] {
            assert!(parse(broken).is_err(), "{broken}");
        }
        assert_eq!(parse("{\n  \"a\": ?\n}"), Err("expected a value at line 2 column 8".to_string()));
    }

    #[test]
    fn writes_two_spaces_of_indent_and_keeps_the_order_of_the_keys() {
        let value = Value::Object(vec![
            ("b".to_string(), Value::Object(vec![("x".to_string(), text("1"))])),
            ("a".to_string(), Value::List(vec![text("y"), text("z")])),
            ("empty".to_string(), Value::Object(Vec::new())),
            ("none".to_string(), Value::List(Vec::new())),
        ]);
        assert_eq!(
            render(&value),
            "{\n  \"b\": {\n    \"x\": \"1\"\n  },\n  \"a\": [\n    \"y\",\n    \"z\"\n  ],\n  \"empty\": {},\n  \"none\": []\n}"
        );
    }

    #[test]
    fn writes_a_string_it_reads_back_the_same() {
        let value = text("quote \" slash \\ line \n tab \t bell \u{7} caf\u{e9} \u{1F600}");
        let written = render(&value);
        assert!(written.contains("caf\u{e9} \u{1F600}"));
        assert!(written.contains("\\u0007"));
        assert_eq!(parse(&written), Ok(value));
    }
}
