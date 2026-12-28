# A session

## What & why

The pages before this one show what a project holds, how an agent uses it and how it keeps it true, each on its own. A reader does not yet see what one agent does from the moment it enters until it leaves, and in what order. A session is one run in which an agent both uses the project and maintains it, as the [README](README.md) holds. This plan holds the page at `/for-humans/a-session`, from `content/80-for-humans/04-a-session.md`. The manuals it explains are `engine/docs/recursive-planning/INSTRUCTIONS.md` under Restructuring, Starting a session and Ending a session, with `INTAKE.md`, `drift/CODE.md` and `CLOSE_OUT.md`. Coverage and drift are held by [drift.md](maintaining-it/keeping-the-plans-true/drift.md), and the rules of git by [sharing-the-project.md](maintaining-it/sharing-the-project.md).

## Approach

The page follows one agent, `a7f2`, through one session on the example, with one request: keep a history of refunds. Its prose opens on the problem in one sentence: an agent arrives with one request and knows nothing yet. Its reader knows the terms of the pages before it: a plan, the tree, a plan folder, a plan file, the root `README.md`, the code that follows the split, an agent that reads down the tree, the sections of a README, the markers, the cursor, a status that travels up, a plan framed, in progress or finished, the timeless present, a memory entry, a question, the history and a commit, coverage, the stamp, drift, `DRIFT.md`, reconciling, an uncovered file, and several agents that share one history.

Its figures live in `src/visual/pages/for-humans/a-session/`.

The user asked that "the reader … see what the agent does step by step": a timeline at the left that follows alongside every figure, the figures one after another, and the same fade and focus as on the page Plan folders. So the five figures form a story, as the figure kit holds under Figures in a story, and the timeline runs down the left of the page from the first heading to the end of the last figure.

### Five steps of one session

The five figures are the five steps of one session, in the order of the manual, each under a heading of its own. One request runs through all of them, so each figure starts where the one before it ended. The manual's own order holds them: drift before the request, the plans of the request found before any work, a request no plan holds placed before it is worked, the work with its reshape, and the end of the session in its fixed order. The third step places the same request, so the one session stays whole.

### One point per figure

The user asked to "put the focus on what needs to be conveyed", because "adding too many different things only confuses people". So each figure has one point and draws only the parts that point needs. No figure draws the whole project, and a part that a point does not need is left out, even when a session has it. The cursor has no place in any figure: its orange ring around `account.md` "adds nothing and is just distracting". The prose names what the figures leave out.

The figures take the tree, the lines and the group of code from the picture of the project, which [project-picture.md](what-a-project-holds/plan-folders/project-picture.md) holds. The plans of their trees show no marker. The request is a dashed card, because it comes from outside the project. A part keeps its place for as long as its figure runs. The canvases are small, so their parts stand large on the page.

`a7f2` walks each figure through its steps. At rest the next agent walks the stops that hold the lesson, again and again. The figures hide their narrated line and have no step rail, because the timeline takes its place. They leave out what the page Sharing the project shows, such as a second agent, a branch or a merge.

### Drift first

**The point:** drift comes before the request. "First" stands above `DRIFT.md` and "then" above the request, which stays faded until its turn. `DRIFT.md` names `sign-in.md`, because its code changed. The code of sign-in says "by email or phone" while its plan, marked out of date, says "by email". `a7f2` reads `DRIFT.md`, reads the code, and brings the plan back to true, so the reader sees the two differ and then agree. "No drift" stands where `DRIFT.md` stood, and only then does the agent turn to the request. The commit and the stamp of this repair are left to the prose, because the last figure shows them.

**New:** the start of a session, reconciling drift.

### Finding the plans

**The point:** the agent reads down the tree to the place of the request. A request never names its plan, so `a7f2` searches for it, drawn as a line from the request to `refunds.md`. It then reads the root `README.md`, `payments/` and `refunds.md`, and each shows what it holds as it is read: "the whole project", "all payments", "pays back, no history". The branch of `website/` stays faded. So the place of the request is under `payments/`, an empty dashed row with the note "so its place is here". The two ways of searching, by coverage and by words, are left to the prose, and so is the `MEMORY.md` of a folder.

**New:** finding a plan, and the place of a request.

### A request no plan holds yet

**The point:** the request becomes a plan before any work. Only `payments/` stands in the tree, with `refunds.md` and the empty row of the figure before. `ledger.md` takes the empty row. The request then turns into its sheet, with What & why a history of refunds and an Approach that reads `TBD`. The name is the ledger and not the history, because the history names the commits of a project.

**New:** placing a request in the tree.

### The work, and the tree reshaped

**The point:** the plan takes the shape of the code. Two columns stand side by side, plan and code. `a7f2` writes the code of the ledger, and `ledger.md` with it, joined by a line. The code grows two parts, store and view. So `ledger.md` becomes the folder `ledger/` with `store.md` and `view.md`, each joined to its part.

**New:** working code and plan together, a reshaped tree.

### Leaving the tree true

**The point:** the order is fixed, because each step needs the one before it. Four stops stand on one line: markers, commit, stamp, check. Each is an empty dashed circle until the agent reaches it, so the whole order shows from the start. The marker of `ledger/` turns to done, "the plans say done". The commit "holds the plans". The stamp "records the commit". The check "finds no drift". A marker carried up the tree is left to the prose, and so is the runbook of the project, which the agent also updates when the work changed what a fresh clone needs.

**New:** the end of a session, the stamp last.

### The prose

The prose under each heading says in a few sentences what the figure shows and why the step comes where it does, in the terms the reader already has.

## Steps

- [x] Build the page as one story: the timeline in the kit, the five figures of one request, and the prose.

## Open threads

No open threads yet.
