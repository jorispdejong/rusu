# Coverage

## What & why

A plan describes code, and nothing ties the two together. When the code changes, the plan stays as it was, and a wrong plan reads exactly like a right one.

Finding the plans whose code changed belongs to [drift.md](drift.md). How a command resolves its arguments and writes its files belongs to [shared-code.md](shared-code.md).

## Approach

### The record

A `coverage.json` sits beside the plan `.md` files it serves. Its keys are the names of plan `.md` files in that folder. Under each key, every covered file maps to a commit, the stamp. A stamp is the commit at which the plan and the file last agreed. Files are named by their path from the repository root, with forward slashes.

Coverage is kept per file, because a file is the smallest thing git reports on cheaply. A flag is then only as precise as the code is modular, which pushes the code towards one concern per file.

### The boundary

`_rusu/plans/boundary.json` holds the boundary of covered code as a list of included paths and a list of excluded paths. An exclude carves a subtree back out of an include. A tree with no boundary file has an empty boundary. The first add creates the empty file.

Whatever the boundary includes, it never holds the `_rusu/` folder or a file that git ignores. The `_rusu/` folder holds the plans, the manuals and the conventions, and none of them is work a plan describes. A file that git ignores stays out also when git tracks it. So the repository root is a valid include, and a project carves nothing out by hand.

`rusu boundary set` is the only writer of the boundary. It adds or drops an include or an exclude. Each of its flags can repeat. It refuses an exclude that falls under no include, a path that does not exist, a path outside the repository, and a path inside the `_rusu/` folder. An entry is dropped by its stored path or by a path that resolves to it. Dropping an entry that is not stored is refused. A call with no flag and a repository without a plan tree are refused.

### Adding

`rusu coverage add <plan> <path...>` covers the named paths under the plan and stamps them at `HEAD`. A folder expands to the tracked files under it, leaving out every file inside the `_rusu/` folder and every file that git ignores. So the repository root can be named. A folder that holds only files inside `_rusu/` is refused as holding no file git knows about. The named files are merged into the plan's entry, which keeps its other files. Running it again on a reviewed file moves that file's stamp, which is how a plan is reconciled.

An add is all or nothing. Every refusal happens before anything is written. An add is refused when one of these holds.

- A path resolves to nothing on disk, or holds no file git knows about.
- A file is not tracked by git.
- A file named on its own is ignored by git, also when git tracks it. The boundary never holds such a file, so the refusal prints no command that widens it.
- A file falls outside every include, or under an exclude. The refusal prints the `rusu boundary set` command that widens the boundary. It names an `--include` for each file outside every include, and a `--remove-exclude` for each exclude that holds one of the files.
- A file has uncommitted changes. The stamp records `HEAD`, so a stamp taken before the commit reads as drift the moment the file is committed.
- A path lies inside the `_rusu/` folder, because coverage points at the work of the project and never at its plans, manuals or conventions.
- The `coverage.json` holds a key for a plan `.md` file that no longer exists. The refusal prints the command that drops it.

### Removing

`rusu coverage remove <plan> <path...>` is the only way a file leaves a plan's coverage. A folder drops every covered file under it. An entry left empty is removed. A remove is all or nothing. It is refused when one of its paths covers nothing under the plan, and the refusal names that path, so a mistyped path never goes unnoticed. A call on a plan that has no entry is refused too.

A deleted plan's key is dropped whole, with no path arguments. It is the one command whose target does not exist on disk.
