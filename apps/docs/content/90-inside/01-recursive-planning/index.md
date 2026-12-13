# Recursive planning

Everything a project knows about itself lives in one tree of plans, under `_rusu/plans/`. Every agent reads the same tree, and every agent leaves it true. This page shows how the tree is shaped, why an agent can trust it, and how it stays clean.

## A tree of plans

Work is split into plans, and the plans stand as a tree. A plan is one concern, one thing being built or solved. It splits into smaller plans, down to the ones that hold the actual work.

An agent arrives cold, with a request. It enters at the `README.md` of the whole project and reads down, one `README.md` at a time. It stops at the concern it needs and reads nothing else. Every agent reads the same tree, each down to its own work.

## What a plan folder holds

A plan folder has the same shape at every level. Its `README.md` states the problem and the solution, lists the child plans with a marker each, and points with a cursor at what is next. Its open threads hold the unknowns that doing the work settles.

Beside it, `MEMORY.md` holds the landmines, what the next agent gets wrong without being told. `QUESTIONS.md` holds the decisions that are the user's. An agent parks a question there, and the user answers when it suits them. A child plan folder repeats the same shape, one level down.

## A plan bound to its code

A plan that describes code is bound to it. `coverage.json` records which code files the plan describes, and the commit at which the two last agreed. That record is the stamp.

A later commit to a covered file puts the plan in `DRIFT.md`. The next agent reads the plan against the code before it does anything else. When they agree, it stamps the file again. When they disagree, it fixes the wrong side and then stamps. When it cannot tell which side is right, it asks the user in `QUESTIONS.md`.

## What the detector sees

`boundary.json` draws the part of the repository that the plans own. Inside it, the detector flags three things: a covered file that changed after its stamp, a covered file that was removed, and a file that no plan covers. The detector is a program, and it judges nothing. It writes what it found to `DRIFT.md`, one block per plan and then the uncovered files. Each finding there calls for an agent. Whatever stands outside the boundary, or in a corner it excludes, is never looked at.

## The timeless present

A plan states what is true now, never what happened to it. Git keeps the history, so the plan does not have to. A column that is renamed is renamed everywhere in the plan, and a column that is dropped leaves no trace there.

Once in a while a removal must be remembered, because the next agent would undo it. Only then does it reach `MEMORY.md`, stated as the reason it holds.

## One place per fact

A fact lives in one plan, the plan whose code carries it. Every other plan that needs the fact links to that plan instead of copying it. A change to that code then flags the one plan that states the fact. The agent fixes it there once, and every link leads to the new fact. A copy would drift the moment the fact changes, and a link never does.

## A cleanup run

A cleanup run goes over the tree slice by slice, and a slice is one plan folder with its code. The ledger, `cleanup.json`, marks each slice a run has settled. A later commit to a file of the slice makes the slice stale again.

A run picks the area with the most stale slices, a top-level folder of the tree. It works the slices of that area children first, and the parent last. Each slice goes through the same passes, in this order: the code pass, the reconcile, the doc pass, the structure and the verify. The run then closes the slice. It commits the work, stamps coverage again and marks the slice in the ledger. So the next run starts where this one stopped. How one agent moves through the tree is the next page, [A session](/inside/recursive-planning/session).
