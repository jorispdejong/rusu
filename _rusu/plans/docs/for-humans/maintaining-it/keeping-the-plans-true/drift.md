# Drift

## What & why

The pages before this one show what a plan holds, and that it states what is true now. A plan that describes code goes wrong the moment its code changes, and a wrong plan reads exactly like a right one. The engine calls this the central danger of the whole system. This plan holds the page at `/for-humans/maintaining-it/keeping-the-plans-true/drift`, from `content/80-for-humans/03-maintaining-it/01-keeping-the-plans-true/03-drift.md`. The manuals it explains are `engine/docs/recursive-planning/INSTRUCTIONS.md`, under The `coverage.json` and The `DRIFT.md`, with `CODE_BINDING.md`, `SYNC.md` and `drift/CODE.md`. What a session does with drift is held by [a-session.md](../../a-session.md), and the rules of git by [sharing-the-project.md](../sharing-the-project.md).

## Approach

The page shows how a plan is bound to its code so that a change to the code reaches the plan. Its reader knows the terms of the pages before it. They are a plan, the tree, a plan folder, a plan file, the root `README.md`, the code that follows the split, an agent that reads down the tree and leaves its plan true, the sections of a README, the markers, the cursor, a status that travels up, a plan framed, in progress or finished, the timeless present, a memory entry and a question.

The history of the project first appears on this page, as a rail of commits under the project, labelled "history". A commit is named by a short hash. When an agent commits in the story, the changed file travels into the commit. A commit that changes covered code after its stamp, or adds a file no plan covers, is coral until that file is stamped.

The page is titled Drift. It has these figures, each under a heading of its own.

- **Every change is flagged** opens the page with its core idea. The figures after it show how the idea is built.
- **Bound through coverage** shows that plans and code are bound through coverage, which is held in git.
- **A change reaches the plan** tells a plan going stale, the flag and the reconciling as one story.
- **A file no plan covers** continues that story.

The figures name nothing that the pages Sharing the project and A session explain, such as the order of a session, a branch or a merge.

### The shared scene

A change reaches the plan and A file no plan covers share one scene. Every change is flagged and Bound through coverage each draw a scene of their own, as their sections hold. The shared scene draws one project with its code on the left and the plan folders on the right, and the history below the project. The phone composition stacks the code and the plan folders inside the project, with the history under it. The wide composition is 940 by 458 units, and the tall one 360 by 776.

- **The code** holds `website/` with sign-in and account, and `payments/` open on its code files, `refunds.ts` and `rules.ts`. A line of `refunds.ts` stands under it, `to: 'card'` or `to: 'credit'`.
- **The plan folders** hold the root `README.md`, `website/` with `sign-in.md` and `account.md`, and `payments/` open on its `README.md` and `refunds.md`. The line of `refunds.md` stands under them, "refunds go to the card" or "refunds go to store credit". `DRIFT.md` appears beside the root `README.md`.
- **Coverage** is `coverage.json`, beside `refunds.md` in the wide composition and under its line in the phone composition. Under it stands one row per covered code file, with its stamp as a mint pill. A mint pointer runs from each stamp to its commit on the history.

A flagged file wears a dashed coral ring with the stale mark. The flag turns to a check when the file holds again.

At rest the code keeps changing, the flag keeps reaching the plan, and an agent keeps bringing it back to true. Agent after agent walks the route of the story in laps. Each arrival at the code flags the file again, and each arrival at the stamp turns the flag back to a check. In A change reaches the plan, a second agent also keeps editing `account.md`, and its commits flag nothing.

The commits keep their hashes from figure to figure, so the history grows along the page. It holds these commits, oldest first.

- `3e8a`
- `a0ac`, the stamp
- `c41d`, which moves refunds to store credit
- `7b2e`, an edit of `account.md`
- `e5f0`, the new stamp of `refunds.ts`
- `9d14`, which adds `fees.ts`
- `b3a7`, the stamp of `fees.ts`

### Every change is flagged

The figure carries the core idea of the page before any of its parts is named. Agents bring a plan and its code in sync cheaply, so the one thing left to ensure is that every change is flagged. The figure stays high-level and names only the boundary, a binding and a flag. Coverage, `coverage.json`, the stamp, the history and `DRIFT.md` stay for the figures after it.

One project stands around everything. Its three code files, `sign-in.ts`, `account.ts` and `refunds.ts`, stand on the left. The plan folders stand on the right with `sign-in.md`, `account.md` and `refunds.md`. Each code file has one plan, so one link reaches each file. The phone composition stacks the code over the plan folders, and its links run downward. `account.ts` and `account.md` stand apart from their row there, so the link between them passes between the other files. The wide composition is 940 by 330 units, and the tall one 360 by 470.

- **The boundary is a dotted outline inside the project, around all its code,** drawn like the outline of the plan folders, because the boundary is the part of the project the plans own. It is labelled "boundary".
- **A binding is a cyan line from a code file to its plan,** with light flowing along it from the code to the plan, the way a flag travels.
- **A plan that holds carries a mint check.**
- **Two labels in capitals carry the argument,** because the figures carry everything a page has to say, as the [README](../../README.md) of the section holds. "The flag is certain" stands by the bindings, in the mint of what holds true. "The fix is cheap" stands in the coral of an agent, under the bindings in the wide composition and under the plans in the phone composition. The path of the agent keeps clear of both.

The story has these steps.

1. The project with its code, and the plan folders with their plans.
2. The boundary appears around all the code, and each file inside it lights in mint.
3. Each file is bound to its plan, and each plan takes its check.
4. `a7f2` changes `refunds.ts`. The file flashes, a coral line runs along its binding to `refunds.md`, and the plan takes the mark of what is out of date. The label "the flag is certain" appears.
5. `a7f2` goes to `refunds.md` and brings it in line, and the mark turns back to a check. The label "the fix is cheap" appears.

Change and flag are one step, because the flag follows from the binding and needs no agent. At rest agent after agent walks the story in laps, and changes a second file on each lap, `sign-in.ts` in the wide composition and `account.ts` in the tall one. So a change anywhere inside the boundary is flagged at its own plan, and the plan is brought in line.

**New:** the boundary, a binding, a flag.

### Bound through coverage

This figure focuses on the link that coverage makes from a plan file to each of its code files. Coverage is drawn as these links.

The plan files stand on the left, in the plan folders, because a link reads from a plan file to its code. The code files stand on the right, in the box of the code. Between them lies a dashed band named `coverage.json`, and every link crosses it. One project holds all three, and the history runs under it. The phone composition stacks the plan folders, the band, the code and the history, and its links run downward. The wide composition is 940 by 440 units, and the tall one 360 by 710.

The history holds only the commits a stamp names, and each appears once its stamp is there.

- **Two plans show that a link belongs to one plan file.** `refunds.md` links to `refunds.ts` and to `rules.ts`. `account.md` links to `account.ts`.
- **A link is a thick cyan line** from a plan file to one code file, with light flowing along it from the plan to the code.
- **Each link carries its stamp,** a mint pill on the link with the commit at which plan and file last agreed. The commit appears on the history as a stamp, and a pointer runs from the pill down to it. The links of `refunds.md` are stamped at `a0ac`, and the link of `account.md` at `7b2e`, so a stamp belongs to one link.
- **A README links to nothing,** and an empty ring marks it.

The story builds the links one plan at a time.

1. The plan files, the code files and an empty history stand first.
2. The band of `coverage.json` appears.
3. `refunds.md` links to its two files, and a mint ping marks each file as its link lands.
4. `account.md` links to its file.
5. The stamps land on the links and their two commits appear on the history. The pointers reach the commits, so the binding is held in git.
6. The `README.md` is marked as linked to nothing.
7. `a7f2` writes the links with `rusu coverage add`, never by hand, and the band flashes.

At rest the light keeps flowing along the links and the pointers. Agent after agent comes to the command, and the band flashes again each time.

**New:** the history, a commit, coverage, `coverage.json`, the stamp.

### A change reaches the plan

One story runs from a change of the code to a plan that holds again.

1. Plan and code agree, and both code files are stamped at `a0ac`.
2. `a7f2` changes `refunds.ts`, so refunds go to store credit.
3. It commits `c41d`. The plan stays as it was and reads exactly as true as before. It is stale.
4. `DRIFT.md` pops in, and `refunds.md` takes the mark of what is out of date. The flag is certain, because it reads only the history. A dashed coral line shows this, running from the stamp to the changed commit.
5. Whether the plan is still right is left to an agent, so a call pings beside `DRIFT.md`.
6. `3c9e` edits the text of `account.md`.
7. It commits `7b2e`, and nothing is flagged, because editing a plan never causes drift. A coral flow shows that drift runs only from the code to the plan. It runs from the line of `refunds.ts` to the line of `refunds.md` in the wide composition, and from the code down to the plan folders in the phone composition. A note pops in, "a plan edit flags nothing".
8. `a7f2` reads `refunds.md`, which still says the card.
9. It reads `refunds.ts` beside it. The plan is wrong.
10. It rewrites the plan to "refunds go to store credit". A note pops in, "kept if right, rewritten if wrong", so the case of a plan that was still right is drawn too.
11. It commits `e5f0`, and the stamp of `refunds.ts` is rewritten to it, so its pointer moves to the newest commit. `rules.ts` keeps its stamp. `DRIFT.md` is gone, and the flag on the plan turns to a check. A note pops in, "stamped again either way", and stays at rest.

The notes stand one at a time in one spot of each composition. In the wide one it is the free corner of the plan folders, right of `DRIFT.md`. In the tall one it is the empty row under the stamps in `payments/`, because the gap between the code and the plan folders is too narrow for a note.

**New:** a stale plan, drift, `DRIFT.md`, a flag against a judgement, reconciling, stamping again.

### A file no plan covers

The figure starts from the state in which A change reaches the plan ends, with the same scene and the same history. It adds one thing, a code file that no plan covers yet.

`3c9e` adds `fees.ts` to the code of payments and commits `9d14`. `DRIFT.md` flags the new file too, and `fees.ts` takes the mark of what is out of date. Such a file always gets a plan, so `fees.md` pops into `payments/`. A row for `fees.ts` with the stamp `b3a7` joins coverage, and the flag on `fees.ts` turns to a check. `DRIFT.md` is gone, and a check pops on `fees.md`.

**New:** an uncovered file.

## Steps

- [x] Build the page and its figures.

## Open threads

No open threads yet.
