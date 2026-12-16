# The project instructions

## What & why

The first page shows `PROJECT.md` as a block on the engine, and the conventions as blocks added on top. A reader does not yet know what the project instructions hold, who they are for, or when each is read. This plan holds the page at `/for-humans/what-a-project-holds/project-instructions`, from `content/80-for-humans/01-what-a-project-holds/03-project-instructions/index.md`. The manual it explains is `engine/docs/HOW_TO_WRITE_PROJECT_MD.md`. The design of the project manual is held by [project-md.md](../../../../engine/project-instructions/project-md.md). The conventions in depth are held by [conventions.md](conventions.md).

## Approach

The page opens on the problem. The engine is the same in every project, so it holds no rule of one project. The project instructions say how this project wants its work done. They are committed, so they hold for every user. The runbook of the project, which [project-md.md](../../../../engine/project-instructions/project-md.md) holds, is told on this page as part of what `PROJECT.md` opens with. The page after this one, held by [user-instructions.md](../user-instructions.md), tells that a user instruction holds over a project instruction for its own user.

The page has two figures, each under a heading of its own. It closes with a contents list under In depth, which names Conventions. Its figures live in `src/visual/pages/for-humans/what-a-project-holds/project-instructions/`.

The figures are a first proposal, drawn from what the engine's manual on writing `PROJECT.md` and its plans state. Both use the example of the section. It is a shop with a website and payments, with the conventions `testing.md` and `issues.md` of the first page, and the plan of refunds.

### What `PROJECT.md` holds

The figure opens `PROJECT.md` as a sheet. It fills the sheet one part at a time, in the order of the manual's template.

- **The base.** The Rusu engine stands under the sheet as a dotted outline with recursive planning and self-maintenance, noted "the same in every project". The sheet carries the note "committed, for every user" above it.
- **What the project is.** The sheet opens with one sentence, "A shop, with a website and payments.", and a link line, `plans/README.md`. The plan folders pop in beside it, holding only the root plan. A flow runs from the link line to the root plan.
- **The runbook.** A second link line follows, `docs/SET_UP_THIS_PROJECT.md`. The runbook pops in as a block of the project's colour, noted "sets up a fresh clone". A flow runs from the link line to the block. The block is the project's own, although the file stands among the manuals of the engine.
- **A section of the project's own.** Git, with the rule that work is committed on main, and the note "the project's own".
- **Checks.** One line of the checks, with the note "named by the engine" in blue.
- **Conventions.** Two link lines, "when testing a flow, read testing.md" and "when tracking work, read issues.md", with the note "named by the engine". An outline named conventions pops in with the two files as blocks. A flow runs from each line to its block.
- **Every session reads it.** Agent `a7f2` arrives beside the sheet and reads it from top to bottom. The sheet carries the note "every session".

At rest agent after agent arrives and reads the whole sheet. In the wide composition the plan folders stand right of the sheet, at the height of the link line. The runbook stands under them at the height of its line, with its note below it. The conventions stand right of it at the height of their lines. So each flow runs straight across. In the tall composition the plan folders stand at the top, and the runbook under them at the left. Its note and the note "committed, for every user" stand between the runbook and the sheet. The flow of the runbook runs up at the left, and the flow of the root plan at the right, clear of both notes. The conventions stand below the sheet. One short flow joins each of them to the sheet. The engine stands at the bottom.

### Every agent reads every line

The figure shows what follows from every session reading `PROJECT.md`. That file holds only the rules the whole project holds to. The figure draws where the other rules go, as [project-md.md](../../../../engine/project-instructions/project-md.md) holds. A rule for one kind of work is a convention. A fact about one part of the project is in the plan of that part.

- **Three homes, each with its reader.** `PROJECT.md`, noted "read in every session". `testing.md`, marked convention and noted "read when testing a flow". `refunds.md`, marked plan and noted "read for work on refunds". Each is a sheet with room for one line. Each appears at a step of its own.
- **Three rules to write down.** Agent `a7f2` stands by a coral note with three lines to write down.
- **Each rule goes where its readers are.** "work is committed on main" travels into `PROJECT.md`, because any agent can break it. "tests run on a fresh database" travels into `testing.md`. "refunds go back to the card" travels into `refunds.md`. Each line is struck in the note once it has left.

At rest two agents arrive in laps. Each reads `PROJECT.md`, then the one home its own work needs. `3c9e` reads `testing.md`, and `e41b` reads `refunds.md`. The wide composition sets the note above the three homes side by side. The tall composition stacks the note and the three homes.

The three homes are all committed, so each holds for every user. A rule of one user, such as the test user, has its home in the user instructions.

## Steps

- [x] Write the page.
- [x] List the page below it.
- [x] Build the figures What `PROJECT.md` holds and Every agent reads every line.
- [ ] The user reviews the figures.
