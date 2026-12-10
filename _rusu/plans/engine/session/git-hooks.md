# Git hooks

## What & why

A project has formatters and checks that every commit passes through, and they differ per project. Several agents commit in one working tree, so the commit of one agent can capture what another staged.

The post-commit hook belongs to [drift.md](../recursive-planning/drift.md).

## Approach

### The installer

`install_hook` copies the pre-commit and the post-commit hook into the folder git names as its hooks folder. That folder is shared by every linked worktree and follows a configured hooks path.

A hook carries a marker that names it as this system's. The installer replaces a hook that carries the marker. It refuses to replace one that does not, and tells the user to merge by hand. It also refuses a source hook without its marker, because a later install would not recognize it.

### The staged-file rules

A project states its staged-file rules in `_rusu/project.toml`, as a list of `[[staged]]` entries. An entry has a `name`, a `files` expression over paths from the repository root, an optional `under` folder, and a `run` command. A formatter and a check are the same kind of entry.

The pre-commit hook runs the rules through `format_staged`. Each command receives the staged paths its entry selects, in the order the entries are written. A command that fails aborts the commit. A repository with no rules file runs none. An entry that lacks a part, or holds an invalid expression, is refused with its position in the file.

Only regular files that exist on disk are handed to a rule. A symlink and a deletion never are.

A commit that names its paths shows the hook a temporary index built from `HEAD` and those paths. So the hook sees exactly the files of that commit.

### The index guard

Several agents commit in one working tree. Git holds no lock on the index while a pre-commit hook runs, so another process can stage or unstage a path mid-commit, and git would capture it.

The hook records the whole index on entry. After the rules ran, it stages again only the files a rule rewrote. Staging the whole set again would bring back a path another process had unstaged. On exit the hook builds the index it was entitled to produce, which is the entry index with only the rewritten files' content swapped in. When the real index differs from it in even one entry, the commit is aborted and the index is left as it stands. So no staging is lost, and the message names the paths another process wrote.

The hook's work is batched, because starting a process is slow on Windows. One temporary folder, one `git hash-object` call and one `awk` pass serve every staged file.

## Open threads

- The hook markers carry the name recursive-planning.
