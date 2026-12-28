# A plan

## What & why

The page Plan folders shows that plans split into a tree beside the code. Its reader does not yet know what one plan holds, how the tree shows where the work stands, or how a plan changes over its life.

This plan holds the page below Plan folders, at `/for-humans/what-a-project-holds/plan-folders/a-plan`, from `content/80-for-humans/01-what-a-project-holds/02-plan-folders/01-a-plan.md`. The page explains the manual `engine/docs/recursive-planning/INSTRUCTIONS.md`, under What a plan is, The `README.md`, The plan `.md` file, The lifecycle of a plan and step 1 of Ending a session.

What lies beyond the page is held by these plans.

- How a plan is written is held by [what-is-true-now.md](../../maintaining-it/keeping-the-plans-true/what-is-true-now.md).
- Memory is held by [the-memory.md](../../maintaining-it/keeping-the-plans-true/the-memory.md).
- Questions are held by [communication-with-the-user.md](../../maintaining-it/communication-with-the-user.md).
- Coverage is held by [drift.md](../../maintaining-it/keeping-the-plans-true/drift.md).

## Approach

The page shows one plan of the example up close. Its reader knows the terms of the page Plan folders: a plan, the tree of plans, a plan folder, a plan file, the root `README.md`, the code that follows the split, and agents that arrive knowing nothing.

The figures live in `src/visual/pages/for-humans/what-a-project-holds/plan-folders/a-plan/`. They share one scene. It draws one project that holds the tree in its outline and the code of the example. So every figure stands on the same example. Where the tree is marked, sign-in is done, and account, the website, payments, refunds and the root are in progress.

Each figure stands under a heading of its own and goes one step deeper than the one before. Every figure starts from the tree of plans of the example, in its dotted outline beside the code, inside the project. The first figure opens `payments/` as a folder beside the tree. The figures after it start with that folder open, holding `README.md`, `MEMORY.md` and `refunds.md`. Something acts at each step of a figure, such as a row that pops, a line that is typed or a marker that flips. At rest agent after agent walks the route of the figure again.

The box of the project stands around everything a figure draws. Inside it the wide composition sets the tree, the folder and the code side by side, with the code on the right. The phone composition stacks them in that order. The figures hide their narrated line. They name nothing a later page brings in, such as the timeless present, memory entries, questions, commits, coverage, the stamp or drift.

### What a plan folder holds

`payments/` opens as an empty folder beside the tree. The plan of payments pops with it, joined to the folder by a flow. Then the folder fills one row at a time.

1. `README.md` comes first, with the note "entry point".
2. `MEMORY.md` follows, drawn as a file only.
3. `refunds.md` comes last, under the label "child plans", and refunds pops in the tree with it.

`coverage.json` and `_docs/` are left out, because later pages bring them in. The tree stays unmarked, because the markers come in the next figure. At rest an agent reads `README.md`, then `refunds.md`, and refunds pings in the tree.

**New:** the README as the entry point of a folder, `MEMORY.md` as a file, a child plan.

### The README

`README.md` is a sheet in the folder, with `MEMORY.md` and `refunds.md` as rows under it. Its sections fill in one at a time.

1. **What & why** is noted "the problem". It is one of the two parts of Intent, and the word Intent itself is left to the prose.
2. **Approach** is the other part of Intent. `TBD` is typed in beside it.
3. **Plans** gets `[~] refunds.md` typed in, and each plan of the tree pops into the colour of its marker. Then the markers pop under the tree.
4. **Cursor** names `refunds.md` in coral, and the cursor ring of the kit marks refunds in the tree.
5. **Open threads** is noted "the unknowns".

The markers stand two to a row. Each is a capsule of the kit with its marker as its name and its meaning as a note beside it.

- `[ ]` is open, noted "not started".
- `[~]` is half filled, noted "in progress".
- `[x]` is filled, noted "done".
- `[!]` is blocked, noted "blocked".
- `[+]` is open and faded, noted "optional extra".

At rest an agent reads the README and follows its cursor to `refunds.md`, and refunds pings in the tree.

**New:** the sections of a README, the markers, the cursor.

### A status travels up

`payments/` holds a README whose Plans list reads `[~] refunds.md`. Agent `a7f2` stops beside it. The marker flips to `[x]`, and refunds pops done in the tree. The agent walks up to payments, which pops done, because its only open child is done. It walks on to the root, which pings and stays in progress, because account is not done yet. The walk up stops at the first plan whose own status does not change.

A second agent, `3c9e`, then reads from the root down into what is still open, the website and then account. Each pings as the agent arrives. The note "goes down only into what is open" stands under the tree while it reads. At rest both agents walk their routes again.

**New:** a marker carried up the tree.

### The life of a plan

`refunds.md` is a sheet in the folder, under rows for `README.md` and `MEMORY.md`. It passes through three states. The head of the sheet names the state, and each name pops as it comes.

1. **Framed.** What & why reads "customers want money back", Approach reads `TBD`, and Steps is an empty dashed box. Refunds and payments are open in the tree.
2. **In progress.** `TBD` is struck, and "pay back to the card" is typed in. The steps `[x] pay back` and `[ ] send a receipt` are typed in. Refunds and payments turn in progress.
3. **Finished.** The second step pops to `[x]`, and refunds and payments turn done.

The finished plan is its own documentation, and the figure then shows it. The code of refunds is struck and faded, noted "vanished". `a7f2` reads `refunds.md` and writes refunds again. A flow runs from the plan to the code, noted "written again from the plan", and the code pops back. At rest an agent reads `refunds.md` and writes refunds from it.

**New:** framed, in progress, finished, the steps of a plan file.

## Steps

- [x] Build the page and its figures.

## Open threads

No open threads yet.
