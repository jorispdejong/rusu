# Staged-file rules

## What & why

A project has formatters and checks that every commit passes through, and they differ per project. A rule that only prose states is skipped by the agent that forgets it, and the unformatted file is then in the history.

The hook that runs the rules, its installer and its index guard belong to [git/hooks.md](../recursive-planning/git/hooks.md).

## Approach

A project states its staged-file rules in `_rusu/project.toml`, as a list of `[[staged]]` entries. An entry has a `name`, a `files` expression over paths from the repository root, an optional `under` folder, and a `run` command. A formatter and a check are the same kind of entry.

The pre-commit hook runs the rules through `format_staged`. Each command receives the staged paths its entry selects, in the order the entries are written. A command that fails aborts the commit. A repository with no rules file runs none. An entry that lacks a part, or holds an invalid expression, is refused with its position in the file.

Only regular files that exist on disk are handed to a rule. A symlink and a deletion never are.

A commit that names its paths shows the hook a temporary index built from `HEAD` and those paths. So a rule sees exactly the files of that commit.

## Steps

- [x] The rules file and the command that runs it from the pre-commit hook
