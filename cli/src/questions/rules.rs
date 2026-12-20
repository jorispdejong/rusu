use crate::plans::plan_path;
use crate::questions::store::{Answer, Question};

const OTHER_LABEL: &str = "Other";

const LINE_BREAKS: [char; 7] = ['\n', '\r', '\u{b}', '\u{c}', '\u{85}', '\u{2028}', '\u{2029}'];

pub fn check(question: &Question) -> Result<(), String> {
    prose("header", &question.header, true)?;
    prose("problem", &question.problem, false)?;
    prose("question", &question.question, false)?;
    if !question.question.trim_end().ends_with('?') {
        return Err("`question` does not end in a question mark: end the sentence that asks it with one".to_string());
    }
    if question.question.chars().all(|c| c == '?' || c.is_whitespace()) {
        return Err("`question` is only a question mark: write the sentence that asks it".to_string());
    }
    if let Some(path) = &question.path {
        if !plan_path::has_plan_form(path) {
            return Err(plan_path::refusal(path));
        }
    }
    check_options(question)
}

pub fn check_answer(question: &Question, answer: &Answer) -> Result<(), String> {
    prose_characters("the text of the answer", &answer.text, false)?;
    if answer.selected.is_empty() && answer.text.trim().is_empty() {
        return Err("the answer holds no selected label and no text: an answer holds at least one of the two".to_string());
    }
    if !answer.selected.is_empty() && question.options.is_empty() {
        return Err("the answer selects a label, and the question has no options: an answer to it holds text alone".to_string());
    }
    if let Some(missing) = answer.selected.iter().find(|label| !question.options.iter().any(|choice| choice.label == **label)) {
        let labels: Vec<&str> = question.options.iter().map(|choice| choice.label.as_str()).collect();
        return Err(format!("the answer selects `{missing}`, and no option has that label: the labels are {}", labels.join(", ")));
    }
    if let Some(twice) = answer
        .selected
        .iter()
        .enumerate()
        .find(|(index, label)| answer.selected[..*index].contains(label))
        .map(|(_, label)| label)
    {
        return Err(format!("the answer selects `{twice}` twice: select each label once"));
    }
    let chosen = question.options.iter().filter(|choice| answer.selected.contains(&choice.label)).count();
    if chosen > 1 && !question.multi_select {
        return Err(format!("the answer selects {chosen} options of a question that takes one: select one"));
    }
    Ok(())
}

fn same_label(left: &str, right: &str) -> bool {
    fold(left) == fold(right)
}

fn check_options(question: &Question) -> Result<(), String> {
    if question.options.len() == 1 {
        return Err("`options` holds one option: give none, or two or more".to_string());
    }
    for (index, choice) in question.options.iter().enumerate() {
        if choice.label.trim().is_empty() || choice.description.trim().is_empty() {
            return Err("`options` is a list of objects, each with a `label` and a `description` that are not empty".to_string());
        }
        prose_characters("the label of an option", &choice.label, false)?;
        prose_characters("the description of an option", &choice.description, false)?;
        if same_label(&choice.label, OTHER_LABEL) {
            return Err("an option is labelled Other, and whatever shows a question adds that option itself: leave it out".to_string());
        }
        if question.options[..index].iter().any(|earlier| same_label(&earlier.label, &choice.label)) {
            return Err(format!("two options share the label `{}`, whatever their case: give each option a label of its own", choice.label));
        }
    }
    if question.multi_select && question.options.is_empty() {
        return Err("`multiSelect` is true and the question has no options: give the options, or leave `multiSelect` out".to_string());
    }
    Ok(())
}

fn prose(key: &str, text: &str, one_line: bool) -> Result<(), String> {
    if text.trim().is_empty() {
        return Err(format!("`{key}` is empty: write it out"));
    }
    prose_characters(&format!("`{key}`"), text, one_line)
}

fn prose_characters(what: &str, text: &str, one_line: bool) -> Result<(), String> {
    if one_line && text.contains(LINE_BREAKS) {
        return Err(format!("{what} holds a line break: write it as one line"));
    }
    if text.chars().any(|c| c.is_control() && c != '\n') {
        return Err(format!("{what} holds a control character, such as a tab or a carriage return: write it without one"));
    }
    Ok(())
}

fn fold(text: &str) -> String {
    text.to_uppercase().to_lowercase()
}

#[cfg(test)]
mod tests {
    use super::same_label;

    #[test]
    fn labels_are_the_same_whatever_their_case_in_any_script() {
        assert!(same_label("Other", "OTHER"));
        assert!(same_label("Straße", "STRASSE"));
        assert!(same_label("ΟΔΟΣ", "οδοσ"));
        assert!(same_label("Ärger", "äRGER"));
        assert!(!same_label("A", "B"));
    }
}
