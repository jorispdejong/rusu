# Code drift

`_rusu/plans/DRIFT.md` exists when code and plans are out of sync. Drift on a plan is reconciled before any other work on that plan, because nothing is built on top of unreconciled drift.

When the report is large, read [LARGE.md](LARGE.md) first. Large means dozens of plans across many unrelated concerns. Reconciling such a report file by file can miss a change that cuts across all of it.

## Reading the report

The report is grouped by plan `.md` file. Each block lists what is flagged against that one plan, so a block is reconciled by reading it top to bottom. A final `Uncovered` block lists the files no plan covers.

- **changed** means a covered file has commits after its stamp. The commits are listed, each with the number of files it touched.
- **removed** means a covered file is gone. Its history up to its disappearance is listed, with any rename shown.
- **lost stamp** means a stamp names no commit in the repository, as happens after history is rewritten or in a shallow clone. No commits are listed, because nothing is known about the file since the plan was last checked.
- **uncovered** means a file inside the boundary that no plan covers, with the commit that introduced it.

A renamed file shows as removed at its old path and uncovered at its new one. Both carry the same commit, which is how the two are matched.

## Reconciling

Read the plan and the code. Two cases remain.

- **The plan and the code agree.** The coverage is stale. Stamp the changed file again with `add_to_coverage`. A file with a lost stamp is stamped again the same way, once the whole plan has been read against the whole file. Drop a deleted file with `remove_from_coverage`. For a renamed file, drop the old path and add the new one, and first read the old path's history for edits made before the rename.
- **The plan and the code disagree.** Decide which side is wrong. Usually the code moved ahead and the plan lags. Sometimes the code regressed. Fix it, then bring the coverage in line. When it is unclear which side is right, raise it in the plan's `QUESTIONS.md`, as [files/QUESTIONS.md](../files/QUESTIONS.md) describes.

## A file no plan covers

An uncovered file cannot be left alone, because it returns in every report. It either earns a place in a plan or leaves the boundary.

- When an existing plan plainly describes it, cover it under that plan.
- When it needs a new plan or belongs under a different plan, and the place is obvious, make that change and cover the file. Place a new plan as [INTAKE.md](../INTAKE.md) describes.
- When the place is a real decision, or the file should leave the boundary, raise it in the `QUESTIONS.md` of the plan folder nearest its concern, and wait for the answer before applying it.

The same holds for a covered file whose purpose has outgrown its plan. Creating a plan, dropping a plan or moving a file between plans is yours to do when it is plainly correct, and is raised first when it is a real decision. Afterwards the coverage follows: a dropped plan's coverage is removed, and a moved file is removed from the old plan and added to the new.

A file that flags many plans on a change to one concern holds several concerns. Splitting it is code work and needs no question, as [CODE_BINDING.md](../CODE_BINDING.md) explains.

## The commands

Run these from `_rusu/_scripts/`.

```
uv run add_to_coverage <plan.md> <path...>        cover these files under this plan, or stamp them again after a review
uv run remove_from_coverage <plan.md> <path...>   drop these files from this plan
uv run remove_from_coverage <plan.md>             drop the whole coverage of a plan .md file that is deleted
```

A stamp records `HEAD`. So commit what you created or changed while reconciling before you stamp it. Each refusal names the paths and states the fix, and [CLOSE_OUT.md](../CLOSE_OUT.md) lists the common ones.

`add_to_coverage` adds and updates the paths it is given and removes nothing. After a plan is rewritten, check its earlier coverage for files that are gone, and drop each of them.

## Confirm the drift is gone

```
uv run run_coverage --verbose
```

This rewrites `_rusu/plans/DRIFT.md` from the current state. When drift remains, the file holds what is left and the command exits non-zero. When none remains, the file is deleted and the command exits zero. Naming a folder of the plan tree narrows the printed result to the plans under it.

Repeat until the plans you reconciled are clean: reconcile, commit, stamp, run the detector. Then commit the stamps as [CLOSE_OUT.md](../CLOSE_OUT.md) describes.

## Drift that stays

Drift is always resolved. When some of it cannot be resolved in the session, such as drift waiting on an answer in `QUESTIONS.md`, commit `_rusu/plans/DRIFT.md` by its path. Another clone then sees it and can resolve it. Whoever resolves it commits the removal of the file.

`DRIFT.md`, `coverage.json` and `boundary.json` are generated. A hand edit is overwritten.
