# The cleanup run

A cleanup run is an unattended agent that cleans one area of the plan tree and its code, slice by slice. It marks each slice it settles and goes on until the area is clean. A run that stops early is resumed by the next one, because the marks are its memory. [CODE.md](CODE.md) describes a one-off campaign with its own folder and ledger. A run is the recurring form and needs neither. The prompt that starts a run says the user is away, so every question of the run is raised.

What to fix lives elsewhere. [plan/](plan/README.md) owns the plan docs. [CODE.md](CODE.md) steps 1 to 3 own the code and the reconcile. [INSTRUCTIONS.md](../INSTRUCTIONS.md) owns the rules of the system. Read all of them before the first slice. This manual adds only the mechanics of a run.

## The slice

A slice is one plan folder. It holds the folder's own `.md` files and every code file its `coverage.json` names. A folder with no `coverage.json` is a docs-only slice.

The slice is the unit of picking and marking. The unit of editing can be larger, because a real fix often spans slices. Edit where the fix lives, inside the picked area. Then close every slice you changed. A slice you changed and did not finish stays unmarked, so the next run picks it up.

## The ledger

The cleanup ledger is `_rusu/plans/cleanup.json`. It is keyed by each folder's path inside `_rusu/plans/`, and only `rusu cleanup mark` writes it.

An entry carries one of these verdicts.

- **`cleaned`** means the slice was cleaned. **`no-cleanup-needed`** means it was inspected and is fine as it is. Both expire by themselves. A commit to a file of the slice after its entry makes the slice stale, and a stale slice can be picked again.
- **`deferred`** means the user decided this folder and everything beneath it stays uncleaned for now. It carries a note. A deferral hides every change in its subtree until the user lifts it.

The ledger describes the current tree only. An entry whose folder no longer exists is pruned on the next write. A merged or renamed folder is a new surface, so it reads as never cleaned. Each entry records the files it settled, so any commit to them expires it, including a deletion.

A note holds what cleaning the slice surfaced that the plans and the code do not say. Most slices have nothing of that kind, and their mark carries no note. The typical note records a decision agreed with the user that the tree does not explain, such as a directory structure that looks wrong and is kept on purpose. A note describes the slice as it stands, in the register of `MEMORY.md`. What a reader can get from the plans, the code, the questions or a commit message stays out.


## The commands

```
rusu cleanup status [--under <folder>] [--verbose]   the cleanup state of every slice (read-only)
rusu cleanup status --pick                           the chosen area and its ordered work list
rusu cleanup status --under <folder> --pick          a directed run: the named folder is the area
rusu cleanup mark <plan-folder> [--note "..."]       record the slice cleaned, stamped at HEAD
rusu cleanup mark <plan-folder> --no-cleanup         record the slice inspected and fine as it is
rusu cleanup mark <plan-folder> --defer --note "why this subtree is not cleaned"
rusu cleanup mark <plan-folder> --undefer            lift a deferral, at the folder it was set on
rusu cleanup mark <plan-folder> --reopen             withdraw a premature verdict
rusu cleanup lint <plan-folder>                      the mechanical floor of a slice
```

`rusu cleanup status --pick` chooses the area with the most dirty slices. An area is a top-level folder of `_rusu/plans/`. It prints the area's work list with children before parents. The order is stable, so the next run resumes the list where this one stopped. The root folder's own slice belongs to no area, and `--pick` offers it once every area is clean.

`rusu cleanup mark` refuses a slice while any of these holds: a slice file is uncommitted, coverage names a deleted file, a covered file changed after its stamp, a slice doc has a broken link, or a deferral covers the slice. So the command enforces the close-out order below. `--defer` and `--undefer` apply the user's decision, and a run uses them only when the user asks.

`rusu cleanup lint` reports broken links and names the docs assert that match nothing in the code. It is a floor. It cannot see a false claim about a name that still exists.

## The run

### Setup

A run commits where the project's work is committed.

- **When the project works on the base branch,** the run commits there.
- **When the project works on task branches,** the run has a branch of its own. An unmerged branch of an earlier run holds that run's ledger writes, so continue on it. A second cleanup branch would clean the same slices again and conflict on the ledger. With no such branch, and in a project where only the user opens one, stop, and ask for the branch in the report. Without a branch the run can commit nothing, so not even a raised question would reach the user.

When `_rusu/plans/DRIFT.md` exists, the reconcile step clears its entries for the files of the current slice. The rest waits for its own slices.

A run keeps no campaign folder and no campaign ledger. Where [CODE.md](CODE.md) records something in its ledger, the run records it in the report, in a raised question when it is a suspicion, or in the mark's note when it meets the note rule above.

### Pick

`rusu cleanup status --pick` prints the run's work list. When the request names a folder, pass it: `rusu cleanup status --under _rusu/plans/agent/skills --pick`. That folder is then the whole area, with its own slice last.

Work the list from top to bottom and stay inside the picked area. One area per run keeps the run from colliding with other work in flight.

### Answered questions

Before the first slice, list the answered questions of the area with `rusu questions list --answered --under <folder>`, where the folder is the area. Act on each one before you clean, as the agent manual says. Leave a question under a deferred folder as it is, because a deferral hides everything in its subtree. An answered reshape inside the picked area is the run's to carry out. A consolidation that spans areas becomes its own plan.

### Per slice

1. **Read** the slice's docs and covered code, the ancestors' READMEs, the slice's supporting docs, and each relevant rule and convention in [PROJECT.md](../../../PROJECT.md). Read the slice's `MEMORY.md` before touching anything.
2. **Code pass.** [CODE.md](CODE.md) step 1.
3. **Reconcile.** [CODE.md](CODE.md) step 2, claim by claim. Run `rusu cleanup lint <folder>` and clear each finding. A broken link is fixed. A name the code no longer contains is drift to true up. A comment or docstring in a covered file goes, and its content moves to the plan. No command reports one, so it is found by reading the code. A docstring a framework requires to function stays, such as the description a model reads to call a tool. Each claim is still read against the code. A covered file that is gone loses its coverage here. A plan whose code is gone entirely is retired.
4. **Doc pass.** [plan/](plan/README.md), every phase, over the slice's own docs. The slice also owns two edits to its direct parent: moving a shared rule up into the parent's README, and fixing the parent's marker and cursor for this child. These are the only edits that reach above the picked area. Anything else above it is raised.
5. **Structure.** [CODE.md](CODE.md) step 3. It compares the plan tree with the code tree. Coverage tracks files, so a plan folder whose code folder was reshaped away still reads healthy, and only this step sees it. "Structure fine" is a real verdict and needs no note. A structure that looks wrong and stays by agreement with the user goes on the mark's note.
6. **Verify** with the project's check for the touched area. Run it once before the first edit to that area, as a baseline. The bar is that your diff adds no failures. A failure that was already there stays, and the report names it, because fixing it would change behavior. When the check cannot run in this environment, record that as the baseline and say so in the report. A run installs no toolchains.
7. **Close,** in the order `rusu cleanup mark` enforces.
    1. Commit the code and prose, with `_rusu/questions.json` when the slice raised a question.
    2. Stamp coverage again for every covered file whose stamp is stale, and commit the `coverage.json`. A file covered by several plans is stamped under each, after checking that plan's claims about the file.
    3. Run `rusu cleanup mark` on the folder, and commit the ledger with the lines the command prints. That is the slice's final commit.

Truing coverage is the run's work: adding a covering plan whose prose already states the file's contract, or dropping a deleted file's entry. Giving an uncovered file its first home is a reshape.

A slice with nothing to fix closes with `rusu cleanup mark --no-cleanup`. Inspecting and settling is real work, so it is recorded. Any edit at all makes the verdict `cleaned`.

### Questions

A question blocks its step, and not the slice or the run. A crossroad the run cannot settle is raised as a question about the slice, with the step set to `[!]`. Finish what the question does not block, close the slice, and move on. The run guesses nothing.

Cleaning around an open question and marking the slice is correct here. The next run reads the answer before its first slice and acts on it.

When the question blocks no open step, its id goes into the plan's Open threads.

A suspicion about another slice is a question too. It is raised as a question about the slice being cleaned, names the slice it is about, and asks whether it is worth pursuing. It may be half-formed, because several suspicions together are the raw material of the next structural finding.

A reshape that spans several slices is raised once, as a question about the nearest ancestor inside the area that contains every slice it touches.

## Rules that hold throughout

- **Every edit preserves behavior.** A bug is raised with a reproduction.
- **A reshape is confirmed first, unless it is plainly correct.** Splitting, merging, moving or retiring a plan, and homing uncovered code, are raised as a question when they are a real decision. When in doubt, raise it.
- **Generated files are written by commands only.** These are `coverage.json`, `boundary.json`, `DRIFT.md` and `cleanup.json`.

## When to stop

The run goes on until one of these holds, however many slices the area has.

- **The list is done.** The picked area has no dirty slices left, and `rusu cleanup status --pick` confirms it.
- **The system is in the way.** A command fails, manuals contradict each other, or the same friction keeps returning. Stop and report it.

The run stops at a slice boundary, with every started slice closed or its question raised. A long list is no reason to clean a slice less thoroughly. A mark says "settled", so a premature mark hides the leftovers from every later run.

## The report

The run ends with a report. It lists the slices closed with their verdicts, the questions raised and where, and anything skipped and why.
