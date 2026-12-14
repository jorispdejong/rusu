# When the code changes

## What & why

The pages before this one show what a plan holds and that it states what is true now. A plan that describes code goes wrong the moment its code changes, and a wrong plan reads exactly like a right one. The engine calls this the central danger of the whole system. This plan holds the page at `/how-rusu-works/maintaining-it/keeping-the-plans-true/when-the-code-changes`, from `content/80-how-rusu-works/03-maintaining-it/01-keeping-the-plans-true/03-when-the-code-changes.md`. The manuals it explains are `engine/docs/plans/INSTRUCTIONS.md`, under The `coverage.json` and The `DRIFT.md`, with `CODE_BINDING.md`, `SYNC.md` and `drift/CODE.md`. What a session does with drift is held by [a-session.md](../../a-session.md), and the rules of git by [sharing-the-project.md](../sharing-the-project.md). The page of Inside Rusu held by [recursive-planning.md](../../../inside/pages/recursive-planning.md) is an example to draw from.

## Approach

The page shows how a plan is bound to its code so that a change to the code reaches the plan. Its reader knows the terms of the pages before it: a plan, the tree, a plan folder, a plan file, the root `README.md`, the code that follows the split, an agent that reads down the tree and leaves its plan true, the sections of a README, the markers, the cursor, a status that travels up, a plan framed, in progress or finished, the timeless present, a memory entry and a question.

The history of the project first appears on this page, as a rail of commits under the project, labelled "history". A commit is drawn as a bead on the rail, named by a short hash, and the changed part of the project travels into it. A commit that changes covered code after its stamp is coral.

The page has three figures, each under a heading of its own. The user asked for "the first figure to convey that plans and code are bound through coverage, which is tied to Git", and for the second to merge a plan going stale, coverage, drift and reconciling "into a single story of a figure". The third, A file no plan covers, stays only because it continues the second without breaking its flow: the user said "if it's not easily possible, or if it breaks the flow, it's better not to add it." It starts from the state in which the second figure ends, with the same scene and the same history, and adds one thing the second does not show, a file that no plan covers yet.

The figures hide their narrated line. They name nothing the pages Sharing the project and A session explain, such as the order of a session, a branch or a merge.

### The scene every figure shares

The second and the third figure share one scene. The first draws only the links of coverage, as its own section holds. Every figure sets the project and the plan folders side by side, the project on the left, with the history below both. The phone composition stacks the project, the plan folders and the history. The wide composition is 940 by 410 units, and the tall one 360 by 724.

- **The project** holds `website/` with sign-in and account, and `payments/` open on its code files, `refunds.ts` and `rules.ts`. A line of `refunds.ts` stands under it, `to: 'card'` or `to: 'credit'`.
- **The plan folders** hold the root `README.md`, `website/` with `sign-in.md` and `account.md`, and `payments/` open on its `README.md` and `refunds.md`. The line of `refunds.md` stands under them, "refunds go to the card" or "refunds go to store credit". `DRIFT.md` appears beside the root `README.md`.
- **Coverage** is `coverage.json` beside `refunds.md`. Under it stands one row per covered code file, with its stamp as a mint pill. A mint pointer runs from each stamp to its commit on the history.

A flagged file wears a dashed coral ring with the stale mark. The flag turns to a check when the file holds again.

The commits keep their hashes from figure to figure, so the history grows along the page: `3e8a`, then `a0ac`, the stamp, then `c41d`, which moves refunds to store credit, then `7b2e`, an edit of `account.md`, then `e5f0`, the new stamp of `refunds.ts`, then `9d14`, which adds `fees.ts`, and `b3a7`, its stamp.

### Bound through coverage

The focus of this figure is the link that coverage makes. The user said "the coverage part is just a small piece of the entire figure, and we need the focus of the figure to be on the coverage." Of a figure drawn as boxes with thin lines between them, the user said "I want you to rethink it so that it focuses on the coverage being linked to a plan file to individual files I think what's currently missing is the linkage." So the links are the drawing, and coverage is the links.

The figure leaves the shared scene. The plan files stand on the left, in the plan folders, because a link reads from a plan file to its code. The code files stand on the right, in the project. Between them lies a dashed band named `coverage.json`, and every link crosses it. The history runs under all three. The phone composition stacks the plan folders, the band, the project and the history, and its links run downward. The wide composition is 940 by 440 units, and the tall one 360 by 710.

The history holds only the commits a stamp names, and only once the stamps are there. The user said "remove those 3 commits from the history until they are actually necessary to be in the figure. And then I also want you to remove the commit that is not referenced at all and just keep the 2 that are referenced."

- **Two plans show that a link belongs to one plan file.** `refunds.md` links to `refunds.ts` and to `rules.ts`. `account.md` links to `account.ts`.
- **A link is a thick cyan line** from a plan file to one code file, with light flowing along it from the plan to the code.
- **Each link carries its stamp,** a mint pill on the link with the commit at which plan and file last agreed. The commit appears on the history as a stamp, and a pointer runs from the pill down to it. The links of `refunds.md` are stamped at `a0ac`, and the link of `account.md` at `7b2e`, so a stamp belongs to one link.
- **A README links to nothing,** and an empty ring marks it.

The story builds the links one plan at a time. The plan files, the code files and an empty history stand first. The band of `coverage.json` appears. `refunds.md` links to its two files, and a mint ping marks each file as its link lands. `account.md` links to its file. The stamps land on the links, their two commits appear on the history, and the pointers reach them, so the binding is held in git. The `README.md` is marked as linked to nothing. `a7f2` writes the links with `rusu coverage add`, never by hand, and the band flashes. At rest the light keeps flowing along the links and the pointers.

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
- [x] Draw the figure Bound through coverage as the links from plan files to code files.

## Open threads

No open threads yet.
