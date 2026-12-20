use std::path::Path;

use crate::paths;
use crate::plans::plan_md::README_FILENAME;
use crate::plans::tree::{self, DRIFT_FILENAME, PLAN_TREE_DIR};

const NOT_PLAN_FILES: [&str; 3] = [README_FILENAME, "MEMORY.md", DRIFT_FILENAME];

pub fn has_plan_form(path: &str) -> bool {
    let Some(rest) = path.strip_prefix(PLAN_TREE_DIR) else {
        return false;
    };
    if !rest.is_empty() && !rest.starts_with('/') {
        return false;
    }
    let parts: Vec<&str> = rest.split('/').skip(1).collect();
    let sound = |part: &&str| !part.is_empty() && *part != "." && *part != ".." && !holds_no_plan(part) && !part.contains('\\') && !part.chars().any(char::is_control);
    if !parts.iter().all(sound) {
        return false;
    }
    parts.last().is_none_or(|last| !NOT_PLAN_FILES.contains(last))
}

pub fn holds_no_plan(folder_name: &str) -> bool {
    folder_name.starts_with('_')
}

pub fn is_plan_folder(folder: &Path) -> bool {
    folder.is_dir() && folder.join(README_FILENAME).is_file()
}

pub fn is_plan_file(file: &Path) -> bool {
    let name = file.file_name().and_then(|name| name.to_str()).unwrap_or_default();
    file.is_file() && name.ends_with(".md") && !NOT_PLAN_FILES.contains(&name) && file.parent().is_some_and(is_plan_folder)
}

pub fn existing_plan(raw: &str, root: &Path) -> Option<String> {
    if raw.trim().is_empty() {
        return None;
    }
    let resolved = paths::real(&root.join(raw.replace('\\', "/")));
    if !paths::is_within(&resolved, &tree::plan_tree(root)) {
        return None;
    }
    let rel = without_readme(&paths::relative(&resolved, root).ok()?);
    let full = root.join(&rel);
    let beside_plans = rel.split('/').skip(PLAN_TREE_DIR.split('/').count()).any(holds_no_plan);
    (!beside_plans && (is_plan_folder(&full) || is_plan_file(&full))).then_some(rel)
}

pub fn without_readme(path: &str) -> String {
    let trimmed = path.trim_end_matches('/');
    match trimmed.strip_suffix(README_FILENAME) {
        Some("") => ".".to_string(),
        Some(folder) if folder.ends_with('/') => folder.trim_end_matches('/').to_string(),
        _ => trimmed.to_string(),
    }
}

pub fn example() -> String {
    format!("{PLAN_TREE_DIR}/files")
}

pub fn refusal(path: &str) -> String {
    format!(
        "`path` {path} is no plan folder and no plan file under {PLAN_TREE_DIR}/: give it from the repository root, such as {} or {}/ingest.md, or leave `path` out",
        example(),
        example()
    )
}

#[cfg(test)]
mod tests {
    use super::{has_plan_form, without_readme};

    #[test]
    fn a_plan_path_lies_in_the_plan_tree_and_names_no_file_beside_the_plans() {
        for sound in ["_rusu/plans", "_rusu/plans/files", "_rusu/plans/files/ingest.md"] {
            assert!(has_plan_form(sound), "{sound}");
        }
        for wrong in [
            "",
            "_rusu",
            "_rusu/plansx",
            "_rusu/plans/",
            "_rusu/plans/files/",
            "_rusu/plans/files/README.md",
            "_rusu/plans/files/MEMORY.md",
            "_rusu/plans/DRIFT.md",
            "_rusu/plans/_docs/a.md",
            "_rusu/plans/../x",
            "_rusu/plans/./files",
            "_rusu/plans//files",
            "_rusu/plans/a\\b",
            "/_rusu/plans",
        ] {
            assert!(!has_plan_form(wrong), "{wrong}");
        }
    }

    #[test]
    fn a_readme_stands_for_its_folder() {
        assert_eq!(without_readme("_rusu/plans/a/README.md"), "_rusu/plans/a");
        assert_eq!(without_readme("_rusu/plans/a/"), "_rusu/plans/a");
        assert_eq!(without_readme("_rusu/plans/a.md"), "_rusu/plans/a.md");
        assert_eq!(without_readme("README.md"), ".");
        assert_eq!(without_readme("_rusu/plans/NOTREADME.md"), "_rusu/plans/NOTREADME.md");
    }
}
