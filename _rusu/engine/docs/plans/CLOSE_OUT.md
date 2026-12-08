# Closing out a session

[INSTRUCTIONS.md](INSTRUCTIONS.md) lists the steps of ending a session. This manual holds the commands for the commits and the stamp.

## Run the checks

Run the check for every area the change reaches, as [PROJECT.md](../../../conventions/PROJECT.md) names them. That includes every place that reads what changed, and not only the place that defines it.

## Commit by named path

```
git commit -m '<message>' -- <path...>
```

Naming the paths commits those paths and nothing else. A new file is not yet known to git, so it gets a `git add <path>` first and is then committed by the same named-path command.

The commit runs the pre-commit hook. The hook runs the project's staged-file rules over the committed files, such as a formatter, and re-stages what a rule rewrote. A rule that fails aborts the commit. Fix what it names and commit again.

The hook also aborts when another process changed the index while it ran. Nothing is lost. Commit your own paths again.

## Stamp coverage last

This step applies when the plan describes code. Run the scripts from `_rusu/engine/scripts/`.

```
uv run add_to_coverage <plan.md> <path...>        cover these files under this plan, or stamp them again after a review
uv run remove_from_coverage <plan.md> <path...>   drop these files from this plan
```

`<path...>` is one or more files or folders. A folder stands for every tracked file under it. Paths are relative to the repository root and resolve the same from any directory.

A file may be covered by more than one plan. `uv run find_plans <path>` lists the plans that cover a changed file. Stamp the file under each plan whose prose you checked against the change.

The stamp records `HEAD`. So the code and prose are committed first, and a file with uncommitted changes cannot be stamped.

Each refusal names the offending paths and states the fix.

- **An untracked file or a file with uncommitted changes.** Commit it, then stamp.
- **A file outside the boundary.** The error prints the exact `set_boundary --include` command that widens the boundary. Run it and retry. This is the only time an agent touches the boundary.
- **A coverage key for a plan `.md` file that is gone.** The error prints the `remove_from_coverage <plan.md>` command that drops the key.

On success the script prints the repository root and the commands that commit the `coverage.json` it wrote. Run them from that root. They name the path, so they commit the stamp and nothing else.

## Confirm no drift remains

```
uv run run_coverage --verbose
```

Any drift the report holds is yours to clear, following [drift/CODE.md](drift/CODE.md). That includes drift in files you never touched, because every agent cleans up after the others. Read the plan against the code before stamping, and never stamp blindly.

## Push

Push when [PROJECT.md](../../../conventions/PROJECT.md) says the project pushes, to the remote it names. A project with no remote does not push.

## A sandboxed shell

`uv` writes to a cache folder in the home directory. A sandboxed shell that cannot write there makes every script fail with `Failed to initialize cache`. The pre-commit hook calls `uv` too, so a sandboxed commit fails in the hook with the same message. The message reads like a broken script, and it is not one. Run the scripts and the commits outside the sandbox.
