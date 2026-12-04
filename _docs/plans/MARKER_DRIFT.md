# Repairing markers and cursors

A parent's view of a child can disagree with the child. This manual repairs that. Plans disagreeing with code is a different matter, handled in [CODE_DRIFT.md](CODE_DRIFT.md).

## What the disagreement is

- A **status marker** in a parent's Plans list differs from the child's real status. The parent shows `[~]` for a child that is done, or `[x]` for one still in progress or blocked.
- A **cursor** in a parent names the wrong children. It points into a finished child, or leaves out one that is active.

## The edges are the truth

Detail lives in one place, which is the plan that holds the real next action, at the edge of the tree. A parent only restates a child's status as a marker and a cursor. So repair runs in one direction: start at the edges and move upward.

1. **Establish the truth at the edge.** For each plan that may be wrong, read its own steps and cursor, and the code its coverage names when needed. Correct it so it states where it really stands.
2. **Walk upward, one parent at a time.** Set the parent's marker for the child to the child's status. Set the parent's cursor to name the children that are really in progress. Copy none of the child's detail upward.
3. **Stop at the first parent that is unaffected.** A change travels only as far as a marker changes.
4. **Repeat to the root,** fanning out wherever more than one child changed.

A parent is never edited to match a child that has not been checked. A child is never changed to match what its parent claimed, because that makes the error permanent.

## Running a sweep

Walk from the root down to the deepest plans. At each plan, compare every marker and the cursor against the status of the child it names. Collect every mismatch. Repair the deepest plans first, so each upward step lands on a child that is already correct.

When one known contradiction brought you here, skip the sweep. Start at that child and walk upward.

## When you are done

Every marker and cursor agrees with the child it names, up to the root. A cold read from the root descends into the children that are really in progress.

A plainly forgotten marker is yours to fix. A disagreement where it is unclear which side is right, or where settling it is a real decision, is raised in the plan's `QUESTIONS.md`, as [QUESTIONS_FILE.md](QUESTIONS_FILE.md) describes.
