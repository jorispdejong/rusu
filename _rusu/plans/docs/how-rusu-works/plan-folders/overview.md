# The page Plan folders

## What & why

A reader who comes from the first page has seen the plan folders as a tree that grows beside the project. They do not yet know why the plans form a tree, how the tree relates to the code, or how an agent uses it. This plan holds the page at `/how-rusu-works/plan-folders`, from `content/80-how-rusu-works/01-plan-folders/index.md`, which shows recursive planning whole. The manual it explains is `engine/docs/plans/INSTRUCTIONS.md`, at its highest level, under What a plan is, Information at different altitudes and Navigation. Each part in depth is held by the plan of its own page, listed in the [README](README.md).

## Approach

The page shows the shape of the plans and the promise they make. Its reader knows only the first page: a project, `_rusu/`, the plan folders as a tree beside the project, and agents that arrive knowing nothing. Its prose opens on the problem in one sentence: an agent arrives knowing nothing about the part of the project it is asked to work on.

The page has four figures, each under a heading of its own. The first is the whole page at its highest level, and each one after it goes one step deeper. The first starts from a project without Rusu, as its section holds. Every figure after it starts from the plan folders and the project as the first page leaves them, with the same names. Every figure sets them side by side, the project on the left, and the phone composition sets the plan folders below the project. After the first figure a plan is named by its file, so the tree reads `README.md`, `website/` with `sign-in.md` and `account.md`, and `payments/` with `refunds.md`.

The last three figures share one scene. Inside the project's own work, `website/` holds sign-in above account, and `payments/` below it holds refunds, each piece at the right of its group. On the wide composition the plan folders stand at the top right and the project lower at the left, so the code of each plan file sits below the plan file. A line from a plan file to its code then runs down and across without crossing another line. On the phone the leaves `sign-in.md` and `account.md` share a row, and `refunds.md` stands one row lower under `payments/`, because three leaves do not fit side by side. A line there runs down under the tree, up the right side and into its code, the line of refunds innermost.

A plan and the part of the project it holds light up together, as a ring in `cyan` around each. A part that is added pops in `mint`.

### Why plan folders exist

The first figure is the whole page at its highest level. It explains the plan folders through their need, as the transformation they went through. The user asked for it to "convey the transformation it went through", so that "the plan folders overview will be explained through its need". Each stage starts from a need the agents of the example run into, and the plan folders change to meet it. What a stage adds stays, so the drawing at rest is the plan folders as every need has shaped them.

The figure starts from a project without Rusu and draws the plan folders out of the work of one agent. The user steered it to begin in the project: "Show a project without rusu, with website/ and payments/", with an agent at work in `website/` on "Sign-in & account", and then the thinking pulled out into "a plan folders dotted box". A plan in this figure carries the name of its work, such as Sign-in & account, never a file name, because the reader has not yet seen why a plan is a file. These are the stages.

- **An agent has a large task.** The project holds `website/` and `payments/`, and no plan folders. Inside `website/` stands one box, `sign-in & account`, and agent `a7f2` works at it. Its thinking hangs beside it as a note tied to the agent by a dotted coral thread. An idea is typed into the note and struck, and the next is typed under it.
- **The thinking needs a place of its own.** The note lets go of the agent and travels into a dotted box, plan folders, which appears around it. There it is one plan, a card named Sign-in & account, holding the same two lines. There is no tree yet.
- **Another agent must be able to continue.** `a7f2` leaves, and the plan stays. Agent `3c9e` arrives knowing nothing and reads it. The loose notes get their frame: What & why, with "user accounts", and Approach, with "sign-in first". The struck idea is gone, because a plan states what is true now.
- **Several agents at once.** `a7f2` comes back, and the two agents crowd the one plan, which flashes coral. The plan comes apart into `sign-in` and `account` under a `website` branch, one agent on each. The tree appears here for the first time.
- **A result, not a need.** The agents leave. In the project, the box `sign-in & account` comes apart the same way into `sign-in` and `account`, and the plan folders get a `payments` branch for `payments/`. The plans have the shape of the project, as a result of the split, as the [MEMORY](MEMORY.md) holds.

At rest each plan and the part of the project it holds light up together in turn: `website` with `website/`, `sign-in` with sign-in, `account` with account, and `payments` with `payments/`. The story ends there. Keeping the plans and the code in sync is left to its own page.

The user's history has a stage between several agents and the result: that no agent should wait on another, so the parts are cut until each stands alone. The figure leaves it out. The engine's manual names no step that removes a wait between parts. It has the modular split and a fact that lives in one plan while other plans link to it, and a link is still a dependency, so the stage cannot be drawn plainly and truly.

The figure has compositions of its own. On the wide one the project stands at the left and the plan folders at the right, and the note hangs between them. On the phone the plan folders stand below the project, and the note hangs under the agent at the top of their space.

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
