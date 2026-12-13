# Recursive planning

## What & why

The page Plan folders shows that the plans form a tree that mirrors the project. A reader does not yet know what one plan holds, how the tree shows where the work stands, or how a plan stays true to code that keeps changing. This plan holds the page at `/how-rusu-works/plan-folders/recursive-planning`, from `content/80-how-rusu-works/01-plan-folders/01-recursive-planning.md`. The manuals it explains are `engine/docs/plans/INSTRUCTIONS.md` and `CODE_BINDING.md`. How an agent moves through the tree in one session is held by [session.md](session.md), and git by [git.md](git.md). The page of Inside Rusu held by [recursive-planning.md](../../inside/pages/recursive-planning.md) is an example to draw from.

## Approach

The page shows the tree of plans of the example up close. Its figure covers these parts of `INSTRUCTIONS.md`, at the level of a reader who has seen only the pages before it.

- A plan is a plan folder or a plan `.md` file, and a plan folder holds a README, its memory and its child plans.
- The README of a plan marks the status of each child, and its cursor points at what is next. So the tree shows where the work stands.
- A plan is written in the timeless present. It states what is true now.
- A plan that describes code is bound to it. A change to that code flags the plan as drift, and an agent brings the plan back to true.

One figure holds all of it, so the page is a leaf of the tree of the section. The figure stands under the heading One plan up close, and its story runs in this order.

- **The plan folders as the page before leaves them.** The tree of plans of the example stands in its dotted outline, beside the project with its website and payments.
- **One plan folder up close.** `payments/` opens as a folder beside the tree, and the capsule of payments pops with it. The folder holds `README.md`, with the sections Plans and Cursor still empty, and `MEMORY.md`.
- **A plan with no parts of its own is one file.** `refunds.md` appears in the folder as its child plan, and the capsule of refunds pops with it.
- **The README marks each child.** Plans reads `[~] refunds.md`, and the tree fills in. Sign-in, account and the website are done, and refunds, payments and the root are started.
- **The cursor points at what is next.** Cursor reads `refunds.md` in coral, and the cursor ring of the kit marks refunds in the tree.
- **A plan states what is true now, bound to its code.** `refunds.md` reads "refunds go to the card", and a flow binds it to refunds in the project.
- **The code changes.** An agent works on refunds in the project, and `refunds.md` is flagged as out of date.
- **The agent brings the plan back to true.** It comes to `refunds.md`, strikes the old sentence and types "refunds go to store credit", and the flag turns to a check.

At rest agent after agent walks the same two stops. Each lap the sentence is rewritten the other way, so the plan always reads what the code last became. Drift is drawn as the flag and the check alone, so coverage, the stamp and `DRIFT.md` stay for a deeper page. The wide composition sets the tree, the folder and the project side by side, the project on the right. The phone composition stacks the tree, the folder and the project in that order, so the flow from `refunds.md` to its code stays short.

## Steps

- [x] Write the skeleton page.
- [x] Build the figure of the page.

## Open threads

No open threads yet.
