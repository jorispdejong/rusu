# The cleanup run

A cleanup run is an unattended agent that cleans one area of the plan tree and its code, slice by slice. It marks each slice it settles and stops at a budget. The next run resumes where the last one stopped, because the marks are its memory. [CODE.md](CODE.md) describes a one-off campaign with its own folder and ledger. A run is the recurring form and needs neither.

What to fix lives elsewhere. [plan/](plan/README.md) owns the plan docs. [CODE.md](CODE.md) steps 1 to 3 own the code and the reconcile. [INSTRUCTIONS.md](../INSTRUCTIONS.md) owns the rules of the system. Read all of them before the first slice. This manual adds only the mechanics of a run.

## The slice

A slice is one plan folder. It holds the folder's own `.md` files and every code file its `coverage.json` names. A folder with no `coverage.json` is a docs-only slice.

The slice is the unit of picking and marking. The unit of editing can be larger, because a real fix often spans slices. Edit where the fix lives, inside the picked area. Then close every slice you changed. A slice you changed and did not finish stays unmarked, so the next run picks it up.

## The ledger

The cleanup ledger is `rusu/plans/cleanup.json`. It is keyed by each folder's path inside `rusu/plans/`, and only `mark_cleaned` writes it.

An entry carries one of these verdicts.

- **`cleaned`** means the slice was cleaned. **`no-cleanup-needed`** means it was inspected and is fine as it is. Both expire by themselves. A commit to a file of the slice after its entry makes the slice stale, and a stale slice can be picked again.
- **`deferred`** means the user decided this folder and everything beneath it stays uncleaned for now. It carries a note. A deferral hides every change in its subtree, including answered questions, until the user lifts it.

The ledger describes the current tree only. An entry whose folder no longer exists is pruned on the next write. A merged or renamed folder is a new surface, so it reads as never cleaned. Each entry records the files it settled, so any commit to them expires it, including a deletion.

A note holds what cleaning the slice surfaced that the plans and the code do not say. Most slices have nothing of that kind, and their mark carries no note. The typical note records a decision agreed with the user that the tree does not explain, such as a directory structure that looks wrong and is kept on purpose. A note describes the slice as it stands, in the register of `MEMORY.md`. What a reader can get from the plans, the code, `QUESTIONS.md` or a commit message stays out.

Answered questions reach the next run through the ledger. The user's answer is a commit to the slice's `QUESTIONS.md`, so the slice goes stale and the next run picks it up. On entering a stale slice, read its `QUESTIONS.md` first and act on each answered question before cleaning around it. An answered reshape inside the picked area is the run's to carry out. A consolidation that spans areas becomes its own plan.

## The scripts

Run these from `rusu/scripts/`.

```
uv run cleanup_status [--under <folder>] [--verbose]   the cleanup state of every slice (read-only)
uv run cleanup_status --pick                           the chosen area and its ordered work list
uv run cleanup_status --under <folder> --pick          a directed run: the named folder is the area
uv run mark_cleaned <plan-folder> [--note "..."]       record the slice cleaned, stamped at HEAD
uv run mark_cleaned <plan-folder> --no-cleanup         record the slice inspected and fine as it is
uv run mark_cleaned <plan-folder> --defer --note "why this subtree is not cleaned"
uv run mark_cleaned <plan-folder> --undefer            lift a deferral, at the folder it was set on
uv run mark_cleaned <plan-folder> --reopen             withdraw a premature verdict
uv run doc_lint <plan-folder>                          the mechanical floor of a slice
```

`cleanup_status --pick` chooses the area with the most dirty slices. An area is a top-level folder of `rusu/plans/`. It prints the area's work list with children before parents. The order is stable, so the next run resumes the list where this one stopped. The root folder's own slice belongs to no area, and `--pick` offers it once every area is clean.

`mark_cleaned` refuses a slice while any of these holds: a slice file is uncommitted, coverage names a deleted file, a covered file changed after its stamp, a slice doc has a broken link, or a deferral covers the slice. So the script enforces the close-out order below. `--defer` and `--undefer` apply the user's decision, and a run uses them only when the user asks.

`doc_lint` reports broken links, names the docs assert that match nothing in the code, and comments or docstrings in covered Python files. It reports every docstring, including one a framework requires. It is a floor. It cannot see a false claim about a name that still exists.

## The run

### Setup

A run works on a `cleanup/*` branch off the base branch that [PROJECT.md](../../PROJECT.md) names. Until the user merges it, that branch holds the ledger writes of earlier runs.

- **On an unmerged `cleanup/*` branch:** continue on it.
- **On the base branch:** check `git branch --list 'cleanup/*'` first. An unmerged cleanup branch holds the last run's ledger, so switch to it and continue. Two branches would clean the same slices and conflict on the ledger. With no cleanup branch, [PROJECT.md](../../PROJECT.md) says who opens one. When an agent may, bring the base branch up to date and branch `cleanup/<area>-<date>`. When only the user may, stop and ask the user directly to open a `cleanup/*` branch.
- **On any other branch:** someone's task is in flight in this clone. Stop and report.

When `rusu/plans/DRIFT.md` exists, the reconcile step clears its entries for the files of the current slice. The rest waits for its own slices.

A run keeps no campaign folder and no campaign ledger. Where [CODE.md](CODE.md) records something in its ledger, the run records it in the report, in `QUESTIONS.md` when it is a suspicion, or in the mark's note when it meets the note rule above.

### Pick

`uv run cleanup_status --pick` prints the run's work list. When the request names a folder, pass it: `uv run cleanup_status --under rusu/plans/agent/skills --pick`. That folder is then the whole area, with its own slice last. The branch is named after it, with slashes as dashes.

Work the list from top to bottom and stay inside the picked area. One area per run keeps a cleanup branch from colliding with other work in flight.

### Per slice

1. **Read** the slice's docs and covered code, the ancestors' READMEs, and each supporting doc whose trigger matches. Read the slice's `MEMORY.md` before touching anything.
2. **Code pass.** [CODE.md](CODE.md) step 1.
3. **Reconcile.** [CODE.md](CODE.md) step 2, claim by claim. Run `uv run doc_lint <folder>` and clear each finding. A broken link is fixed. A name the code no longer contains is drift to true up. A comment or docstring in a covered file goes, and its content moves to the plan. A docstring a framework requires to function stays, such as the description a model reads to call a tool. `doc_lint` reports it all the same, and that finding is left. Each claim is still read against the code. A covered file that is gone loses its coverage here. A plan whose code is gone entirely is retired.
4. **Doc pass.** [plan/](plan/README.md), every phase, over the slice's own docs. The slice also owns two edits to its direct parent: moving a shared rule up into the parent's README, and fixing the parent's marker and cursor for this child. These are the only edits that reach above the picked area. Anything else above it is raised.
5. **Structure.** [CODE.md](CODE.md) step 3. It compares the plan tree with the code tree. Coverage tracks files, so a plan folder whose code folder was reshaped away still reads healthy, and only this step sees it. "Structure fine" is a real verdict and needs no note. A structure that looks wrong and stays by agreement with the user goes on the mark's note.
6. **Verify** with the check for the touched area, as [PROJECT.md](../../PROJECT.md) names it. Run it once before the first edit to that area, as a baseline. The bar is that your diff adds no failures. A failure that was already there stays, and the report names it, because fixing it would change behavior. When the check cannot run in this environment, record that as the baseline and say so in the report. A run installs no toolchains.
7. **Close,** in the order `mark_cleaned` enforces.
    1. Commit the code and prose.
    2. Stamp coverage again for every covered file whose stamp is stale, and commit the `coverage.json`. A file covered by several plans is stamped under each, after checking that plan's claims about the file.
    3. Run `mark_cleaned` on the folder, and commit the ledger with the lines the script prints. That is the slice's final commit.

Truing coverage is the run's work: adding a covering plan whose prose already states the file's contract, or dropping a deleted file's entry. Giving an uncovered file its first home is a reshape.

A slice with nothing to fix closes with `mark_cleaned --no-cleanup`. Inspecting and settling is real work, so it is recorded. Any edit at all makes the verdict `cleaned`.

### Questions

A question blocks its step, and not the slice or the run. A crossroad the run cannot settle goes into the slice's own `QUESTIONS.md`, with the step set to `[!]`. Finish what the question does not block, close the slice, and move on. The run asks nothing directly and guesses nothing.

Cleaning around an open question and marking the slice is correct here. The answer makes the slice stale, and the next run acts on it.

When the question blocks no open step, the pointer to `QUESTIONS.md` goes into the plan's Open threads.

A suspicion about another slice is a question too. It goes into the `QUESTIONS.md` of the slice being cleaned, names the slice it is about, and asks whether it is worth pursuing. It may be half-formed, because several suspicions together are the raw material of the next structural finding.

A reshape that spans several slices is raised once, in the `QUESTIONS.md` of the nearest ancestor inside the area that contains every slice it touches.

## Rules that hold throughout

- **Every edit preserves behavior.** A bug is raised with a reproduction.
- **A reshape is confirmed first, unless it is plainly correct.** Splitting, merging, moving or retiring a plan, and homing uncovered code, go through `QUESTIONS.md` when they are a real decision. When in doubt, ask there.
- **Every commit is pushed, and the pull request belongs to the user,** as [INSTRUCTIONS.md](../INSTRUCTIONS.md) states under Working with git.
- **Generated files are written by scripts only.** These are `coverage.json`, `boundary.json`, `DRIFT.md` and `cleanup.json`.

## When to stop

The run stops at a slice boundary, with every started slice closed or its question raised. It stops at whichever of these comes first.

- **The budget is spent.** The default budget is five closed slices. A slice counts double when it has forty or more covered files, or when its docs describe an older generation of the code. Close fewer slices properly in preference to more slices shallowly. A mark says "settled", so a premature mark hides the leftovers from every later run.
- **The list is done.** The picked area has no dirty slices left, and `cleanup_status --pick` confirms it.
- **The system is in the way.** A script fails, manuals contradict each other, or the same friction keeps returning. Stop and report it.

## The report

The run ends with a report. It lists the slices closed with their verdicts, the questions raised and where, and anything skipped and why.
