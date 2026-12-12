# Keeping plans and code in sync

This is the reference for the boundary, coverage, the detector and the hooks. An agent working a plan needs [CLOSE_OUT.md](CLOSE_OUT.md), and an agent reconciling drift needs [drift/CODE.md](drift/CODE.md). This manual is where both look up a command or a refusal.

## The contract

The system does not guarantee that a plan is correct. It guarantees that a plan and code that are out of sync are flagged. Judging correctness is left to an agent. Detecting staleness is mechanical and certain.

## The boundary

The boundary is the part of the repository the plans own. It is stored in `_rusu/plans/boundary.json` as an `include` list minus an `exclude` list of paths relative to the repository root. An entry is a file or a directory, and a directory matches everything under it.

```json
{
    "include": ["services/api", "web/src"],
    "exclude": ["services/api/generated"]
}
```

The `_rusu/` folder and every file git ignores are never inside the boundary, whatever it includes. So `rusu boundary set --include .` takes in the whole repository and needs no exclude for them.

Code outside the boundary is invisible to the system. A tree with no `boundary.json` owns nothing and reads as clean. The first `rusu coverage add` creates the empty file.

Widening the boundary is cheap and deliberate. Coverage that would land outside it is refused, so the boundary always reflects a decision.

## Coverage

Each plan `.md` file carries coverage, which is the set of code files it describes. A `coverage.json` sits in the folder of the plan `.md` files it serves, keyed by file name. Each key maps a file to the commit at which the plan and the file last agreed.

```json
{
    "ingest.md": {
        "services/api/ingest/reader.py": "a0ac9112d3f4e7b1c2a9f08e6d5b4c3a2f1e0d9c",
        "services/api/ingest/router.py": "cc93b1fb8e2d1a0f9c8b7a6d5e4f3c2b1a0d9e8f"
    }
}
```

- A file is covered or it is not.
- Coverage holds files that git tracks, and never a directory. A folder named to a command stands for its tracked files.
- A file may be covered by several plans. Each is judged against its own stamp.
- Each file has its own stamp, so one stale file leaves the others in sync.
- A `README.md` covers no code.

`coverage.json` and `boundary.json` are generated. They are read through the output of the commands and never edited.

## The commands

The commands are those of the `rusu` binary, and each runs from any folder of the repository. A path argument is relative to the repository root, and an absolute path works too. A relative path that names two different files, one from the current directory and one from the root, is refused. Every command has `--help`.

A failed write changes nothing and exits non-zero. Every refusal names the offending paths and states the fix.

### `rusu coverage add <plan.md> <path...>`

It merges the files under the named paths into the plan's coverage and stamps each at `HEAD`. Files it was not given stay as they are. Running it again on a reviewed file is how that file is reconciled.

It refuses these.

- An untracked file under a named path. Commit it first.
- A file with uncommitted changes. Commit first, then stamp.
- A file outside the boundary. The refusal prints the `rusu boundary set --include` command that widens it. Nothing is covered, not even the files inside the boundary.
- A path inside `_rusu/`. Coverage points at the work of the project, never at its plans, manuals or conventions.
- A path that does not exist, or one holding no file git knows.
- A `coverage.json` holding a key for a plan `.md` file that is gone. The refusal prints the `rusu coverage remove` command that drops the key.
- A plan `.md` file that is missing, sits outside `_rusu/plans/`, or is a `README.md`.

### `rusu coverage remove <plan.md> [<path...>]`

It drops the named paths from the plan's coverage. This is the only way a file leaves a plan. With no paths, it drops the whole key of a plan `.md` file that is deleted.

It refuses these.

- A path that covers nothing under that plan.
- A deleted plan named with paths, or a present plan named without them.
- A plan that is gone and has no coverage.

### `rusu boundary set [flags]`

```
--include <path>          add a file or directory to the boundary
--exclude <path>          carve a subtree back out
--remove-include <path>   drop an include by its stored path
--remove-exclude <path>   drop an exclude by its stored path
```

Each flag repeats. It refuses an exclude that falls under no include, a removal of a path that is not stored, and a path inside `_rusu/`.

An agent runs it only when `rusu coverage add` refuses a file outside the boundary and prints the command. Setting the boundary up front is an optional step for the person starting the project.

An exclude takes effect on the next detector run. The excluded file is skipped and keeps its stamp, so removing the exclude flags it again from where it stood.

### `rusu drift check [<folder>] [--verbose]`

It runs the detector and refreshes `_rusu/plans/DRIFT.md`. The file is written when there is drift and deleted when there is none. It always prints a one-line result, and exits non-zero when it found drift. `--verbose` also prints the findings.

A folder of the plan tree narrows the printed result and the exit code to the plans under it. The report file still covers the whole tree.

### `rusu plans find <term...> [--under <folder>] [--limit N]`

It searches coverage for plans whose covered file paths contain a term, and ranks them by overlap. It is read-only.

### `rusu hooks install`

It writes the two git hooks into the clone. [git/WORKFLOW.md](git/WORKFLOW.md) says when to run it.

### `rusu hooks check`

It compares the hooks of Rusu in the clone with the hooks the binary carries. A hook that differs is named, with `rusu hooks install` as the fix. The pre-commit hook runs it first, so a commit is aborted while a hook of the clone is stale.

## The detector

The detector reads and reports. It writes only `DRIFT.md`. It applies the boundary as it stands at run time. For each file it asks whether the file exists at `HEAD` and whether it has commits after its stamp. It never reads a diff and never judges how large a change is. That judgement is the agent's.

- **changed.** A covered file exists and has commits after its stamp. The finding carries those commits, each with the number of files it touched.
- **removed.** A covered file is gone at `HEAD`. Existence is checked first, so a vanished file is never also changed. The finding carries the path's history up to its disappearance, with any rename shown.
- **lost stamp.** A stamp names no commit in the repository, as happens after history is rewritten or in a shallow clone. The finding carries the stamp and no commits, because nothing is known about the file since the plan was last checked.
- **uncovered.** A file inside the boundary that no plan covers, with the commit that introduced it.

A renamed file is a removed finding at the old path and an uncovered one at the new path. Joining the two is the agent's inference, and the shared commit makes it possible. A file created and deleted again after the stamp produces no finding.

## The `DRIFT.md` format

```markdown
## files/readonly/ingest.md

- changed services/api/ingest/reader.py
  7f3e1a2 (1 file) "fix chunk ordering"
  9c4d8b0 (12 files) "rename Block to Node"
- removed services/api/ingest/old_router.py
  e1f2a3b (3 files) "edit routing table"
  b4c5d6e rename -> services/api/ingest/router.py

## Uncovered

- services/api/ingest/router.py
  b4c5d6e (born) "rename Block to Node"
```

One block per flagged plan, then the uncovered files. A file covered by several plans appears under each.

## The hooks

Hooks are local to a clone and are not committed. The binary carries them, and `rusu hooks install` writes them into the clone's hooks folder. It replaces a hook that carries this system's marker and refuses to replace one that does not.

**The post-commit hook runs the detector after every commit.** It runs in the background and never blocks or fails a commit. It catches a person's commits as well as an agent's. So a `DRIFT.md` is expected between a code commit and the stamp that clears it.

**The pre-commit hook runs the project's staged-file rules.** The rules are the `[[staged]]` entries of `_rusu/project.toml`.

```toml
[[staged]]
name = "format python"
under = "backend"
files = '*.py'
run = ["uv", "run", "--project", "backend", "ruff", "format", "--"]
```

`files` is a glob matched against each staged path. A glob without a slash is matched against the file name, and a glob with a slash against the path from the repository root. `*` matches any run of characters inside one path segment, `**` matches any run of characters, slashes included, and `?` matches one character that is not a slash. Every other character matches itself. `under` limits the rule to one folder and is optional. `run` is the command, and it receives the matching staged paths as arguments. Every rule runs from the repository root, whatever `under` says, so the command names the project it runs in. The rules run in the order written. A rule that fails aborts the commit. The hook re-stages the files a rule rewrote.

Formatting at commit time keeps formatting out of drift. The committed content is always formatted, so a later format run changes no covered file.

**The pre-commit hook also guards the index.** Git holds no lock on the index while a hook runs, so another process can stage a path mid-commit. The hook records the index on entry and compares it on exit. When anything changed that the hook did not change itself, it aborts the commit and leaves the index as it stands. The author commits their paths again.
