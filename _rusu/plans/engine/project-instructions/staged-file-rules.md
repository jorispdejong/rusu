# Staged-file rules

## What & why

A project has formatters and checks that every commit passes through, and they differ per project. A rule that only prose states is skipped by the agent that forgets it, and the unformatted file is then in the history.

The hook that runs the rules, its installer and its index guard belong to [git/hooks.md](../recursive-planning/git/hooks.md).

## Approach

### The rules file

A project states its staged-file rules in `_rusu/project.toml`, as a list of `[[staged]]` entries. An entry has a `name`, a `files` glob, an optional `under` folder, and a `run` command as a list of words. A formatter and a check are the same kind of entry.

An entry that lacks a part is refused with its position in the file. A `run` whose first word is empty names no command, so it counts as a missing part. An empty `under` reads as no folder, and the slashes around an `under` are dropped.

### The glob

A glob without a slash is matched against the file name. A glob with a slash is matched against the path from the repository root. `*` matches any run of characters inside one path segment. `**` matches any run of characters, slashes included. `?` matches one character that is not a slash. Every other character matches itself. An empty glob matches nothing.

A `files` that holds a backslash, starts with `^` or ends with `$` is a regular expression of a project that predates the glob. The entry is refused with its name and position. Read as a glob it would select nothing, and the rule would stop running without a sign.

### The TOML reader

The binary uses the standard library alone, so it holds its own reader for the part of TOML that the rules file uses. That part is a table, an array of tables, a key with a string in double or single quotes, an array of strings and a comment. A double-quoted string takes the escapes of TOML, and a single-quoted one takes none. A file that holds anything else, or a key or table given twice, is refused with its line.

### Running the rules

`rusu hooks format <paths-file>` runs the rules over the paths a file lists, one per line, from the repository root. The pre-commit hook calls it when the rules file exists and the commit holds a regular file. When `rusu` is not on the path then, the hook aborts the commit and says the rules cannot run. A project without a rules file commits without the binary. Each rule runs in the order the entries are written, from the repository root whatever the folder the command starts in. Its command receives the listed paths its entry selects, in chunks that stay inside the command length limit. A rule that selects nothing does not run.

A command that fails stops the run, and the run fails with the name of the rule. So the commit is aborted. A command that cannot be found is reported with the rule's name. A repository with no rules file runs none, and a clean run prints nothing.

Only regular files that exist on disk are handed to a rule. A symlink and a deletion never are.

A commit that names its paths shows the hook a temporary index built from `HEAD` and those paths. So a rule sees exactly the files of that commit.

## Steps

- [x] The rules file and the command that runs it from the pre-commit hook
