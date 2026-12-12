# Git hooks

## What & why

Several agents commit in one working tree, so the commit of one agent can capture what another staged. A hook that a clone does not hold protects nothing, and a project may hold hooks of its own that an install must leave alone. A hook stays as it was written while the binary moves on, so a clone can run a hook that calls what the binary no longer offers.

The staged-file rules the pre-commit hook runs belong to [staged-file-rules.md](../../project-instructions/staged-file-rules.md). The post-commit hook belongs to [drift.md](../drift.md).

## Approach

### The installer

The binary carries the sources of the pre-commit and the post-commit hook. `rusu hooks install` writes both into the folder git names as its hooks folder, and makes them executable. That folder is shared by every linked worktree and follows a configured hooks path. The command takes no argument, and it finds the repository from any folder inside it.

A hook carries a marker that names it as this system's. The installer replaces a hook that carries the marker. It refuses to replace one that does not, and tells the user to merge by hand. It also refuses a source hook without its marker, because a later install would not recognize it.

The hooks are written in order, the pre-commit hook first. The command prints a line per hook it wrote, and only once both are written. So when the post-commit hook is refused, the pre-commit hook is written and its line is not printed.

The hooks call `rusu`, so a clone needs the binary on its path. A hook that finds no binary says so, as [staged-file-rules.md](../../project-instructions/staged-file-rules.md) and [drift.md](../drift.md) state for each hook. An update of the binary updates no installed hook, and the hooks are installed again after it.

### The stale-hook check

`rusu hooks check` compares each hook in the hooks folder of the clone with the source the binary carries. It takes no argument. A hook that carries the marker and differs from its source is stale. The comparison drops the carriage return before each line feed, so a hook checked out with CRLF is not stale. A hook that is absent, or that does not carry the marker, is left out, because it is not this system's to judge.

When no hook is stale the command prints nothing. Otherwise it fails, names the stale hooks and gives `rusu hooks install` as the fix.

The pre-commit hook runs the check first, before it reads the index. A stale hook then aborts the commit with the message of the check, and the commit goes through once the hooks are installed again. When `rusu` is not on the path, the hook skips the check.

### The index guard

Several agents commit in one working tree. Git holds no lock on the index while a pre-commit hook runs, so another process can stage or unstage a path mid-commit, and git would capture it.

The hook records the whole index on entry. It hashes each file it hands to the rules on disk, once before the rules run and once after. A file whose hash changed is one a rule rewrote, and the hook stages only those files again. A file is staged again whole, as the rule left it on disk, so its edits that were not staged go into the commit too. A file no rule rewrote keeps the content it had in the index, so its edits that were not staged stay out of the commit. Staging the whole set again would bring back a path another process had unstaged. On exit the hook builds the index it was entitled to produce, which is the entry index with only the rewritten files' content swapped in. When the real index differs from it in even one entry, the commit is aborted and the index is left as it stands. So no staging is lost, and the message names the paths another process wrote.

The hook's work is batched, because starting a process is slow on Windows. One temporary folder serves every staged file. Each hashing round is one `git hash-object` call, and each comparison is one `awk` pass.
