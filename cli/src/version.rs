use std::fmt;

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub struct Version {
    pub major: u64,
    pub minor: u64,
    pub patch: u64,
}

impl Version {
    pub fn parse(text: &str) -> Option<Version> {
        let mut parts = text.split('.');
        let major = parse_part(parts.next()?)?;
        let minor = parse_part(parts.next()?)?;
        let patch = parse_part(parts.next()?)?;
        if parts.next().is_some() {
            return None;
        }
        Some(Version { major, minor, patch })
    }

    pub fn from_tag(tag: &str) -> Option<Version> {
        Version::parse(tag.strip_prefix('v')?)
    }

    pub fn tag(&self) -> String {
        format!("v{self}")
    }
}

fn parse_part(part: &str) -> Option<u64> {
    if part.is_empty() || !part.bytes().all(|byte| byte.is_ascii_digit()) {
        return None;
    }
    if part.len() > 1 && part.starts_with('0') {
        return None;
    }
    part.parse().ok()
}

impl fmt::Display for Version {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}.{}.{}", self.major, self.minor, self.patch)
    }
}

#[cfg(test)]
mod tests {
    use super::Version;

    #[test]
    fn parses_three_numbers() {
        assert_eq!(Version::parse("1.20.3"), Some(Version { major: 1, minor: 20, patch: 3 }));
    }

    #[test]
    fn refuses_anything_else() {
        for text in ["1.2", "1.2.3.4", "1.2.x", "", "1..3", "01.2.3", "1.2.3-beta.1", "v1.2.3"] {
            assert_eq!(Version::parse(text), None, "{text}");
        }
    }

    #[test]
    fn reads_a_tag_only_with_its_prefix() {
        assert_eq!(Version::from_tag("v0.4.0"), Version::parse("0.4.0"));
        assert_eq!(Version::from_tag("0.4.0"), None);
        assert_eq!(Version::from_tag("release-1"), None);
    }

    #[test]
    fn orders_by_number_and_not_by_text() {
        let older = Version::parse("0.9.0").unwrap();
        let newer = Version::parse("0.10.0").unwrap();
        assert!(newer > older);
        assert_eq!(newer.tag(), "v0.10.0");
    }
}
