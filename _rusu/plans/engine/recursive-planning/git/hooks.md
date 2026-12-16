# Git hooks

## What & why

A step that only prose asks for is skipped by the agent that forgets it. A person who commits reads no manual at all. A hook that a clone does not hold protects nothing. A project may hold hooks of its own, and an install must leave them alone. An installed hook stays as it was written while the binary changes. So a clone can run a hook that calls what the binary no longer offers.

The drift check that the post-commit hook runs belongs to [drift.md](../drift.md).

## Approach

### The post-commit hook

The post-commit hook runs `rusu drift check` from the repository root after every commit. The scan is detached, with its input and output closed, so the commit returns at once and the scan can neither hold it open nor fail it. The hook runs only when the repository holds `_rusu/plans/`. When `rusu` is not on the path, the hook says that drift is not checked, and the commit stands. It drops `GIT_DIR` and `GIT_WORK_TREE` first, so the scan answers for the repository of the commit. Before the scan it runs the stale-hook check. A test that runs the script of the hook is built on Unix alone.

### The installer

The binary carries the source of one hook, the post-commit hook. `rusu hooks install` writes it into the hooks folder that git names and makes it executable. That folder follows a configured hooks path. Every linked worktree shares it. The command takes no argument. It finds the repository from any folder inside it.

`rusu init` runs the installer in the clone it installs Rusu in, unless that clone holds a post-commit hook of its own, as [first-install.md](../../../install/first-install.md) holds. `rusu init` also runs it when it sets up a user, as [user-setup.md](../../user-instructions/user-setup.md) holds. At any other time, `rusu hooks install` is run by hand.

A hook carries a marker that names it as this system's. The installer replaces a hook that carries the marker. It refuses to replace one that does not and tells the user to merge by hand. It also refuses a source hook without its marker, because a later install would not recognize it.

The pre-commit hook belongs to the project, which may use it to run its formatter. A pre-commit hook that carries the marker of Rusu was written by an older version of the binary. The installer removes it first and then writes the post-commit hook. That old hook runs the rules in `_rusu/project.toml`. When the project still holds that file, the installer says that those rules no longer run. It also says that they belong in a pre-commit hook of the project's own. A pre-commit hook without the marker is left as it is.

The command prints a line for each hook it removed or wrote, once all of its work is done. A refused post-commit hook ends the command before that point. So an old pre-commit hook can be removed while only the refusal is printed.

The hook calls `rusu`, so a clone needs the binary on its path. An installed hook stays as it is when the binary is updated. So the hook is installed again after each update.

### The stale-hook check

`rusu hooks check` compares the hooks folder of the clone with what the binary carries. It takes no argument. A post-commit hook that carries the marker and differs from its source is stale. A pre-commit hook that carries the marker is stale too, because the binary no longer carries one. The comparison drops the carriage return before each line feed, so a hook checked out with CRLF is not stale. A hook that is absent or lacks the marker is left out, because it is not this system's to judge.

When no hook is stale, the command prints nothing. Otherwise it fails, names the stale hooks and gives `rusu hooks install` as the fix.

The post-commit hook runs the check after every commit and prints what it finds. A stale hook is only a warning, so the commit stands. An old pre-commit hook of Rusu runs the check itself before each commit. It aborts the commit when the check fails. So a clone that still holds one has every commit aborted with the fix, until `rusu hooks install` removes that hook.
