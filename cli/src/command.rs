use std::path::Path;

use crate::error::Error;

pub type Run = fn(&Path, &[String]) -> Result<String, Error>;

pub struct Command {
    pub name: &'static str,
    pub usage: &'static str,
    pub run: Run,
}

pub fn group(start: &Path, args: &[String], usage: &str, commands: &[Command]) -> Result<String, Error> {
    let Some(name) = args.first() else {
        return Err(Error::Usage(usage.to_string()));
    };
    if name == "--help" {
        return Ok(usage.to_string());
    }
    let Some(command) = commands.iter().find(|command| command.name == name) else {
        return Err(Error::Usage(usage.to_string()));
    };
    let rest = &args[1..];
    if rest.iter().take_while(|arg| arg.as_str() != "--").any(|arg| arg == "--help") {
        return Ok(command.usage.to_string());
    }
    (command.run)(start, rest)
}

#[derive(Debug, Default, PartialEq, Eq)]
pub struct Parsed {
    pub positionals: Vec<String>,
    values: Vec<(String, String)>,
    switches: Vec<String>,
}

impl Parsed {
    pub fn values(&self, flag: &str) -> Vec<String> {
        self.values.iter().filter(|(name, _)| name == flag).map(|(_, value)| value.clone()).collect()
    }

    pub fn value(&self, flag: &str) -> Option<&str> {
        self.values.iter().rev().find(|(name, _)| name == flag).map(|(_, value)| value.as_str())
    }

    pub fn has(&self, switch: &str) -> bool {
        self.switches.iter().any(|name| name == switch)
    }
}

pub fn parse(args: &[String], value_flags: &[&str], switches: &[&str], usage: &str) -> Result<Parsed, Error> {
    let refuse = || Error::Usage(usage.to_string());
    let mut parsed = Parsed::default();
    let mut index = 0;
    let mut options_ended = false;
    while index < args.len() {
        let arg = &args[index];
        index += 1;
        if options_ended || !arg.starts_with("--") {
            parsed.positionals.push(arg.clone());
            continue;
        }
        if arg == "--" {
            options_ended = true;
            continue;
        }
        if let Some((name, value)) = arg.split_once('=') {
            if !value_flags.contains(&name) {
                return Err(refuse());
            }
            parsed.values.push((name.to_string(), value.to_string()));
            continue;
        }
        if switches.contains(&arg.as_str()) {
            parsed.switches.push(arg.clone());
            continue;
        }
        if !value_flags.contains(&arg.as_str()) {
            return Err(refuse());
        }
        let value = args.get(index).ok_or_else(refuse)?;
        index += 1;
        parsed.values.push((arg.clone(), value.clone()));
    }
    Ok(parsed)
}

#[cfg(test)]
mod tests {
    use super::{parse, Parsed};
    use crate::error::Error;

    fn words(args: &[&str]) -> Vec<String> {
        args.iter().map(|arg| arg.to_string()).collect()
    }

    fn read(args: &[&str]) -> Result<Parsed, Error> {
        parse(&words(args), &["--under", "--limit"], &["--verbose"], "usage")
    }

    #[test]
    fn reads_positionals_values_and_switches_in_any_order() {
        let parsed = read(&["one", "--under", "a", "--verbose", "two", "--under=b"]).unwrap();
        assert_eq!(parsed.positionals, words(&["one", "two"]));
        assert_eq!(parsed.values("--under"), words(&["a", "b"]));
        assert_eq!(parsed.value("--under"), Some("b"));
        assert_eq!(parsed.value("--limit"), None);
        assert!(parsed.has("--verbose"));
    }

    #[test]
    fn takes_every_word_after_two_dashes_as_a_positional() {
        let parsed = read(&["--", "--verbose", "-x"]).unwrap();
        assert_eq!(parsed.positionals, words(&["--verbose", "-x"]));
        assert!(!parsed.has("--verbose"));
    }

    #[test]
    fn refuses_an_unknown_flag_and_a_flag_without_its_value() {
        assert_eq!(read(&["--other"]), Err(Error::Usage("usage".to_string())));
        assert_eq!(read(&["--other=1"]), Err(Error::Usage("usage".to_string())));
        assert_eq!(read(&["--limit"]), Err(Error::Usage("usage".to_string())));
    }
}
