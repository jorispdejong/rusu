# Memory

## The engine leaves the pre-commit hook to the project

The binary carries only the post-commit hook. A project that formats its commits does so in a pre-commit hook of its own. **Why:** the user decided it, because the stack is often unknown when a project starts and formatting is rarely universal. The project manual a project starts with raises a formatter as a question, as [starter-files.md](../../project-instructions/starter-files.md) holds. **Mistake it prevents:** adding a pre-commit hook to the binary, or writing a rules file of Rusu that names the formatters of a project.

## A stale hook never blocks a commit

The post-commit hook names a stale hook and lets the commit stand. **Why:** the user decided that a stale hook is a warning. **Mistake it prevents:** making a stale hook abort a commit, or moving the check into a hook that runs before the commit.
