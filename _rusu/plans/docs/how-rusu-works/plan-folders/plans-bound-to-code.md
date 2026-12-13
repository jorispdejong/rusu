# Plans bound to code

## What & why

The pages before this one show what a plan holds and that it states what is true now. A plan that describes code goes wrong the moment its code changes, and a wrong plan reads exactly like a right one. The engine calls this the central danger of the whole system. This plan holds the page at `/how-rusu-works/plan-folders/plans-bound-to-code`, from `content/80-how-rusu-works/01-plan-folders/04-plans-bound-to-code.md`. The manuals it explains are `engine/docs/plans/INSTRUCTIONS.md`, under The `coverage.json` and The `DRIFT.md`, with `CODE_BINDING.md`, `SYNC.md` and `drift/CODE.md`. What a session does with drift is held by [session.md](session.md), and the rules of git by [git.md](git.md). The page of Inside Rusu held by [recursive-planning.md](../../inside/pages/recursive-planning.md) is an example to draw from.

## Approach

The page shows how a plan is bound to its code so that a change to the code reaches the plan. Its reader knows the terms of the pages before it: a plan, the tree, a plan folder, a plan file, the root `README.md`, the code that follows the split, an agent that reads down the tree and leaves its plan true, the sections of a README, the markers, the cursor, a status that travels up, a plan framed, in progress or finished, the timeless present, a memory entry and a question.

The history of the project first appears on this page, as a rail of commits under the project, labelled "history". A commit is drawn as a bead on the rail, named by a short hash, and the changed part of the project travels into it. A commit that changes covered code after its stamp is coral.

The page has three figures, each under a heading of its own. The user asked for "the first figure to convey that plans and code are bound through coverage, which is tied to Git", and for the second to merge a plan going stale, coverage, drift and reconciling "into a single story of a figure". The third, A file no plan covers, stays only because it continues the second without breaking its flow: the user said "if it's not easily possible, or if it breaks the flow, it's better not to add it." It starts from the state in which the second figure ends, with the same scene and the same history, and adds one thing the second does not show, a file that no plan covers yet.

The figures hide their narrated line. They name nothing the pages A session and Git explain, such as the order of a session, a branch or a merge.

### The scene every figure shares

The second and the third figure share one scene, and the first draws a close view of the same project. Every figure sets the project and the plan folders side by side, the project on the left, with the history below both. The phone composition stacks the project, the plan folders and the history. The wide composition is 940 by 410 units, and the tall one 360 by 724.

- **The project** holds `website/` with sign-in and account, and `payments/` open on its code files, `refunds.ts` and `rules.ts`. A line of `refunds.ts` stands under it, `to: 'card'` or `to: 'credit'`.
- **The plan folders** hold the root `README.md`, `website/` with `sign-in.md` and `account.md`, and `payments/` open on its `README.md` and `refunds.md`. The line of `refunds.md` stands under them, "refunds go to the card" or "refunds go to store credit". `DRIFT.md` appears beside the root `README.md`.
- **Coverage** is `coverage.json` beside `refunds.md`. Under it stands one row per covered code file, with its stamp as a mint pill. A mint pointer runs from each stamp to its commit on the history.

A flagged file wears a dashed coral ring with the stale mark. The flag turns to a check when the file holds again.

The commits keep their hashes from figure to figure, so the history grows along the page: `3e8a`, then `a0ac`, the stamp, then `c41d`, which moves refunds to store credit, then `7b2e`, an edit of `account.md`, then `e5f0`, the new stamp of `refunds.ts`, then `9d14`, which adds `fees.ts`, and `b3a7`, its stamp.

### Bound through coverage

The focus of this figure is coverage itself. The user said "the coverage part is just a small piece of the entire figure, and we need the focus of the figure to be on the coverage." So this figure leaves the shared scene. It draws only what coverage binds: the code files of payments in the project on the left, `coverage.json` large at the centre of the plan folders, `refunds.md` and the `README.md` of `payments/` beside it, and the history under both. The website and the plan lines are left to the figures after it. The wide composition is 940 by 404 units, and the tall one 360 by 600.

`coverage.json` is drawn open, as a sheet with its name, the plan it serves, `refunds.md`, and one row per covered code file. It pops into `payments/`, and a flow ties its key to `refunds.md`. Its rows appear, `refunds.ts` and `rules.ts`, and a flow runs from the sheet to each code file, which a mint ping marks. Each row gets a stamp, `a0ac`, the commit at which plan and file last agreed, and a pointer runs from it to its bead on the history, which becomes a stamp. So the binding is held in git. Only a plan file is bound to code: an empty ring marks the `README.md` of `payments/`, and a check marks `refunds.md`. `a7f2` writes the file with `rusu coverage add`, never by hand.

**New:** the history, a commit, coverage, `coverage.json`, the stamp.

### A change reaches the plan

One story runs from a change of the code to a plan that holds again.

1. Plan and code agree, and both code files are stamped at `a0ac`.
2. `a7f2` changes `refunds.ts`, so refunds go to store credit.
3. It commits `c41d`. The plan does not move, and it reads exactly as true as before. It is stale.
4. `DRIFT.md` pops in, and `refunds.md` takes the mark of what is out of date. The flag is certain, because it reads only the history: a dashed coral line runs from the stamp to the changed commit.
5. Whether the plan is still right is left to an agent, so a call pings beside `DRIFT.md`.
6. `3c9e` edits the text of `account.md`.
7. It commits `7b2e`, and nothing is flagged, because editing a plan never causes drift. A coral flow from the line of `refunds.ts` to the line of `refunds.md` shows that drift runs only from the code to the plan.
8. `a7f2` reads `refunds.md`, which still says the card.
9. It reads `refunds.ts` beside it. The plan is wrong.
10. It rewrites the plan to "refunds go to store credit".
11. It commits `e5f0`, and the stamp of `refunds.ts` is rewritten to it, so its pointer moves to the newest commit. `rules.ts` keeps its stamp. `DRIFT.md` is gone, and the flag on the plan turns to a check.

The case of a plan that was still right, which is only stamped again, is told by the prose of the page.

**New:** a stale plan, drift, `DRIFT.md`, a flag against a judgement, reconciling, stamping again.

### A file no plan covers

`3c9e` adds `fees.ts` to the code of payments and commits `9d14`, and no plan covers it. `DRIFT.md` flags it too, and `fees.ts` takes the mark of what is out of date. It cannot be left alone: `fees.md` pops into `payments/`, a row for `fees.ts` with the stamp `b3a7` joins coverage, and the flag on `fees.ts` turns to a check. `DRIFT.md` is gone, and a check pops on `fees.md`.

**New:** an uncovered file.

At rest the code keeps changing, the flag keeps reaching the plan, and an agent keeps bringing it back to true. In A change reaches the plan and A file no plan covers, agent after agent walks the route of the story in laps. Each arrival at the code flags the file again, and each arrival at the stamp turns the flag back to a check.

## Steps

- [x] Build the page as three figures: bound through coverage, a change reaches the plan, and a file no plan covers.
- [x] Focus the figure Bound through coverage on `coverage.json`.
## Open threads

- The figures have no board in Paper. Whether they get one before the user reviews them is open.
