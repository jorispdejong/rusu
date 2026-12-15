# Drift

## What & why

Code changes after a plan was last checked against it, and nobody is told. An agent that arrives later reads the plan as true. Nothing mechanical can tell whether a plan is right.

Writing the stamps belongs to [coverage.md](coverage.md).

## Approach

### What drift is

Nothing mechanical can tell whether a plan is right. Git tells with certainty whether a file changed since a plan was last checked against it. So the detector does only the certain part, and every judgement is an agent's.

Each plan `.md` file is judged against its own stamp, per covered file. Two plans that cover one file reconcile at different times. The detector reports these findings.

- **Changed.** A covered file has commits that are not reachable from its stamp. The finding lists those commits.
- **Removed.** A covered file is gone at `HEAD`. Existence at `HEAD` is checked first, so a file that is gone is never reported as changed. The finding lists its commits and its rename trail.
- **Lost stamp.** A stamp names no commit in the repository, as happens after history is rewritten or in a shallow clone. Nothing is known about the file since the plan was last checked, so the finding names the stamp and lists no commits.
- **Uncovered.** A tracked file inside the boundary has no stamp under any plan. [coverage.md](coverage.md) says which files the boundary never holds. The finding names the oldest commit that touched the path.

A file under an exclude is skipped and its stamp is kept, so removing the exclude flags it again. A covered file outside every include is reported only when it is removed.

### The report

`rusu drift check` judges the whole tree and refreshes `_rusu/plans/DRIFT.md`. The file is written when there is drift and deleted when there is none. It groups the findings per plan, lists the uncovered files last, and opens with a pointer to the manual that reconciles it.

With a folder inside the tree as its argument, the command still refreshes the one report for the whole tree. It narrows its printed result and its exit code to the plans under that folder. The command prints one line. When it finds drift in its scope it returns that line as findings, so it exits with one. `--verbose` also prints the findings in its scope, when there are any. A folder that is absent or outside the plan tree is refused, and so is a second folder.

The report is written to a sibling temporary file and moved into place. It is not ignored by git, because drift that waits on an answer is committed with it, as [reconciling.md](reconciling.md) states.

### Reading history

Starting a process is the dominant cost on Windows, so the whole history is read in a fixed number of git calls however many stamps exist.

- **One shared read serves every stamp.** The best common ancestor of all stamped commits bounds one log read up to `HEAD`. A commit belongs to a stamp's window when it is not reachable from that stamp. Reachability comes from one read of the commit graph of the same range.
- **A stamp that names no commit gets no history read.** It is set aside before the common ancestor is computed, because one unknown commit makes that computation fail for all of them.
- **A stamp outside the shared range gets a history read of its own.** This holds for a stamp that is not an ancestor of `HEAD`.
- **Commits per path are read with rename detection off.** A rename then shows as a delete on the old name and an add on the new one. Each path is given exactly the commits that touched that name, and a rename counts as one file in its commit's total.
- **The rename trail is read with rename detection on, and only when a removed file asks for it.** A rename made by a commit outside the stamp's window belongs to an earlier life of the path and stays out of the trail.

### The post-commit hook

The post-commit hook runs `rusu drift check` from the repository root after every commit. It is detached, with its input and output closed, so the commit returns at once and the scan can neither hold it open nor fail it. It runs only when the repository holds `_rusu/plans/`. When `rusu` is not on the path, the hook says that drift is not checked, and the commit stands. It drops `GIT_DIR` and `GIT_WORK_TREE` first, so the scan answers for the repository of the commit. Before the scan it runs `rusu hooks check` and prints what that finds, as [git/hooks.md](git/hooks.md) holds, and the commit stands either way.

The binary carries the source of the hook, and [git/hooks.md](git/hooks.md) owns how it is installed.
