# A session

## What & why

The pages before this one show what a project holds, how an agent uses it and how it keeps it true, each on its own. A reader does not yet see what one agent does from the moment it enters until it leaves, and in what order. A session is one run in which an agent both uses the project and maintains it, as the [README](README.md) holds. This plan holds the page at `/for-humans/a-session`, from `content/80-for-humans/04-a-session.md`. The manuals it explains are `engine/docs/plans/INSTRUCTIONS.md` under Restructuring, Starting a session and Ending a session, with `INTAKE.md`, `drift/CODE.md` and `CLOSE_OUT.md`. Coverage and drift are held by [drift.md](maintaining-it/keeping-the-plans-true/drift.md), and the rules of git by [sharing-the-project.md](maintaining-it/sharing-the-project.md).

## Approach

The page follows one agent, `a7f2`, through one session on the example, with one request: keep a history of refunds. Its prose opens on the problem in one sentence: an agent arrives with one request and knows nothing yet. Its reader knows the terms of the pages before it: a plan, the tree, a plan folder, a plan file, the root `README.md`, the code that follows the split, an agent that reads down the tree, the sections of a README, the markers, the cursor, a status that travels up, a plan framed, in progress or finished, the timeless present, a memory entry, a question, the history and a commit, coverage, the stamp, drift, `DRIFT.md`, reconciling, an uncovered file, and several agents that share one history.

Its figures live in `src/visual/pages/how-rusu-works/a-session/`.

The user asked that "the reader … see what the agent does step by step": a timeline at the left that follows alongside every figure, the figures one after another, and the same fade and focus as on the page Plan folders. So the five figures form a story, as the figure kit holds under Figures in a story, and the timeline runs down the left of the page from the first heading to the end of the last figure.

### Five steps of one session

The five figures are the five steps of one session, in the order of the manual, each under a heading of its own. One request runs through all of them, so each figure starts where the one before it ended. The manual's own order holds them: drift before the request, the plans of the request found before any work, a request no plan holds placed before it is worked, the work with its reshape, and the end of the session in its fixed order. The third step places the same request, so the one session stays whole.

### The picture

Every figure draws the picture of the page Plan folders, as [overview.md](what-a-project-holds/plan-folders/overview.md) holds, so the reader meets the same drawing: one project, the plan folders inside it at the left and the code at the right, each plan on the row of the part of the code it holds. The history is a rail of commits under the project. The request stands in the project's top row as a dashed card, because it comes from outside the project. Inside the plan folders, at the left of the tree on a wide screen and above the two columns on a phone, stand the files the agent reads that are not plans of the tree: `DRIFT.md`, the `README.md` and `MEMORY.md` of `payments/`, and the plan the agent writes, with its frame.

The tree holds the root `README.md`, `website/` with `sign-in.md` and `account.md`, and `payments/` with `refunds.md`. Rows stand free under `refunds.md` for the plan the session adds, so the tree grows into room the reader can see. The plans show their markers, and the cursor rings `account.md`. The history ends on the commit and the stamp of the session before. The five figures share one layout, so a part keeps its place from one figure to the next.

A reason stands as a short note for as long as its step lasts, as on the page What is true now. It pops in when its step starts and leaves when the next one does. A note on the order of the session stands in the plan folders, under the place of `DRIFT.md`. A note on one plan or one piece of code stands under its row.

Each figure builds its picture at its first step, in the state the figure before it left, and then tells its own steps. At rest the next agent walks down the tree to the plan the session last worked and on to its code, again and again. The figures hide their narrated line and have no step rail, because the timeline takes its place. They leave out what the page Sharing the project shows, such as a second agent, a branch or a merge.

### Drift first

The code of sign-in changes in a commit after its stamp, drawn in coral on the history. `DRIFT.md` appears beside the tree, naming `sign-in.md`, and the plan of sign-in is marked out of date. `a7f2` arrives with its request, which waits in the top row, and goes to `DRIFT.md` first, with the note "a stale plan would mislead the work". It reads the code of sign-in and brings its plan back to true. It commits and stamps sign-in again, two beads on the history, and `DRIFT.md` is gone. New work never starts on a stale plan, because it would build on something that no longer exists.

**New:** the start of a session, reconciling drift.

### Finding the plans

A request never names its plan. `a7f2` searches coverage for the files of refunds and the text of the plans for the words of the request. Both point at `refunds.md` and its code, which are ringed, with the note "by coverage" under the code and "by its words" under the plan. It reads down the tree: the root `README.md`, then `payments/` with its `README.md` and `MEMORY.md`, which appear beside the tree, then `refunds.md`. `refunds.md` holds paying refunds back, not their history, as the note "it keeps no history" under it says, so the ring moves up to `payments/`, the lowest plan whose concern holds the request.

**New:** finding a plan by coverage and by its words, a plan file read with its folder, and the place of a request.

### A request no plan holds yet

Under `payments/` the row for the request stands empty, a dashed outline. The request is placed in the tree first: `ledger.md` appears there, framed and open, and its frame shows beside the tree, What & why a history of refunds, and an Approach that reads `TBD`. The name is the ledger and not the history, because the history already names the rail of commits. `payments/` is in progress again, and the cursor moves to `ledger.md`. No work starts before the request has a place.

**New:** placing a request in the tree.

### The work, and the tree reshaped

`a7f2` works on the code of the ledger, which appears in `payments/`, linked to `ledger.md`, and on its plan, which turns in progress while its Approach is written. The code of the ledger grows two parts, store and view, and it outgrows its one plan, ringed in coral. So `ledger.md` becomes the folder `ledger/` with `store.md` and `view.md`, each linked to its piece. The agent then works on each part, code and plan together. The tree has the shape the agent would carve today, and reads afterwards as though it was always so.

**New:** working code and plan together, a reshaped tree.

### Leaving the tree true

The order is fixed, because each step reads the one before it. The markers are set on what was worked: `store.md` and `view.md` are done, and so is `ledger/`. The change is carried up the tree: `payments/` is done again, and the cursor moves back to `account.md`. The code and the plans go into a commit on the history. The stamp is the last commit, because a stamp records the newest commit, so a file is committed before it is stamped and an edit after the stamp reads as drift. A last check finds no drift, a mint check where `DRIFT.md` stood. The labels "commit" and "stamp" mark the two. The notes show that each step reads the one before it: "the commit holds those markers", "the stamp records that commit" and "the check reads the stamp".

**New:** the end of a session, the stamp last.

### The prose

The prose under each heading says in a few sentences what the figure shows and why the step comes where it does, in the terms the reader already has.

## Steps

- [x] Build the page as one story: the timeline in the kit, the picture of the page Plan folders, the five figures of one request, and the prose.

## Open threads

No open threads yet.
