# Closing out a session

[INSTRUCTIONS.md](INSTRUCTIONS.md) lists the steps of ending a session. This manual holds the commands for the commits and the stamp.

## Commit by named path

```
git commit -m '<message>' -- <path...>
```

Naming the paths commits those paths and nothing else. A new file is not yet known to git, so it gets a `git add <path>` first and is then committed by the same named-path command.

The commit runs the pre-commit hook. The hook runs the project's staged-file rules over the committed files, such as a formatter, and re-stages what a rule rewrote. A rule that fails aborts the commit. Fix what it names and commit again.

The hook also aborts when another process changed the index while it ran. Nothing is lost. Commit your own paths again.

## Stamp coverage last

This step applies when the plan describes code. Run the scripts from `_scripts/`.

```
uv run add_to_coverage <plan.md> <path...>        cover these files under this plan, or stamp them again after a review
uv run remove_from_coverage <plan.md> <path...>   drop these files from this plan
```

`<path...>` is one or more files or folders. A folder stands for every tracked file under it. Paths are relative to the repository root and resolve the same from any directory.

The stamp records `HEAD`. So the code and prose are committed first, and a file with uncommitted changes cannot be stamped.

Each refusal names the offending paths and states the fix.

- **An untracked file or a file with uncommitted changes.** Commit it, then stamp.
- **A file outside the boundary.** The error prints the exact `set_boundary --include` command that widens the boundary. Run it and retry. This is the only time an agent touches the boundary.
- **A coverage key for a plan `.md` file that is gone.** The error prints the `remove_from_coverage <plan.md>` command that drops the key.

On success the script prints the repository root and the commit command for the `coverage.json` it wrote. Run that command from that root. It names its path, so it commits the stamp and nothing else.

## Commit the drift report

`_plans/DRIFT.md` is tracked by git, so everyone sees what is out of sync. The post-commit hook refreshes it in the background after every commit. To refresh it at once and see the result, run this from `_scripts/`.

```
uv run run_coverage
```

When `git status` then shows `_plans/DRIFT.md` as new, changed or deleted, commit it.

```
git add _plans/DRIFT.md
git commit -m 'Refresh the drift report' -- _plans/DRIFT.md
```

After your stamp, the report holds no finding for the files you worked. A finding that remains for them means the stamp missed a file.

## Push

Push each commit as [git/WORKFLOW.md](git/WORKFLOW.md) describes.

## A sandboxed shell

`uv` writes to a cache folder in the home directory. A sandboxed shell that cannot write there makes every script fail with `Failed to initialize cache`. The pre-commit hook calls `uv` too, so a sandboxed commit fails in the hook with the same message. The message reads like a broken script, and it is not one. Run the scripts and the commits outside the sandbox.
