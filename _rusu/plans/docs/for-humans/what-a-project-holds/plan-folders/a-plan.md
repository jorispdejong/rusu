# A plan

## What & why

The page Plan folders shows that plans split into a tree beside the project. A reader does not yet know what one plan holds, how the tree shows where the work stands, or how a plan changes over its life. This plan holds the page at `/for-humans/what-a-project-holds/plan-folders/a-plan`, from `content/80-for-humans/01-what-a-project-holds/02-plan-folders/01-a-plan.md`, the page below Plan folders. The manual it explains is `engine/docs/recursive-planning/INSTRUCTIONS.md`, under What a plan is, The `README.md`, The plan `.md` file, The lifecycle of a plan and step 1 of Ending a session. How a plan is written is held by [what-is-true-now.md](../../maintaining-it/keeping-the-plans-true/what-is-true-now.md), memory by [the-memory.md](../../maintaining-it/keeping-the-plans-true/the-memory.md), questions by [communication-with-the-user.md](../../maintaining-it/communication-with-the-user.md), and coverage by [drift.md](../../maintaining-it/keeping-the-plans-true/drift.md).

## Approach

The page shows one plan of the example up close. Its reader knows the terms of the page Plan folders: a plan, the tree of plans, a plan folder, a plan file, the root `README.md`, the code that follows the split, and agents that arrive knowing nothing.

Its figures live in `src/visual/pages/for-humans/what-a-project-holds/plan-folders/a-plan/`. The tree in its outline, the project and its work are drawn by one scene shared by the four figures, so every figure stands on the same example. Where the tree is marked, sign-in is done, and account, the website, payments, refunds and the root are in progress.

The page has four figures, each under a heading of its own, each one step deeper. Every figure starts from the tree of plans of the example in its dotted outline, beside the project, with `payments/` as a folder holding `refunds.md`. A figure lets something act at each step, such as a row that pops, a line that is typed or a marker that flips. At rest agent after agent walks to `refunds.md`, and in A status travels up its marker travels up the tree.

### What a plan folder holds

`payments/` opens as a folder beside the tree, empty, and the plan of payments pops with it, joined to the folder by a flow. Then the folder fills one row at a time. `README.md` comes first, with the note "entry point". `MEMORY.md` follows, drawn as a file only. Last comes `refunds.md` under the label "child plans", and refunds pops in the tree with it. `QUESTIONS.md`, `coverage.json` and `_docs/` are left out, because later pages bring them in. The tree stays unmarked, because the markers come in the next figure. At rest an agent reads `README.md`, then `refunds.md`, and refunds pings in the tree.

**New:** the README as the entry point of a folder, `MEMORY.md` as a file, a child plan.

### The README

`README.md` is a sheet in the folder, with `MEMORY.md` and `refunds.md` as rows under it. Its sections fill in one at a time. Intent holds What & why, noted "the problem", and Approach, the solution, where `TBD` is typed in. Plans gets `[~] refunds.md` typed in, and each plan of the tree pops into the colour of its marker. The markers then pop under the tree, two to a row, each a capsule of the kit with its marker as its name and its meaning as a note beside it: `[ ]` open, noted "not started", `[~]` half filled, noted "in progress", `[x]` filled, noted "done", `[!]` blocked, noted "blocked", and `[+]` open and faded, noted "optional extra". Cursor names `refunds.md` in coral, and the cursor ring of the kit marks refunds in the tree. Open threads holds the unknowns, noted "the unknowns". At rest an agent reads the README and follows its cursor to `refunds.md`, and refunds pings in the tree.

**New:** the sections of a README, the markers, the cursor.

### A status travels up

`payments/` holds a README whose Plans list reads `[~] refunds.md`. The agent `a7f2` stops beside it, and the marker flips to `[x]` while refunds pops done in the tree. It walks up to payments, which pops done, because its only open child is done. It walks up to the root, which pings and stays in progress, because account is not done yet. The walk up stops at the first plan whose own status does not change. A second agent, `3c9e`, then reads from the root down into what is still open, the website and then account, and each pings as it arrives. The note "goes down only into what is open" stands under the tree while it reads. At rest both walk their routes again.

**New:** a marker carried up the tree.

### The life of a plan

`refunds.md` is a sheet in the folder, under rows for `README.md` and `MEMORY.md`, in three states, one after another. The head of the sheet names its state, and each name pops as it comes: framed, in progress, finished. Framed, What & why reads "customers want money back", Approach reads `TBD`, and Steps is an empty dashed box. Refunds and payments are open in the tree. In progress, `TBD` is struck and "pay back to the card" is typed in, the steps `[x] pay back` and `[ ] send a receipt` are typed in, and refunds and payments turn in progress. Finished, the second step pops to `[x]`, and refunds and payments turn done. It is then its own documentation. The code of refunds in the project is struck and faded, noted "vanished". Then `a7f2` reads `refunds.md` and writes refunds again, a flow runs from the plan to the code, noted "written again from the plan", and the code pops back. At rest an agent reads `refunds.md` and writes refunds from it.

**New:** framed, in progress, finished, the steps of a plan file.

The figures hide their narrated line. They name nothing a page after this one brings in, such as the timeless present, memory entries, questions, commits, coverage, the stamp or drift. The wide composition sets the tree, the folder and the project side by side, the project on the right. The phone composition stacks them in that order.

## Steps

- [x] Build the page and its four figures.

## Open threads

No open threads yet.
