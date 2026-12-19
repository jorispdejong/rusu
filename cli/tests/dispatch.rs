use rusu::error::Error;

fn run(args: &[&str]) -> Result<String, Error> {
    rusu::run(&args.iter().map(|arg| arg.to_string()).collect::<Vec<_>>())
}

#[test]
fn prints_the_version_for_the_flag_only() {
    assert_eq!(run(&["--version"]), Ok(format!("rusu {}", rusu::binary_version())));
    assert!(matches!(run(&["version"]), Err(Error::Usage(_))));
}

#[test]
fn prints_the_usage_for_the_word_and_the_flag() {
    assert_eq!(run(&["help"]), Ok(rusu::USAGE.to_string()));
    assert_eq!(run(&["--help"]), Ok(rusu::USAGE.to_string()));
}

#[test]
fn keeps_the_update_under_self() {
    assert!(matches!(run(&["update"]), Err(Error::Usage(_))));
    assert_eq!(run(&["self"]), Err(Error::Usage(rusu::SELF_USAGE.to_string())));
    assert_eq!(run(&["self", "--help"]), Ok(rusu::SELF_USAGE.to_string()));
    assert_eq!(run(&["self", "update", "extra"]), Err(Error::Usage(rusu::update::USAGE.to_string())));
}

#[test]
fn keeps_the_check_under_upgrade() {
    assert!(matches!(run(&["check"]), Err(Error::Usage(_))));
    assert_eq!(run(&["upgrade", "--finish", "extra"]), Err(Error::Usage(rusu::upgrade::USAGE.to_string())));
    assert_eq!(run(&["upgrade", "--other"]), Err(Error::Usage(rusu::upgrade::USAGE.to_string())));
    assert_eq!(run(&["upgrade", "--check", "extra"]), Err(Error::Usage(rusu::check::USAGE.to_string())));
}

#[test]
fn keeps_the_templates_under_library() {
    assert!(matches!(run(&["list"]), Err(Error::Usage(_))));
    assert_eq!(run(&["library"]), Err(Error::Usage(rusu::library::USAGE.to_string())));
    assert_eq!(run(&["library", "--help"]), Ok(rusu::library::USAGE.to_string()));
    assert_eq!(run(&["library", "show"]), Err(Error::Usage(rusu::library::USAGE.to_string())));
}

#[test]
fn keeps_the_tooling_of_the_engine_under_a_noun() {
    assert!(matches!(run(&["find"]), Err(Error::Usage(_))));
    assert_eq!(run(&["coverage"]), Err(Error::Usage(rusu::plans::COVERAGE_USAGE.to_string())));
    assert_eq!(run(&["coverage", "--help"]), Ok(rusu::plans::COVERAGE_USAGE.to_string()));
    assert_eq!(run(&["coverage", "other"]), Err(Error::Usage(rusu::plans::COVERAGE_USAGE.to_string())));
    assert_eq!(run(&["boundary"]), Err(Error::Usage(rusu::plans::BOUNDARY_USAGE.to_string())));
    assert_eq!(run(&["drift", "--help"]), Ok(rusu::plans::DRIFT_USAGE.to_string()));
    assert_eq!(run(&["plans", "find", "--help"]), Ok(rusu::plans::find::USAGE.to_string()));
    assert_eq!(run(&["questions"]), Err(Error::Usage(rusu::plans::QUESTIONS_USAGE.to_string())));
    assert_eq!(run(&["questions", "show", "--help"]), Ok(rusu::plans::questions_show::USAGE.to_string()));
    assert_eq!(run(&["cleanup"]), Err(Error::Usage(rusu::plans::CLEANUP_USAGE.to_string())));
    assert_eq!(run(&["hooks", "--help"]), Ok(rusu::hooks::USAGE.to_string()));
}
