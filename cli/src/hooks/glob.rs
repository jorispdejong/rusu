#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum Token {
    Segment,
    Any,
    One,
    Char(char),
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Glob {
    tokens: Vec<Token>,
    whole_path: bool,
}

impl Glob {
    pub fn new(pattern: &str) -> Glob {
        let chars: Vec<char> = pattern.chars().collect();
        let mut tokens = Vec::new();
        let mut index = 0;
        while index < chars.len() {
            let token = match chars[index] {
                '*' if chars.get(index + 1) == Some(&'*') => {
                    index += 1;
                    Token::Any
                }
                '*' => Token::Segment,
                '?' => Token::One,
                other => Token::Char(other),
            };
            tokens.push(token);
            index += 1;
        }
        Glob {
            tokens,
            whole_path: pattern.contains('/'),
        }
    }

    pub fn matches(&self, path: &str) -> bool {
        let subject = if self.whole_path { path } else { path.rsplit('/').next().unwrap_or(path) };
        let chars: Vec<char> = subject.chars().collect();
        let mut reachable = vec![false; chars.len() + 1];
        reachable[0] = true;
        for token in &self.tokens {
            let mut next = vec![false; chars.len() + 1];
            for at in 0..=chars.len() {
                if !reachable[at] {
                    continue;
                }
                match token {
                    Token::Char(expected) => {
                        if chars.get(at) == Some(expected) {
                            next[at + 1] = true;
                        }
                    }
                    Token::One => {
                        if chars.get(at).is_some_and(|&c| c != '/') {
                            next[at + 1] = true;
                        }
                    }
                    Token::Segment => {
                        next[at] = true;
                        let mut end = at;
                        while end < chars.len() && chars[end] != '/' {
                            end += 1;
                            next[end] = true;
                        }
                    }
                    Token::Any => {
                        for slot in next.iter_mut().skip(at) {
                            *slot = true;
                        }
                        break;
                    }
                }
            }
            reachable = next;
        }
        reachable[chars.len()]
    }
}

#[cfg(test)]
mod tests {
    use super::Glob;

    fn matches(pattern: &str, path: &str) -> bool {
        Glob::new(pattern).matches(path)
    }

    #[test]
    fn a_glob_without_a_slash_matches_the_file_name() {
        assert!(matches("*.py", "a.py"));
        assert!(matches("*.py", "src/deep/a.py"));
        assert!(!matches("*.py", "a.pyc"));
        assert!(!matches("*.py", "src.py/a.rs"));
        assert!(matches("Makefile", "build/Makefile"));
        assert!(!matches("Makefile", "Makefile.in"));
    }

    #[test]
    fn a_glob_with_a_slash_matches_the_path_from_the_root() {
        assert!(matches("src/*.rs", "src/a.rs"));
        assert!(!matches("src/*.rs", "src/deep/a.rs"));
        assert!(!matches("src/*.rs", "other/src/a.rs"));
        assert!(matches("src/**.rs", "src/deep/a.rs"));
        assert!(matches("src/**/*.rs", "src/deep/a.rs"));
        assert!(!matches("src/**/*.rs", "src/a.rs"));
    }

    #[test]
    fn a_question_mark_matches_one_character_that_is_not_a_slash() {
        assert!(matches("?.md", "a.md"));
        assert!(!matches("?.md", "ab.md"));
        assert!(!matches("a?b", "a/b"));
        assert!(matches("a/?/b", "a/x/b"));
    }

    #[test]
    fn every_other_character_matches_itself() {
        assert!(matches("[a].py", "[a].py"));
        assert!(!matches("[a].py", "a.py"));
        assert!(matches(r"\.py$", r"\.py$"));
        assert!(!matches(r"\.py$", "a.py"));
        assert!(matches("é*", "été.txt"));
    }

    #[test]
    fn a_star_matches_an_empty_run_and_an_empty_glob_matches_nothing() {
        assert!(matches("a*", "a"));
        assert!(matches("**", "a/b/c"));
        assert!(matches("*", "anything"));
        assert!(!matches("", "a"));
    }
}
