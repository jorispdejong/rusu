# The page Plan folders

## What & why

A reader who comes from the first page has seen the plan folders as a tree that grows beside the project. They do not yet know why the plans form a tree, how the tree relates to the code, or how an agent uses it. This plan holds the page at `/how-rusu-works/plan-folders`, from `content/80-how-rusu-works/01-plan-folders/index.md`, which shows recursive planning whole. The manual it explains is `engine/docs/plans/INSTRUCTIONS.md`, at its highest level, under What a plan is, Information at different altitudes and Navigation. Each part in depth is held by the plan of its own page, listed in the [README](README.md).

## Approach

The page shows the shape of the plans and the promise they make. Its reader knows only the first page: a project, `_rusu/`, the plan folders as a tree beside the project, and agents that arrive knowing nothing. Its prose opens on the problem in one sentence: an agent arrives knowing nothing about the part of the project it is asked to work on.

The page has four figures, each under a heading of its own, each one step deeper. Every figure starts from the plan folders and the project as the first page leaves them, with the same names, and sets them side by side, the project on the left. The phone composition sets the plan folders below the project. A plan is named by its file, so the tree reads `README.md`, `website/` with `sign-in.md` and `account.md`, and `payments/` with `refunds.md`.

The four figures share one scene. Inside the project's own work, `website/` holds sign-in above account, and `payments/` below it holds refunds, each piece at the right of its group. On the wide composition the plan folders stand at the top right and the project lower at the left, so the code of each plan file sits below the plan file. A line from a plan file to its code then runs down and across without crossing another line. On the phone the leaves `sign-in.md` and `account.md` share a row, and `refunds.md` stands one row lower under `payments/`, because three leaves do not fit side by side. A line there runs down under the tree, up the right side and into its code, the line of refunds innermost.

A plan and the part of the project it holds light up together, as a ring in `cyan` around each. A part that is added pops in `mint`.

### A plan splits into its parts

Every piece of work is a plan, and a plan splits into the plans of its parts. Only plans are drawn, and the project's own work stands empty.

- The plan folders hold one plan, the root `README.md`, for the whole project as one thing to build.
- It splits into a plan for the website and a plan for payments, the files `website.md` and `payments.md`.
- The website splits again, into sign-in and account, so `website.md` becomes the folder `website/` with `sign-in.md` and `account.md` inside.
- Payments first stands as one file, `payments.md`. When refunds comes in, it needs a part of its own, so `payments.md` becomes the folder `payments/` with `refunds.md` inside.

A plan with parts of its own is a plan folder, and a plan with none is a plan file. At rest each folder lights up in turn with the plans it splits into.

### The code follows the split

Each plan file is one modular piece of work. As each is built, its code lands in the project in a place of its own, so the project's own work takes the shape of the tree. sign-in, account and refunds are built in turn, and `website/` and `payments/` appear in the project with their first piece. The lines between each plan file and its code appear only at the end, as the result, and at rest light runs along them. The resemblance is shown as what follows from the split, never as a rule, as the [MEMORY](MEMORY.md) holds.

### From the project down to the code

One path runs through the tree: the root `README.md`, then `payments/`, then `refunds.md`, then the code of refunds. Each level is narrower and more precise. The root holds the whole project, a folder one area, a plan file the intent and design of one piece, and the code the raw implementation. The plan holds the why, which the code cannot show, and the code is the final truth of what the project does.

At each level the plan and the part it holds light up, and the light on the project narrows: the whole of the project's own work, then `payments/`, then refunds. The edges of the path light up as it is walked. The code of refunds is a small card of code lines that pops beside refunds, with the line from `refunds.md` to it. At rest the four levels light up in turn.

### An agent reads down the tree

An agent arrives with a request about refunds and knows nothing. It reads down the tree to `refunds.md`, works on refunds in the project, and comes back to leave the plan true, and a check pops on it. The next agent, `3c9e`, arrives and reads down to what it left. At rest agent after agent walks the same path, each under a name of its own.

The figures hide their narrated line. They name nothing a page below explains, such as the sections of a README, the markers, the cursor, memory, questions, commits, coverage, the stamp or drift.

Below the figures stands the contents list under the heading In depth, as on the first page. It lists A plan, What is true now, Memory and questions, Plans bound to code, A session and Git in that order, each with a short line of what it covers and a link to its address as the [README](README.md) gives it.

## Steps

- [x] Build the page, its four figures and its contents list.

## Open threads

No open threads yet.
