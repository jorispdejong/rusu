# Closing out a session

[INSTRUCTIONS.md](INSTRUCTIONS.md) lists the steps of ending a session. This manual holds the commands for the commits and the stamp.

## Commit by named path

```
git commit -m '<message>' -- <path...>
```

Naming the paths commits those paths and nothing else. A new file is not yet known to git, so it gets a `git add <path>` first and is then committed by the same named-path command.

A project can have a pre-commit hook of its own, such as one that runs a formatter. When that hook aborts the commit, fix what it names and commit again.

## Stamp coverage last

This step applies when the plan describes code. The commands run from any folder of the repository.

```
rusu coverage add <plan.md> <path...>      cover these files under this plan, or stamp them again after a review
rusu coverage remove <plan.md> <path...>   drop these files from this plan
```

`<path...>` is one or more files or folders. A folder stands for every tracked file under it that git does not ignore. Paths are relative to the repository root and resolve the same from any directory.

A file may be covered by more than one plan. `rusu plans find <path>` lists the plans that cover a changed file. Stamp the file under each plan whose prose you checked against the change.

The stamp records `HEAD`. So the code and prose are committed first, and a file with uncommitted changes cannot be stamped.

Each refusal names the offending paths and states the fix.

- **An untracked file or a file with uncommitted changes.** Commit it, then stamp.
- **A file outside the boundary.** The error prints the exact `rusu boundary set --include` command that widens the boundary. Run it and retry. This is the only time an agent touches the boundary.
- **A coverage key for a plan `.md` file that is gone.** The error prints the `rusu coverage remove <plan.md>` command that drops the key.

On success the command prints the repository root and the commands that commit the `coverage.json` it wrote. Run them from that root. They name the path, so they commit the stamp and nothing else.

## Confirm no drift remains

```
rusu drift check --verbose
```

Any drift the report holds is yours to clear, following [drift/CODE.md](drift/CODE.md). That includes drift in files you never touched, because every agent cleans up after the others. Read the plan against the code before stamping, and never stamp blindly.

## Push

When the work is pushed, the stamp is pushed with the commits it covers. A clone that receives the commits without their stamp reads them as drift.
