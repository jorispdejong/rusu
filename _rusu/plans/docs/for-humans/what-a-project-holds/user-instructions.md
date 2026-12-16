# The user instructions

## What & why

More than one person works on a project, and some of what an agent must know holds for one of them only. The first page shows the user's own blocks in an outline of their own, and names them only. A reader does not yet know what the user instructions hold, or how they differ from the other instructions. This plan holds the page at `/for-humans/what-a-project-holds/user-instructions`, from `content/80-for-humans/01-what-a-project-holds/04-user-instructions.md`. The manual it explains is `engine/docs/SELF_MAINTENANCE.md`, on the project and the user. The design of the user instructions in the engine is held by [user-instructions/](../../../engine/user-instructions/README.md). How an agent reaches `USER.md` is held by [where-to-start.md](../using-it/where-to-start.md).

## Approach

The user instructions are held by `USER.md`, apart from what every user shares. The page has two figures, each under a heading of its own: Three kinds of instructions, and Set up once. Its figures live in `src/visual/pages/for-humans/what-a-project-holds/user-instructions/`. What every user needs on a fresh clone is in the runbook, and the page links to it on The project instructions.

A tool outside the project that one user has is told on this page, as the [README](../README.md) of the section holds.

### Three kinds of instructions

The user asked for "a new figure on that page that shows the differences between the types of instructions and their relations very clearly". The figure draws what the manual of self-maintenance states about the project and the user.

- **The difference is who an instruction holds for.** The three kinds stand as building blocks, the base at the bottom. The Rusu engine is one band with the note "the same in every project". The project instructions are one band on it with the note "committed, for every user". The user instructions stand on top as two outlines, one per user, each with the note "ignored by git". One band against two outlines shows what is shared and what is one user's.
- **The relation is a need and its answer.** A block in the project band says that a convention needs a test user, the user's own example. A line runs from it to each user's outline, where a block holds that user's test user.
- **Where the two disagree, the user instruction holds, for that user.** A block in the project band says the project designs in Paper. A block in the outline of user B says that user designs in code, and a line runs from it down to the block of the project. The block of the project stays as it is.
- **Two agents read the same two bands and one outline each.** Agent `a7f2` stands by user A and agent `e41b` by user B. On arrival each reads the engine, the project instructions and the outline of its own user. Then a check pops on the way of designing it follows, for `a7f2` on the block of the project and for `e41b` on the block of user B.

The story builds in this order: the engine, the project instructions, the two users with their `USER.md`, the need, the two answers, the disagreement, the agent of the first user, and the agent of the second.

Each user outline has two rows, and the second row of user A is empty. In the wide composition the two users stand side by side above the bands, and the notes stand above the right end of each outline. In the tall composition the two users still stand side by side, with their blocks stacked, and each note stands inside the bottom of its outline. In both, the line from the block of user B to the block of the project runs straight down, clear of the lines of the need.

The two users are called user A and user B, as the user asked: "Just say user A and user B."

### Set up once

The section's README holds that a point only the prose makes is drawn into a figure. New project draws the first user of a project, as [add-to-project/](../add-to-project/README.md) holds. This figure draws a user who clones the project later. It draws what `SET_UP_USER.md` and the notice of the `rusu` command state, as [user-setup.md](../../../engine/user-instructions/user-setup.md) holds.

- **The clone.** User B clones the project. The engine stands with `SET_UP_USER.md`, and the project with `PROJECT.md` and the block "needs a test user", noted "committed, cloned". The outline of user B reads "no USER.md yet", noted "ignored by git".
- **The notice.** Agent `e41b` runs `rusu plans find refunds`. The output shows the plan found, and ends with "this user is not set up yet: run rusu init before any other work".
- **`rusu init`.** The output reads "installed the git hook" and "this user is not set up yet: read SET_UP_USER.md and follow it".
- **The guide.** The agent reads `SET_UP_USER.md`, then `PROJECT.md`, because it first tells the user what the project is.
- **The need.** The block "needs a test user" flashes, because the agent finds what the project needs from each user before it asks.
- **One question.** A coral note named one question holds three parts: "how you work with me", "your machine" and "what the project needs from you". User B skips their machine, so that line is struck and the other two get a check.
- **The write.** The pill of the kit shows yes by user B. The block "test user: b" pops into the outline of user B, and `USER.md` pops in last.
- **Set up.** The agent runs the same command again, and the output shows only the plan found.

At rest the agent stays by the command. In the wide composition user B, the project and the engine stack at the left, and the command, its output and the question stand at the right. In the tall composition the command and its output stand on top, then user B, the question, the project and the engine. The worktree, the secret and the subagent of the guide are left out, because the point of the figure is how a user without `USER.md` comes to have one.

## Steps

- [x] Write the page.
- [x] Build the figure of the three kinds of instructions.
- [x] Build the figure Set up once.
- [x] The user reviews the figure Set up once.
- [ ] The user reviews the figure Three kinds of instructions.

## Open threads

- How the page tells a tool outside the project that one user has.
