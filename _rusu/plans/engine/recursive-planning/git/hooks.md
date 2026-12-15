# Git hooks

## What & why

A step that only prose states is skipped by the agent that forgets it, and a person who commits reads no manual at all. A hook that a clone does not hold protects nothing, and a project may hold hooks of its own that an install must leave alone. A hook stays as it was written while the binary moves on, so a clone can run a hook that calls what the binary no longer offers.

What the post-commit hook runs after a commit belongs to [drift.md](../drift.md).

## Approach

### The installer

The binary carries the source of one hook, the post-commit hook. `rusu hooks install` writes it into the folder git names as its hooks folder, and makes it executable. That folder is shared by every linked worktree and follows a configured hooks path. The command takes no argument, and it finds the repository from any folder inside it. `rusu init` runs it in the clone it installs Rusu in, unless that clone holds a post-commit hook of its own, as [first-install.md](../../../install/first-install.md) holds. Every other clone runs it once.

A hook carries a marker that names it as this system's. The installer replaces a hook that carries the marker. It refuses to replace one that does not, and tells the user to merge by hand. It also refuses a source hook without its marker, because a later install would not recognize it.

The pre-commit hook belongs to the project, such as one that runs its formatter. A pre-commit hook that carries the marker of Rusu was written by an older version of the binary. The installer removes it first, and then writes the post-commit hook. When the project still holds `_rusu/project.toml`, the rules file that old hook ran, the installer also says that those rules no longer run and belong in a pre-commit hook of the project's own. A pre-commit hook without the marker is left as it is.

The command prints a line for each hook it removed or wrote, once all of its work is done. So when the post-commit hook is refused, an old pre-commit hook is already removed, and only the refusal is printed.

The hook calls `rusu`, so a clone needs the binary on its path. An update of the binary updates no installed hook, and the hook is installed again after it.

### The stale-hook check

`rusu hooks check` compares the hooks folder of the clone with what the binary carries. It takes no argument. A post-commit hook that carries the marker and differs from its source is stale. A pre-commit hook that carries the marker is stale too, because the binary no longer carries one. The comparison drops the carriage return before each line feed, so a hook checked out with CRLF is not stale. A hook that is absent, or that does not carry the marker, is left out, because it is not this system's to judge.

When no hook is stale the command prints nothing. Otherwise it fails, names the stale hooks and gives `rusu hooks install` as the fix.

The post-commit hook runs the check after every commit and prints what it finds. A stale hook is a warning and never blocks, so the commit stands. An old pre-commit hook of Rusu runs the check itself before each commit, and it aborts the commit when the check fails. So a clone that still holds one has every commit aborted with the fix, until `rusu hooks install` removes it.
