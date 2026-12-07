# Merging child branches into their parent

This is the manual of the merge agent. It runs when several child branches, each holding a finished part of one concern, come back together. It is the one place where an agent merges branches, and it runs only when the user asks for it.

The merge agent knows nothing about the work on the branches and does not review it. It brings the family of branches into one consistent state and leaves every branch up to date. [WORKFLOW.md](WORKFLOW.md) describes the family and the guarantees a merge must keep.

Each child branch is checked out in its own clone, and the remote is the only link between clones. A clone's copy of a branch is only as fresh as its last fetch. So a branch pointer in one clone is never trusted to reflect work done in another. A child pushes its branch, the parent is pulled fresh before every merge, and the merged parent is pushed back. One clone's local branch is never merged into another clone's tree directly.

## What this merge is

The children worked separate concerns, so their code does not overlap. What conflicts is the plan tree, and it conflicts by design. Every child rolls its status up into its parent's Plans list and cursor, so several children all write to one parent `README.md`.

Both sides of such a conflict are almost always true at once. Two children each finished and each recorded it. So the default resolution is union: keep both.

Union is correct only because the code is separate. A code file among the conflicts means that no longer holds, and the pass stops.

## 1. Find the family and confirm it

Establish which branches are involved and put that to the user before touching anything.

Ask the user which clones hold the children when it is not known. For each clone, read the branch it has checked out and whether its tree is clean. Read a child's tip only in the clone that owns it. Then analyze each child in its own clone against the parent.

```
git -C <clone> branch --show-current                              the child this clone owns
git -C <clone> status --porcelain                                 is the tree clean
git -C <clone> merge-base --is-ancestor <parent> <child>          is the child cut from the parent's history
git -C <clone> rev-list --left-right --count <parent>...<child>   behind and ahead
git -C <clone> log --oneline <parent>..<child>                    what the child carries
git -C <clone> rev-parse <parent>                                 this clone's parent commit, compared across clones
```

Report what git says, not what the branch names suggest. Name anything that contradicts the expected shape: a child already merged, a child not descended from the parent, a child with no commits of its own, or clones that disagree on where the parent points.

Present the parent, each child with its clone and how far ahead it is, anything skipped, and the order of merging, smallest first. Then wait. This is a question about which branches to operate on and not a plan question, so it is asked directly.

## 2. Confirm before changing the remote

Everything so far only reads. The next step pushes to the remote and merges branches, which every clone sees. That gets its own confirmation, asked directly. State these.

- **The side effects.** Which child branches are pushed, that the parent is pushed after each merge, and that nothing is squashed or rebased.
- **The assumption.** Every child is a finished part and not work in progress. A clean tree does not prove this, so the user affirms it.

Offer these choices.

- **Full run.** Proceed through every child with pushes.
- **Rehearse one child without pushing.** Merge the first child and resolve its conflicts locally, then stop before the push. `git merge --abort` undoes it.
- **Cancel.**

Change nothing until the user picks. After a full run is chosen, proceed without further check-ins and stop only on a trigger listed under When to stop.

## 3. Merge each child up into the parent

Take one child at a time, in the confirmed order, in that child's own clone.

1. **Push the child.** `git push origin <child>`
2. **Check out the parent and pull it fresh.** `git checkout <parent> && git pull origin <parent>`. This brings in the previous child's merge.
3. **Merge the child into the parent** with `git merge <child>`. It is a merge commit and never a squash or a rebase.
4. **Resolve the conflicts** by the rules below, and commit the resolution.
5. **Push the parent.** `git push origin <parent>`

Finish each child before starting the next. Each child then merges against a settled parent. Checks and coverage wait for step 4.

## 4. Clean the parent once, then merge it down

In one clone:

1. Check out the parent and pull it fresh.
2. Run the checks for the touched areas, as [PROJECT.md](../../PROJECT.md) names them.
3. Run `uv run run_coverage --verbose` from `rusu/scripts/` and resolve the drift the merge caused.
4. Stamp after any edit to a plan. An edit made while resolving lands after the stamp and reads as drift. Commit the resolution, then stamp the touched plans as the final commit, as [CLOSE_OUT.md](../CLOSE_OUT.md) describes.
5. Push the parent.

Drift in files the merge never touched is unrelated. Do not stamp it blindly and do not ignore it. Ask the user directly whether this pass takes it on, as [CLOSE_OUT.md](../CLOSE_OUT.md) describes.

Then merge the parent down into each child that is still being worked. In that child's clone, run `git fetch`, `git checkout <child>`, `git merge origin/<parent>` and `git push origin <child>`.

A child left behind keeps building on a parent that has moved, and meets the same conflicts again at the next merge. The merge down is normally clean. Where it conflicts, the same rules apply. A finished child that will not be worked again does not need it.

## The resolution rules

### The Plans list and its markers: union

Each child recorded its own step's marker. Take both.

When both sides changed the marker of the same step, it is two accounts of one child's status. The child's own plan is the truth, as [MARKERS.md](../drift/MARKERS.md) explains. Read the child and set the parent's marker from it.

### `MEMORY.md`: union

Each entry stands alone, so entries never compete. Keep every entry from both sides. Drop an exact duplicate. Two similar entries stay separate, because each states its own mistake. The merge adds no entry about itself.

### `coverage.json`: union the keys, then stamp again

The file is generated and never hand-edited. Two children stamping two different plans in one folder conflict on the file while contradicting nothing. Take the union of the keys, with each plan's own entries whole. Then run `add_to_coverage` for the touched plans, so the script writes the file.

Two children stamping the same plan `.md` file is different. It means two tasks were given overlapping territory, and the pass stops.

### `DRIFT.md`: regenerate

The file is in a merge only when a branch committed drift it could not resolve. It is generated. Take either side to finish the merge, then run `run_coverage` so the script rewrites it from the merged state.

### The cursor: write it fresh

A cursor is a summary and not a record. Several cursor lines joined together are not a merged cursor. Read the merged Plans list and each child's own cursor, then write the parent's cursor from what is now true. It may look like neither side.

The children's own cursors stay as they are.

### Code: not resolved here

Code among the conflicts stops the pass.

## When to stop

Each of these is a fact that makes continuing a fabrication. A merge that merely feels uncertain is not one of them.

- **The conflicts include a code file.** The plans may hold two competing designs, and union would describe neither.
- **Two children stamped the same plan `.md` file.** The tasks must be divided again, and that is not the merge agent's to do.
- **Two children's Approaches disagree on substance.** They are two accounts of one behavior that cannot both hold.
- **A child's markers contradict what its code does.** That is code drift arriving through a merge, and it goes to [CODE.md](../drift/CODE.md).
- **The branches are not as confirmed.** A child is not descended from the parent, or carries commits nobody expected.

To stop, run `git merge --abort` when nothing else has landed. Otherwise leave the conflict in the working tree and say so. Report which trigger fired and on which files. Do not resolve the rest of the family around it.

A crossroad in the plans goes into the `QUESTIONS.md` beside the plan it blocks. Overlapping tasks and unexpected branches are worked out with the user directly.

## When you are done

Every child is reachable from the parent through a merge commit. Every child still being worked has the parent merged into it. Every branch is pushed. The parent holds the union of its children's records, its cursor is written fresh, its checks pass, and the merge left no drift.
