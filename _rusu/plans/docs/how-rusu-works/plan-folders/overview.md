# The page Plan folders

## What & why

A reader who comes from the first page has seen the plan folders as a tree that grows beside the project. They do not yet know why the plans form a tree, how the tree relates to the code, or how an agent uses it. This plan holds the page at `/how-rusu-works/plan-folders`, from `content/80-how-rusu-works/01-plan-folders/index.md`, which shows recursive planning whole. The manual it explains is `engine/docs/plans/INSTRUCTIONS.md`, at its highest level, under What a plan is, Information at different altitudes and Navigation. Each part in depth is held by the plan of its own page, listed in the [README](README.md).

## Approach

The page tells why the plan folders exist, what they are, what they give an agent and what follows from them. Its reader knows only the first page: a project, `_rusu/`, the plan folders as a tree beside the project, and agents that arrive knowing nothing. Its prose opens on the problem in one sentence: an agent arrives knowing nothing about the part of the project it is asked to work on.

The page has five headings, in this order.

1. **Why plan folders exist.** The needs, as four small figures that play in turns.
2. **What the plan folders are.** The thing, as one overview figure. The user asked for it: "now they know why the plan folders are necessary, and here is what it is."
3. **One path down.** What the plan folders give an agent, on the same picture as the overview.
4. **The code and the split shape each other.** A consequence of the plan folders, which the user added: they force the agents "to think about the structure of the both the project and the code", so the code is written in modules, and the code structure follows the plan folders structure.
5. **In depth.** The pages below, grouped under the four needs.

Every figure after the first four draws one project that holds everything: its own work and, beside it, the plan folders. The user said "the plan folders live inside the project", and asked to "put the plan folders next to those parts of the project, all inside a project". In these figures a plan is named by its file, so the tree reads `README.md`, `website/` with `sign-in.md` and `account.md`, and `payments/` with `refunds.md`.

A plan and the part of the project it holds light up together, as a ring in `cyan` around each. A part that is added pops in `mint`. The figures hide their narrated line.

### Why plan folders exist

The plan folders are explained through their needs. The user asked for the transformation they went through to be shown, so that "the plan folders overview will be explained through its need", and then asked to "split the figure into 4 subfigures and place them in a 2x2 grid", each taking "a part of the whole idea". So four separate figures stand under this heading, in the figures in turns of [figure-kit.md](../../inside/figure-kit.md). Each is composed for its one message alone, not as a slice of a shared scene, because the user asked that each "convey their own message clearly". The four are these, in the user's order.

- **A place to plan.** Every agent needs a place to think a problem through, one that outlives its session. Agent `a7f2` works inside a dotted coral box named one session. A note with no title hangs beside it, joined by a trail of coral dots that grow toward the note. In the note a question, How do users sign in?, is followed by ideas. Two are tried and struck, and the third, sign-in first, then account, holds. The session ends: the agent leaves and the note is gone, leaving an empty dotted outline that reads gone with the session. Then the same thinking stands written down in a plan named `sign-in`, and the plan stays after the agent has left. The user named it "a place to plan".
- **A cold agent continues.** A stranger needs the plan to say what and why, the approach and where the work stands, written as what is true now. Agent `3c9e` arrives knowing nothing at the plan `sign-in`, which holds loose notes in the past tense: what was tried, what might come later and what was done today. A coral question mark rises beside it. The notes take a frame: What & why, Approach and Where it stands, each with one line in the present tense. `3c9e` reads where the work stands, and that line lights up.
- **Several agents need structure.** Agents in each other's way on one plan, then a split by module with each fact in one place. Agents `a7f2` and `3c9e` work from one plan, `website`, which flashes. Each writes how long sessions last, and the plan says both 30 days and 7 days, both lines ringed in coral. The plan comes apart into `sign-in` and `account` under `website`, one agent beside each, each with a small card of its own lines. Then account's card points to sign-in for sessions, along a dashed line with light running on it, and the fact stands once, in sign-in.
- **Kept in sync with the code.** Each plan file is linked to the code it describes, and is brought back in line when the code changes. Under the captions plans and code, `sign-in` and `account` stand at the left, `src/sign-in/` and `src/account/` at the right, and a line with light running along it links each plan to its code. Agent `e41b` changes the code of account, a removed and an added line, and the plan account is flagged as out of sync. The agent brings the plan back in line, and the flag turns to a check. At rest agent after agent does the same, each under a name of its own.

Before its turn a figure shows only its background, so nothing draws the eye from the figure in focus. The user asked that the content of a figure "only load when it's focused". After its turn a figure stays at rest, in its finished state.

The user's history has a need between several agents and keeping in sync: that no agent should wait on another, so the parts are cut until each stands alone. The figures leave it out. The engine's manual names no step that removes a wait between parts. It has the modular split and a fact that lives in one plan while other plans link to it, and a link is still a dependency, so the need cannot be drawn plainly and truly.

Each of the four is drawn on one canvas 400 units wide, which serves both the wide and the phone width. On the wide screen two stand side by side, and on the phone they stand one under the other. None draws the project around the plan folders, because each says one thing, and the project is not part of it.

### The picture of the project

The figures under What the plan folders are and One path down share one picture of the project. One project box holds two columns. At the left the plan folders, a dotted box, hold the tree as a file tree, each plan one row lower and indented under its folder: `README.md`, `website/`, `sign-in.md`, `account.md`, `payments/` and `refunds.md`. At the right the project's own work, named code on the row of `README.md`, holds `website/` with sign-in and account, and `payments/` with refunds. Each plan stands on the row of the part it holds: a folder level with the name of its group, a plan file level with its piece. So the line from a plan file to its code runs straight across, and no two lines cross.

The overview adds an open plan, `sign-in.md`, which One path down leaves out, because it has no role on the path. On the wide composition the open plan stands at the left of the tree, inside the plan folders, with room between them. No line joins it to `sign-in.md`, because such a line would run through the tree's own lines: the card and `sign-in.md` light up together instead. On the phone the open plan stands above the two columns, across the width of the project. One path down, without it, draws the same two columns in a narrower project.

### What the plan folders are

The figure shows the plan folders whole, inside a real nested project. Every part of it answers one of the four needs, and it builds in the order of the grid above it.

- **A place to plan.** The project appears with its own work, and the plan folders appear beside it with one plan file, `sign-in.md`.
- **A cold agent continues.** `sign-in.md` opens into a card that shows the frame every plan has: What & why, with users sign in by email; Approach, with one form, then links; Where it stands, with the form done, links next. As the card appears, it and `sign-in.md` light up together, and they take a turn of their own among the pairs at rest.
- **Several agents need structure.** The rest of the tree pops in: the root `README.md`, the folder `website/` with `account.md` beside `sign-in.md`, and the folder `payments/` with `refunds.md`.
- **Kept in sync with the code.** A line runs from each plan file to its code, with light running along it.

At rest each plan and the part it holds light up together in turn: `README.md` with the whole of the project's own work, each folder with its group and each plan file with its piece. The rest is the complete picture that the pages below zoom into.

### One path down

On the same picture an agent shows what the plan folders give it. Agent `a7f2` is asked about refunds and knows nothing. It reads the root `README.md`, and the whole of the project's own work lights up with it. It reads `payments/`, and only `payments/` lights up. It reads `refunds.md`, and only refunds lights up. Then it walks the line to the code of refunds. Each level is narrower and more precise, and the plans off the path fade from the second level on, left unread. At rest the four levels light up in turn. How a session starts and ends is left to the page A session.

### The code and the split shape each other

The figure shows the user's consequence: the plan folders make an agent think about the structure of the project and of its code, so the code is written in modules, and each shapes the other. It zooms into `payments/` in the same two columns inside one project: the plan folders at the left, the project's own work at the right, each plan level with its part.

- **A plan comes first.** Agent `a7f2` is asked to add disputes. Before it writes code, it decides where the plan goes, and `disputes.md` pops in under `payments/`.
- **The code follows the plan.** The plan stands alone, so the code of disputes is written as a module of its own, `disputes`, under `payments/` in the work, and a line links the two.
- **The code pushes back.** The code of refunds grows into two concerns, cards and bank. It has outgrown its plan, and the figure says so: the grown code and `refunds.md` are both ringed in coral, the one line from `refunds.md` now reaches a box of two pieces, and on the wide composition the box reads two concerns, one plan. So the split that follows has a cause.
- **The plan follows the code.** `refunds.md` becomes the folder `refunds/` with `cards.md` and `bank.md`, each linked to its piece.

At rest each plan and its part light up together in turn, and the two columns have one shape. The shape is shown as what follows from the split and from the code pushing back, never as a rule, as the [MEMORY](MEMORY.md) holds.

### In depth

Below the figures stands the contents list under the heading In depth, as on the first page. Its pages are grouped under the four needs, each group under the name of its need, and each page with a short line of what it covers and a link to its address as the [README](README.md) gives it.

- **A place to plan:** A plan.
- **A cold agent continues:** What is true now, and Memory and questions.
- **Several agents need structure:** A session, and Git.
- **Kept in sync with the code:** Plans bound to code.

Beyond what the figures of the needs draw, the figures name nothing a page below explains, such as the markers, the cursor, memory, questions, commits, coverage, the stamp or drift.

## Steps

- [x] Build the page, the four figures of its needs and its contents list.
- [x] Build the figures What the plan folders are, One path down, and The code and the split shape each other, and group the contents list under the needs.

## Open threads

No open threads yet.
