# A session

An agent arrives with one request and knows nothing yet. Here it follows one session, step by step, with one request: keep a history of refunds. What it does first and last is the same in every session, so the plans stay true from one agent to the next.

## Drift first

`DRIFT.md` lists the plans whose code changed after their last stamp. The agent reconciles all of it before it looks at its request, whoever caused it: it reads the code against the plan, brings the plan back to true, and commits and stamps it again. New work never starts on a stale plan, because it would build on something that no longer exists.

## Finding the plans

A request never names its plan. The agent searches coverage for the files of the request, and the text of the plans for its words. Then it reads down the tree: the root `README.md`, each folder on the way with its `README.md` and `MEMORY.md`, and the plan file last. The lowest plan whose concern holds the request is its place.

## A request no plan holds yet

A request that no plan holds is placed in the tree first. Its plan starts framed, with `[ ]`, a What & why and an Approach that reads `TBD`. The parent's marker and cursor follow it. No work starts before the request has a place.

## The work, and the tree reshaped

The agent works on the code and its plan together. A plan whose code grows parts of its own becomes a folder, with a plan for each part. The tree is reshaped to the shape the agent would carve today, and reads afterwards as though it was always so.

## Leaving the tree true

The order is fixed, because each step reads the one before it. The agent sets the markers and the cursor on what it worked, and carries each change up the tree. When the work changed what a fresh clone of the project needs, such as a new tool, it also updates the runbook of the project, `_rusu/docs/SET_UP_THIS_PROJECT.md`. It commits the code and the plans by named path. It stamps coverage as the last commit, because a stamp records the newest commit. A last check finds no drift.
