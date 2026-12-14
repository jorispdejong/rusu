# The page Plan folders

## What & why

A reader who comes from the first page has seen the plan folders as a tree that grows beside the project. They do not yet know why the plans form a tree, how the tree relates to the code, or how an agent uses it. This plan holds the page at `/how-rusu-works/plan-folders`, from `content/80-how-rusu-works/01-plan-folders/index.md`, which shows recursive planning whole. The manual it explains is `engine/docs/plans/INSTRUCTIONS.md`, at its highest level, under What a plan is, Information at different altitudes and Navigation. Each part in depth is held by the plan of its own page, listed in the [README](README.md).

## Approach

The page shows the shape of the plans and the promise they make. Its reader knows only the first page: a project, `_rusu/`, the plan folders as a tree beside the project, and agents that arrive knowing nothing. Its prose opens on the problem in one sentence: an agent arrives knowing nothing about the part of the project it is asked to work on.

The page has four figures, each under a heading of its own. The first is the whole page at its highest level, and each one after it goes one step deeper. Every figure starts from the plan folders and the project as the first page leaves them, with the same names, and sets them side by side, the project on the left. The phone composition sets the plan folders below the project, except in the first figure, as its section holds. A plan is named by its file, so the tree reads `README.md`, `website/` with `sign-in.md` and `account.md`, and `payments/` with `refunds.md`.

The four figures share one scene, and the first takes only its wide composition from it. Inside the project's own work, `website/` holds sign-in above account, and `payments/` below it holds refunds, each piece at the right of its group. On the wide composition the plan folders stand at the top right and the project lower at the left, so the code of each plan file sits below the plan file. A line from a plan file to its code then runs down and across without crossing another line. On the phone the leaves `sign-in.md` and `account.md` share a row, and `refunds.md` stands one row lower under `payments/`, because three leaves do not fit side by side. A line there runs down under the tree, up the right side and into its code, the line of refunds innermost.

A plan and the part of the project it holds light up together, as a ring in `cyan` around each. A part that is added pops in `mint`.

### Why plan folders exist

The first figure is the whole page at its highest level. It explains the plan folders through their need, as the transformation they went through. The user asked for it to "convey the transformation it went through", so that "the plan folders overview will be explained through its need". Each stage starts from a need the agents of the example run into, and the plan folders change to meet it. What a stage adds stays, so the drawing at rest is the plan folders as every need has shaped them.

The stages, each a step or two of the figure, are these.

- **A place to work and brainstorm.** Agent `a7f2` has a task too large for one session. The plan folders appear around one plan, the root `README.md`, open as an empty sheet. `a7f2` types an idea into the sheet, `try idea-a`, and tries it in the project, where a chip `idea-a` pops in. It strikes the idea and types `try idea-b`, and the chip in the project turns into `idea-b`. So the plan is where ideas are written down and tried until a solution emerges.
- **A cold agent picks up the work.** `a7f2` leaves, and the loose line gives way to a frame, What & why and Approach, with `idea-b` under Approach. That frame is what lets an agent that knows nothing follow. Agent `3c9e` arrives, reads the sheet, and carries on.
- **Several agents at once.** `a7f2` comes back, and both agents crowd the one plan, which flashes coral. The sheet closes, and the root splits into `website.md` and `payments.md`, `a7f2` on one and `3c9e` on the other.
- **Parts that stand alone.** `website.md` leans on `payments.md`. A straight coral flow runs from one to the other, and `website.md` turns blocked, so `a7f2` waits on `3c9e`. Each part is then split until it stands on its own, with each fact in one place. `website.md` becomes the folder `website/` with `sign-in.md` and `account.md`, and `payments.md` the folder `payments/` with `refunds.md`. The flow is gone and the agents leave. A plan with parts of its own is a plan folder, and a plan with none is a plan file.
- **The code follows the split.** The tried `idea-b` gives way, and the code of each plan file lands in the project in a place of its own, joined to its plan by a line along which light runs.
- **Kept in sync.** An agent changes the code of refunds, and `refunds.md` is ringed in dashed coral with a stale mark. The flag only says what went out of sync, because any agent brings a plan back in line once it knows which one. The agent goes to `refunds.md`, and the stale mark flips to a check.

At rest the last stage repeats: agent after agent changes the code of refunds, the plan is flagged, and the agent brings it back in line. The figure names no mechanism a page below explains. It draws the frame of a plan as its two sections, a waiting part as a blocked plan, and the flag as a mark, without naming the markers, coverage, the stamp or drift.

The wide composition is the shared scene, with the sheet in the space the tree later fills. The phone composition is its own. It sets the plan folders above the project, so that a line from a plan file to its code runs down into the gap between the two, across, and down the right side of the project into its code. The line of refunds takes the highest lane and the outermost side, and the line of sign-in the lowest lane and the innermost side, so no two lines cross and none wraps around the plan folders.

### The code follows the split

Each plan file is one modular piece of work. As each is built, its code lands in the project in a place of its own, so the project's own work takes the shape of the tree. sign-in, account and refunds are built in turn, and `website/` and `payments/` appear in the project with their first piece. The lines between each plan file and its code appear only at the end, as the result, and at rest light runs along them. The resemblance is shown as what follows from the split, never as a rule, as the [MEMORY](MEMORY.md) holds.

### From the project down to the code

One path runs through the tree: the root `README.md`, then `payments/`, then `refunds.md`, then the code of refunds. Each level is narrower and more precise. The root holds the whole project, a folder one area, a plan file the intent and design of one piece, and the code the raw implementation. The plan holds the why, which the code cannot show, and the code is the final truth of what the project does.

At each level the plan and the part it holds light up, and the light on the project narrows: the whole of the project's own work, then `payments/`, then refunds. The edges of the path light up as it is walked. The code of refunds is a small card of code lines that pops beside refunds, with the line from `refunds.md` to it. At rest the four levels light up in turn.

### An agent reads down the tree

An agent arrives with a request about refunds and knows nothing. It reads down the tree to `refunds.md`, works on refunds in the project, and comes back to leave the plan true, and a check pops on it. The next agent, `3c9e`, arrives and reads down to what it left. At rest agent after agent walks the same path, each under a name of its own.

The figures hide their narrated line. Beyond what the first figure draws at its highest level, they name nothing a page below explains, such as the markers, the cursor, memory, questions, commits, coverage, the stamp or drift.

Below the figures stands the contents list under the heading In depth, as on the first page. It lists A plan, What is true now, Memory and questions, Plans bound to code, A session and Git in that order, each with a short line of what it covers and a link to its address as the [README](README.md) gives it.

## Steps

- [x] Build the page, its four figures and its contents list.

## Open threads

No open threads yet.
