# A plan

A plan is a folder or a file in the tree of plans. This page opens one plan of the example and shows what it holds, how its status reaches the plans above it, and how it changes over its life.

## What a plan folder holds

A plan with parts of its own is a plan folder. Payments has refunds, so its plan is the folder `payments/`. The folder holds `README.md`, its entry point, which an agent reads first. Beside it stands `MEMORY.md`. Each part has a child plan in the folder, here `refunds.md`.

## The README

`README.md` has the same sections in every plan folder. Intent holds What & why, the problem, and Approach, the solution, which reads `TBD` until it is known. Plans lists each child with its marker: `[ ]` not started, `[~]` in progress, `[x]` done, `[!]` blocked and `[+]` an optional extra. Cursor points at what is next. Open threads holds the unknowns.

## A status travels up

When a marker changes, the plan above it may change too. Refunds turns done, so payments, whose only open child it was, turns done as well. The root stays in progress, because account is not done yet. The walk up stops at the first plan whose own status does not change. A reader from the root then goes down only into what is still open.

## The life of a plan

A plan starts framed. It holds What & why, its Approach reads `TBD`, and it has no steps. In progress, the Approach and the steps grow together. Finished, it is its own documentation. If the code of refunds vanished, it could be written again from `refunds.md`.
