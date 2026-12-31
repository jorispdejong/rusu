# A session

## What & why

The pages before this one show separately what a project holds, how an agent uses it and how an agent keeps it true. A reader does not yet see what one agent does, and in what order, from the moment it enters until it leaves. A session is one run in which an agent both uses the project and maintains it, as the [README](README.md) holds. This plan holds the page at `/for-humans/a-session`, from `content/80-for-humans/04-a-session.md`. The manuals it explains are `engine/docs/recursive-planning/INSTRUCTIONS.md` under Restructuring, Starting a session and Ending a session, with `INTAKE.md`, `drift/CODE.md` and `CLOSE_OUT.md`. [drift.md](maintaining-it/keeping-the-plans-true/drift.md) holds coverage and drift, and [sharing-the-project.md](maintaining-it/sharing-the-project.md) holds the rules of git.

## Approach

The page follows one agent, `a7f2`, through one session on the example. Its one request is to keep a history of refunds. The prose opens on the problem in one sentence, that an agent arrives with one request and knows nothing yet.

The reader knows these terms from the pages before it.

- **The tree:** a plan, a plan folder, a plan file, the root `README.md`, the code that follows the split, and an agent that reads down the tree.
- **The status of a plan:** the sections of a README, the markers, the cursor, a status that travels up, and a plan framed, in progress or finished.
- **What a plan says:** the timeless present, a memory entry and a question.
- **Code and plan together:** the history and a commit, coverage, the stamp, drift, `DRIFT.md`, reconciling, an uncovered file, and several agents that share one history.

The reader sees what the agent does step by step. So the figures form a story along a timeline, as [story.md](../site/figure-kit/story.md) holds.

### The steps of one session

Each figure is one step of the session, under a heading of its own. One request runs through all of them, so each figure starts where the one before it ended. The steps follow the order of the manual.

1. Drift is reconciled before the request.
2. The plans of the request are found before any work.
3. A request no plan holds is placed before it is worked. It is the same request, so the session stays whole.
4. The work is done, and the tree is reshaped with it.
5. The session ends in its fixed order.

### One point per figure

Each figure has one point and draws only the parts that point needs. A part it does not need is left out, even when a session has it. So no figure draws the whole project or the cursor. The prose names what the figures leave out.

The figures take the tree, the lines and the group of code from the picture of the project, which [project-picture.md](project-picture.md) holds. Each figure sets its own rows. The plans in their trees stand without a marker. The request is a dashed card, because it comes from outside the project. A part keeps its place for as long as its figure runs. The canvases are small, so their parts stand large on the page.

`a7f2` walks each figure through its steps. At rest the next agent keeps walking the stops that hold the lesson. The figures leave out what the page Sharing the project shows, such as a second agent, a branch or a merge.

### Drift first

**The point:** drift comes before the request. "First" stands above `DRIFT.md` and "then" above the request, which stays faded until its turn. `DRIFT.md` names `sign-in.md`, because its code changed. The code of sign-in says "by email or phone". Its plan says "by email" and is marked out of date. `a7f2` reads `DRIFT.md`, reads the code, and brings the plan back to true. So the reader sees the two differ and then agree. "No drift" stands where `DRIFT.md` stood, and only then does the agent turn to the request. The commit and the stamp of this repair are left to the prose, because the last figure shows them.

**New:** the start of a session, reconciling drift.

### Finding the plans

**The point:** the agent reads down the tree to the place of the request. A request never names its plan, so `a7f2` searches for it, drawn as a line from the request to `refunds.md`. It then reads the root `README.md`, `payments/` and `refunds.md`. As each is read, it shows what it holds. The root holds "the whole project", `payments/` holds "all payments", and `refunds.md` holds "pays back, no history". The branch of `website/` stays faded. So the place of the request is under `payments/`, an empty dashed row with the note "so its place is here". The prose covers the two ways of searching, by coverage and by words, and the `MEMORY.md` of a folder.

**New:** finding a plan, and the place of a request.

### A request no plan holds yet

**The point:** the request becomes a plan before any work. Only `payments/` stands in the tree, with `refunds.md` and the empty row of the figure before. `ledger.md` takes the empty row. The request then turns into the sheet of that plan. Its What & why is a history of refunds, and its Approach reads `TBD`.

**New:** placing a request in the tree.

### The work, and the tree reshaped

**The point:** the plan takes the shape of the code. Two columns stand side by side, plan and code. `a7f2` writes the code of the ledger, and `ledger.md` with it, joined by a line. The code grows two parts, store and view. So `ledger.md` becomes the folder `ledger/` with `store.md` and `view.md`, each joined to its part.

**New:** working code and plan together, a reshaped tree.

### Leaving the tree true

**The point:** the order is fixed, because each step needs the one before it. The stops markers, commit, stamp and check stand on one line. The first starts as `ledger/` in progress, and its marker turns to done. Each of the others is an empty dashed circle until the agent reaches it, so the whole order shows from the start. Each stop has a note. The notes read "the plans say done", "holds the plans", "records the commit" and "finds no drift", in the order of the stops. The prose covers how a marker is carried up the tree. It also covers the runbook of the project, which the agent updates when the work changed what a fresh clone needs.

**New:** the end of a session, the stamp last.

### The prose

The prose under each heading says in a few sentences what the figure shows and why the step comes where it does, in the terms the reader already has.

## Steps

- [x] Build the page as one story, with the timeline in the kit, the figures of one request and the prose.

## Open threads

No open threads yet.
