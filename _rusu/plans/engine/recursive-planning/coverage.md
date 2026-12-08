# Coverage

Part of [recursive planning](README.md).

## Scope

The record that ties a plan `.md` file to the code files it describes, the boundary of covered code, and the commands that write both. Reading the record to find drift belongs to [drift.md](drift.md).

## Approach

### The record

A `coverage.json` sits beside the plan `.md` files it serves. Its keys are the names of plan `.md` files in that folder. Under each key, every covered file maps to a commit, the stamp. A stamp is the commit at which the plan and the file last agreed. Files are named by their path from the repository root, with forward slashes.

The plan tree is `_rusu/plans/` and it is the one root. No command takes a root.

### The boundary

`_rusu/plans/boundary.json` holds the boundary of covered code as a list of included paths and a list of excluded paths. An exclude carves a subtree back out of an include. A tree with no boundary file has an empty boundary. The first add creates the empty file.

`set_boundary` is the only writer of the boundary. It adds or drops an include or an exclude. It refuses an exclude that falls under no include, a path that does not exist, a path outside the repository, and a path inside the plan tree. Dropping an entry that is not stored is refused.

### Adding

`add_to_coverage <plan.md> <path...>` covers the named paths under the plan and stamps them at `HEAD`. A folder expands to the tracked files under it. The named files are merged into the plan's entry, and its other files are left alone. Running it again on a reviewed file moves that file's stamp, which is how a plan is reconciled.

An add is all or nothing. Every refusal happens before anything is written. An add is refused when one of these holds.

- A path resolves to nothing on disk, or holds no file git knows about.
- A file is not tracked by git.
- A file falls outside the boundary. The refusal prints the `set_boundary` command that widens it.
- A file has uncommitted changes. The stamp records `HEAD`, so a stamp taken before the commit reads as drift the moment the file is committed.
- A path lies inside the plan tree, because coverage points at code and never at plans.
- The `coverage.json` holds a key for a plan `.md` file that no longer exists. The refusal prints the command that drops it.

### Removing

`remove_from_coverage <plan.md> <path...>` is the only way a file leaves a plan's coverage. A folder drops every covered file under it. An entry left empty is removed. A path that covers nothing under the plan is refused.

A deleted plan's key is dropped whole, with no path arguments. It is the one command whose target does not exist on disk.

### The plan argument

A plan argument is a `.md` file inside the plan tree. A `README.md` covers no code and is refused as a key.

A path argument is tried against the current directory and against the repository root. When both exist as different files the command refuses and asks for an absolute path. A path that exists nowhere is read against the root, unless only the other reading lands inside the repository. That last case is how a deleted plan named from the scripts folder still resolves.

### Writes

`coverage.json` and `boundary.json` are written to a sibling temporary file and moved into place, so a crash leaves the old file whole. They are written with line feeds on every platform, with sorted keys.

A command that writes a file prints the `git add` and `git commit` lines for it, because a file git has never seen cannot be committed by path alone.

### Git

Git discovery drops `GIT_DIR` and `GIT_WORK_TREE` from the environment. A hook exports them, and with them set git answers with the current directory as the repository root.

Paths are handed to git in chunks that stay inside the command length limit.

## Open threads

- A boundary that includes the repository root puts the files of the plan tree in scope. They then read as uncovered, and coverage refuses them.
