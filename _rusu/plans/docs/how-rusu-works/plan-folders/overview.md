# The page Plan folders

## What & why

A reader who comes from the first page has seen the plan folders as a tree that grows beside the project. They do not yet know why the plans form a tree, how the tree relates to the code, or how an agent uses it. This plan holds the page at `/how-rusu-works/plan-folders`, from `content/80-how-rusu-works/01-plan-folders/index.md`, which shows recursive planning whole. The manual it explains is `engine/docs/plans/INSTRUCTIONS.md`, at its highest level, under What a plan is, Information at different altitudes and Navigation. Each part in depth is held by the plan of its own page, listed in the [README](README.md).

## Approach

The page shows the shape of the plans and the promise they make. Its reader knows only the first page: a project, `_rusu/`, the plan folders as a tree beside the project, and agents that arrive knowing nothing. Its prose opens on the problem in one sentence: an agent arrives knowing nothing about the part of the project it is asked to work on.

The page has a heading for each of its figures. Under the first heading stand four small figures, which play in turns and together say why the plan folders exist. Each heading after it has one figure, which goes one step deeper than the one before. Each of those starts from the plan folders and the project as the first page leaves them, with the same names. It sets them side by side, the project on the left, and its phone composition sets the plan folders below the project. After the first figure a plan is named by its file, so the tree reads `README.md`, `website/` with `sign-in.md` and `account.md`, and `payments/` with `refunds.md`.

The last three figures share one scene. Inside the project's own work, `website/` holds sign-in above account, and `payments/` below it holds refunds, each piece at the right of its group. On the wide composition the plan folders stand at the top right and the project lower at the left, so the code of each plan file sits below the plan file. A line from a plan file to its code then runs down and across without crossing another line. On the phone the leaves `sign-in.md` and `account.md` share a row, and `refunds.md` stands one row lower under `payments/`, because three leaves do not fit side by side. A line there runs down under the tree, up the right side and into its code, the line of refunds innermost.

A plan and the part of the project it holds light up together, as a ring in `cyan` around each. A part that is added pops in `mint`.

### Why plan folders exist

The plan folders are explained through their needs. The user asked for the transformation they went through to be shown, so that "the plan folders overview will be explained through its need", and then asked to "split the figure into 4 subfigures and place them in a 2x2 grid", each taking "a part of the whole idea". So four separate figures stand under this heading, in the figures in turns of [figure-kit.md](../../inside/figure-kit.md). Each is composed for its one message alone, not as a slice of a shared scene, because the user asked that each "convey their own message clearly". The four are these, in the user's order.

- **A place to plan.** Every agent needs a place to think a problem through, one that outlives its session. Agent `a7f2` works inside a dotted coral box named one session. A note with no title hangs beside it, joined by a trail of coral dots that grow toward the note. In the note a question, How do users sign in?, is followed by ideas. Two are tried and struck, and the third, sign-in first, then account, holds. The session ends: the agent leaves and the note is gone, leaving an empty dotted outline that reads gone with the session. Then the same thinking stands written down in a plan named `sign-in`, and the plan stays after the agent has left. The user named it "a place to plan".
- **A cold agent continues.** A stranger needs the plan to say what and why, the approach and where the work stands, written as what is true now. Agent `3c9e` arrives knowing nothing at the plan `sign-in`, which holds loose notes in the past tense: what was tried, what might come later and what was done today. A coral question mark rises beside it. The notes take a frame: What & why, Approach and Where it stands, each with one line in the present tense. `3c9e` reads where the work stands, and that line lights up.
- **Several agents need structure.** Agents in each other's way on one plan, then a split by module with each fact in one place. Agents `a7f2` and `3c9e` work from one plan, `website`, which flashes. Each writes how long sessions last, and the plan says both 30 days and 7 days, both lines ringed in coral. The plan comes apart into `sign-in` and `account` under `website`, one agent beside each, each with a small card of its own lines. Then account's card points to sign-in for sessions, along a dashed line with light running on it, and the fact stands once, in sign-in.
- **Kept in sync with the code.** Each plan file is linked to the code it describes, and is brought back in line when the code changes. Under the captions plans and code, `sign-in` and `account` stand at the left, `src/sign-in/` and `src/account/` at the right, and a line with light running along it links each plan to its code. Agent `e41b` changes the code of account, a removed and an added line, and the plan account is flagged as out of sync. The agent brings the plan back in line, and the flag turns to a check. At rest agent after agent does the same, each under a name of its own.

Before its turn a figure shows only its background, so nothing draws the eye from the figure in focus. The user asked that the content of a figure "only load when it's focused". After its turn a figure stays at rest, in its finished state.

The user's history has a need between several agents and keeping in sync: that no agent should wait on another, so the parts are cut until each stands alone. The figures leave it out. The engine's manual names no step that removes a wait between parts. It has the modular split and a fact that lives in one plan while other plans link to it, and a link is still a dependency, so the need cannot be drawn plainly and truly.

Each of the four is drawn on one canvas 400 units wide, which serves both the wide and the phone width. On the wide screen two stand side by side, and on the phone they stand one under the other. None draws the project around the plan folders, because each says one thing, and the project is not part of it. The user once asked that "the plan folders live inside the project", and then that each figure convey its own message, which leaves the project out of these four.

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
