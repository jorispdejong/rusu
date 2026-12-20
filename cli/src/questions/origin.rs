use crate::questions::store::Origin;

const SESSION_VARIABLES: [(&str, &str); 4] = [
    ("codex", "CODEX_THREAD_ID"),
    ("opencode", "OPENCODE_SESSION_ID"),
    ("cursor", "CURSOR_CONVERSATION_ID"),
    ("claude-code", "CLAUDE_CODE_SESSION_ID"),
];

const LONGEST_SESSION: usize = 200;

pub fn of_environment(name: &str) -> Option<String> {
    std::env::var(name).ok()
}

pub fn none(_name: &str) -> Option<String> {
    None
}

pub fn read(variable: impl Fn(&str) -> Option<String>) -> Option<Origin> {
    SESSION_VARIABLES.iter().find_map(|(provider, name)| {
        let session = variable(name)?.trim().to_string();
        is_session(&session).then(|| Origin {
            provider: provider.to_string(),
            session,
        })
    })
}

pub fn is_session(text: &str) -> bool {
    !text.is_empty() && text.chars().count() <= LONGEST_SESSION && text.chars().all(|letter| letter.is_ascii_graphic())
}

pub fn is_provider(text: &str) -> bool {
    !text.is_empty() && text.chars().all(|letter| letter.is_ascii_lowercase() || letter.is_ascii_digit() || letter == '-')
}

#[cfg(test)]
mod tests {
    use super::{read, Origin};

    fn origin(set: &[(&str, &str)]) -> Option<Origin> {
        read(|name| set.iter().find(|(known, _)| *known == name).map(|(_, value)| value.to_string()))
    }

    fn of(provider: &str, session: &str) -> Option<Origin> {
        Some(Origin {
            provider: provider.to_string(),
            session: session.to_string(),
        })
    }

    #[test]
    fn each_tool_is_known_by_the_variable_that_holds_its_session() {
        assert_eq!(origin(&[("CLAUDE_CODE_SESSION_ID", "fbea79f7-7052")]), of("claude-code", "fbea79f7-7052"));
        assert_eq!(origin(&[("CODEX_THREAD_ID", "0198-ab")]), of("codex", "0198-ab"));
        assert_eq!(origin(&[("OPENCODE_SESSION_ID", "ses_1")]), of("opencode", "ses_1"));
        assert_eq!(origin(&[("CURSOR_CONVERSATION_ID", " c-1 \n")]), of("cursor", "c-1"));
    }

    #[test]
    fn no_variable_gives_no_origin() {
        assert_eq!(origin(&[]), None);
        assert_eq!(origin(&[("CLAUDECODE", "1"), ("GEMINI_CLI", "1")]), None);
    }

    #[test]
    fn a_value_that_is_no_session_is_passed_over() {
        assert_eq!(origin(&[("CODEX_THREAD_ID", "")]), None);
        assert_eq!(origin(&[("CODEX_THREAD_ID", "two words")]), None);
        assert_eq!(origin(&[("CODEX_THREAD_ID", &"a".repeat(201))]), None);
        assert_eq!(origin(&[("CODEX_THREAD_ID", "  "), ("CLAUDE_CODE_SESSION_ID", "s-1")]), of("claude-code", "s-1"));
    }

    #[test]
    fn a_tool_started_inside_claude_code_wins_over_it() {
        assert_eq!(origin(&[("CLAUDE_CODE_SESSION_ID", "outer"), ("CODEX_THREAD_ID", "inner")]), of("codex", "inner"));
    }
}
