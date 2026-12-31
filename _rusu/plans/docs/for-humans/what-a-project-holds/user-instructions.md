# The user instructions

## What & why

More than one person works on a project, and some of what an agent must know holds for one of them only. The first page draws the blocks of the user in a separate outline, and only names them. A reader does not yet know what the user instructions hold, or how they differ from the other instructions. This plan holds the page at `/for-humans/what-a-project-holds/user-instructions`, from `content/80-for-humans/01-what-a-project-holds/04-user-instructions.md`. The page explains what the manual `engine/docs/SELF_MAINTENANCE.md` says about the project and the user. [user-instructions/](../../../engine/user-instructions/README.md) holds the design of the user instructions in the engine. [where-to-start.md](../using-it/where-to-start.md) holds how an agent reaches `USER.md`.

## Approach

The figures draw a user as the outline that [example.md](../example.md) holds. `USER.md` holds the user instructions, apart from what every user shares. The page has the figures Three kinds of instructions, A tool only one user has, and Set up once. Each stands under a heading of its own. What every user needs on a fresh clone is in the runbook. The page The project instructions explains the runbook, as [overview.md](project-instructions/overview.md) holds, and this page links there.

### Three kinds of instructions

The figure shows how the kinds of instructions differ and how they relate. It draws what `SELF_MAINTENANCE.md` states about the project and the user.

- **The difference is who an instruction holds for.** The kinds stand as building blocks, the base at the bottom. The Rusu engine is one band, which holds recursive planning and self-maintenance. Its note reads "the same in every project". The project instructions are one band on top of it, which holds `PROJECT.md` and the conventions. Its note reads "committed, for every user". The user instructions stand on top as two outlines, one per user. The note of each outline reads "ignored by git". So a band is shared by every user, and an outline belongs to one user.
- **The relation is a need and its answer.** A block in the project band says that a convention needs a test user. A short line joins this block to the block of the conventions. Another line runs from it to the outline of each user, where a block holds the test user of that user.
- **Where the two disagree, the user instruction holds, for that user.** A block in the project band says that the project designs in Paper. A block in the outline of user B says that this user designs in code. A line runs from it down to the block of the project, which stays as it is.
- **Two agents read the same two bands and one outline each.** Agent `a7f2` stands by user A and agent `e41b` by user B. On arrival each reads the engine, the project instructions and the outline of its own user. Then a check pops on the block about design that the agent follows. For `a7f2` that is the block of the project, and for `e41b` the block of user B. At rest each agent stays by its user.

The story builds in this order: the engine, the project instructions, the two users with their `USER.md`, the need, the two answers, the disagreement, the agent of the first user, and the agent of the second.

In the outline of user A, the place of the block about design is empty. In both compositions the two users stand side by side above the bands. In the wide composition each note stands above the right end of its outline. In the tall composition the blocks of a user are stacked, and each note stands inside the bottom of its outline. In both compositions the line from the block of user B to the block of the project runs straight down, clear of the lines of the need.

### A tool only one user has

The figure goes a step deeper into a need and its answer. The need is a tool that stands on the machine of one user, as [user-md.md](../../../engine/user-instructions/user-md.md) holds. The tool is Paper, which the first page draws outside the project.

- **The project states both ways.** An outline named "a convention" holds the blocks "with Paper: design there first" and "without it: design in code". Its note reads "committed, for every user". So the convention stays true for every user.
- **Each user says whether they have the tool.** User A and user B each have an outline with `USER.md` and the note "ignored by git". The block of user A reads "has Paper", and that of user B reads "has no Paper".
- **The tool stands beside the project.** A dashed place named outside holds `paper.design`, and a line runs to it from the block of user A only.
- **The answer picks the rule.** A line runs from each user to the rule that holds for them.
- **Two agents read the same convention.** Agent `a7f2` reads the convention and the outline of user A. A check pops on the first rule, and the agent goes on to `paper.design`. Agent `e41b` reads the convention and the outline of user B, and a check pops on the second rule.

The story builds in the order of this list. The tool appears together with the block of user A, before the block of user B. At rest `a7f2` stands by the tool and `e41b` by user B.

In the wide composition the outside stands left of the project. In the project the users stand side by side above the convention. In the tall composition the outside stands above the project. There the two rules stand one under the other, shifted sideways, so the line of user B reaches its rule without crossing the other.

The prose adds what an agent does when `USER.md` does not say whether the user has the tool, as [user-md.md](../../../engine/user-instructions/user-md.md) holds under A need without an answer.

### Set up once

The figure shows how a user without `USER.md` gets one, and draws only the parts of the guide that lead there. The user in it clones a project that is already set up. The first user of a project is set up together with the project. The figure draws what `SET_UP_USER.md` and the notice of the `rusu` command state, as [user-setup.md](../../../engine/user-instructions/user-setup.md) holds.

- **The clone.** User B clones the project. The engine holds `SET_UP_USER.md`. The project holds `PROJECT.md` and the block "needs a test user", with the note "committed, cloned". The outline of user B reads "no USER.md yet", with the note "ignored by git".
- **The notice.** Agent `e41b` runs `rusu plans find refunds`. The output shows the plan it found, and ends with "this user is not set up yet: run rusu init before any other work".
- **`rusu init`.** The output reads "installed the git hook" and "this user is not set up yet: read SET_UP_USER.md and follow it".
- **The guide.** The agent reads `SET_UP_USER.md`, then `PROJECT.md`. It needs `PROJECT.md` because it first tells the user what the project is.
- **The need.** The block "needs a test user" flashes, because the agent finds what the project needs from each user before it asks.
- **One question.** A coral note named "one question" lists the parts "how you work with me", "your machine" and "what the project needs from you". User B skips "your machine", so that line is struck. The other lines get a check.
- **The write.** The agent says what it will write, and writes it once user B agrees. The pill of the figure kit shows this yes beside user B. The block "test user: b" pops into the outline of user B, and `USER.md` pops in last.
- **Set up.** The agent runs the same command again, and the output shows only the plan it found. Then the agent reads the outline of user B, because every session of a user who is set up reads `USER.md`.

At rest the agent stands by the command. In the wide composition user B, the project and the engine stack at the left, and the command, its output and the question stand at the right. In the tall composition the command and its output stand on top, then user B, the question, the project and the engine.

## Steps

- [x] Write the page.
- [x] Build the figure of the three kinds of instructions.
- [x] Build the figure Set up once.
- [x] Build the figure A tool only one user has.
- [x] The user reviews the figure Set up once.
- [x] The user reviews the figure Three kinds of instructions.
- [x] The user reviews the figure A tool only one user has.

## Open threads

No open threads yet.
