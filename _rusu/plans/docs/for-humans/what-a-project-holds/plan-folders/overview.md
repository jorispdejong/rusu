# The page Plan folders

## What & why

A reader who comes from the first page has seen the plan folders as a tree that grows inside the project, beside its code. They do not yet know why the plan folders exist, why the plans form a tree, or how the tree relates to the code.

This plan holds the page at `/for-humans/what-a-project-holds/plan-folders`, from `content/80-for-humans/01-what-a-project-holds/02-plan-folders/index.md`.

The picture of the project that the figures draw is held by [project-picture.md](../../project-picture.md). One plan close up is held by [a-plan.md](a-plan.md).

## Approach

The page tells why the plan folders exist, what they are and what follows from them. It explains the highest level of the manual `engine/docs/recursive-planning/INSTRUCTIONS.md`. That level stands under What a plan is, The `coverage.json` and Information at different altitudes.

Its reader knows the terms of the pages before it: a project, `_rusu/`, the plan folders as a tree inside the project, the engine, and agents that arrive knowing nothing. The prose opens on the problem, which is that an agent arrives knowing nothing about the part of the project it is asked to work on.

The page has these headings, in this order.

1. **Why plan folders exist.** Small figures show the needs and play in turns.
2. **What the plan folders are.** One overview figure shows the thing itself. It follows the needs, so the reader already knows why the plan folders are necessary.
3. **The code and the split shape each other.** One figure shows a consequence of the plan folders.
4. **In depth.** A list links to the page below, and the text under it points to the pages that show the plan folders at work.

Every figure after those of the needs draws the picture of the project held by [project-picture.md](../../project-picture.md).

What a later page explains is left to that page, such as the markers, the cursor, memory, questions, commits, coverage, the stamp and drift. The figures name none of it beyond what the figures of the needs draw.

### Why plan folders exist

The plan folders are explained through the needs they answer. Each need has a figure of its own. The figures play in turns, as [turns.md](../../../site/figure-kit/turns.md) holds. Each has its own scene, composed for its one message, as the [MEMORY](MEMORY.md) holds. The needs stand in this order.

- **A place to plan.** Every agent needs a place to think a problem through that outlives its session.
    - Agent `a7f2` works inside a dotted coral box named "one session". A note with no title hangs beside the agent. A trail of coral dots, growing toward the note, joins the two.
    - The note holds the question "How do users sign in?", followed by ideas. Two ideas are tried and struck. The third, "sign-in first, then account", holds.
    - The session ends. The agent leaves and the note is gone. An empty dotted outline stays, which reads "gone with the session".
    - Then the same thinking is written down in a plan named `sign-in`. The plan stays after the agent has left.
- **A cold agent continues.** A stranger needs a plan that states only what is true now. It says what and why, the approach and where the work stands.
    - Agent `3c9e` arrives knowing nothing at the plan `sign-in`. The plan holds loose notes on what was tried, what might come later, what was done today and what may be next. A coral question mark rises beside the agent.
    - The notes take a frame of What & why, Approach and Where it stands. Each part has one line that is true now.
    - `3c9e` reads where the work stands, and that line lights up.
- **Several agents need structure.** Agents on one plan get in each other's way. A split by module gives each agent its own plan and each fact one place.
    - Agents `a7f2` and `3c9e` work from one plan, `website`, which flashes. Each writes how long sessions last. The plan now says both 30 days and 7 days, and both lines are ringed in coral.
    - The plan comes apart into `sign-in` and `account` under `website`. One agent stands beside each plan. Each plan has a small card with its own lines.
    - Then the card of `account` points to `sign-in` for sessions, along a dashed line with light running on it. The fact stands once, in `sign-in`.
- **Kept in sync with the code.** Each plan file is linked to the code it describes. When the code changes, the plan is brought back in line.
    - `sign-in` and `account` stand at the left, under the caption "plans". `src/sign-in/` and `src/account/` stand at the right, under the caption "code". A line with light running along it links each plan to its code.
    - Agent `e41b` changes the code of account, shown as a removed and an added line. The plan `account` is flagged as out of sync.
    - The agent brings the plan back in line, and the flag turns to a check.
    - At rest agent after agent does the same, each under a name of its own.

Before its turn a figure shows only its background, so the eye stays on the figure in focus.

One drawing of each figure serves both the wide and the phone composition. Each figure says one thing about the plan folders, so it leaves out the project around them.

### What the plan folders are

The figure shows the plan folders whole, inside a real nested project. Every part of it answers one of the needs. The parts come in the order of the needs. Each step names its need at the top right of the project, in the words of the figure of that need. The name pops as its part comes in. So a reader sees which need each part answers without the prose. At rest no need is named.

- **A place to plan.** The project appears with its own work. The plan folders appear beside that work with one plan file, `sign-in.md`.
- **A cold agent continues.** `sign-in.md` opens into a card that shows the frame every plan has. What & why reads "users sign in by email". Approach reads "one form, then links". Where it stands reads "form done, links next". The card and `sign-in.md` light up together as the card appears. At rest they light up again, in a turn of their own among the pairs.
- **Several agents need structure.** The rest of the tree pops in around `sign-in.md`.
- **Kept in sync with the code.** The lines from the plan files to their code come in.

On the wide composition the open plan stands at the left of the tree, inside the plan folders, with room between them. No line joins it to `sign-in.md`, because such a line would run through the lines of the tree. On the phone the open plan stands above the two columns, across the width of the project.

At rest each plan and the part it holds light up together in turn. The figure at rest is the complete picture that later pages zoom into.

### The code and the split shape each other

The plan folders make an agent think about the structure of the project and of its code. So the code is written in modules. The code shapes the plans in return. The figure draws the two columns of the picture for `payments/` alone, with rows of its own. It starts with `refunds.md` under `payments/`, linked to the code of refunds.

- **A plan comes first.** Agent `a7f2` is asked to add disputes. Before it writes code it decides where the plan goes, and `disputes.md` pops in under `payments/`.
- **The code follows the plan.** The plan stands alone, so the code is written as a module of its own, `disputes`, under `payments/` in the work. A line links the two.
- **The code pushes back.** The code of refunds grows into two concerns, cards and bank. It has outgrown its plan. The grown code and `refunds.md` are both ringed in coral. The one line from `refunds.md` now reaches a box of two pieces. On the wide composition the box reads "two concerns, one plan". So the reader sees the cause of the split that follows.
- **The plan follows the code.** `a7f2` splits the plan the same way and then leaves. `refunds.md` becomes the folder `refunds/` with `cards.md` and `bank.md`, each linked to its piece.

At rest each plan and its part light up together in turn. The two columns have one shape. The figure shows that shape as the result of the split and of the code pushing back, as the [README](README.md) holds.

### In depth

The contents list names A plan, with a short line of what it covers. How the list looks is held by [in-depth.md](../../in-depth.md). The text under the list points to two pages. Where to work shows how an agent finds its way in the plan folders. Keeping the plans true shows how the plans stay true.

## Steps

- [x] Build the page, the figures of its needs and its contents list.
- [x] Build the figures What the plan folders are and The code and the split shape each other.

## Open threads

No open threads yet.
