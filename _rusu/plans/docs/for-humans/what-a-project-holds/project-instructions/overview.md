# The project instructions

## What & why

The first page shows `PROJECT.md` as a block on the engine, and the conventions as blocks added on top. A reader does not yet know what the project instructions hold, who they are for, or when each is read. This plan holds the page at `/for-humans/what-a-project-holds/project-instructions`, from `content/80-for-humans/01-what-a-project-holds/03-project-instructions/index.md`. The manual it explains is `engine/docs/HOW_TO_WRITE_PROJECT_MD.md`. The design of the project manual is held by [project-md.md](../../../../engine/project-instructions/project-md.md). The conventions in depth are held by [conventions.md](conventions.md). What holds for one user only is held by [user-instructions.md](../user-instructions.md). So is the rule that it goes before a project instruction for that user.

## Approach

The page opens on the problem. The engine is the same in every project, so it holds no rule of one project. The project instructions say how this project wants its work done. They are committed, so they hold for every user. `PROJECT.md` opens with a link to the runbook of the project, so this page explains the runbook too. The design of the runbook is held by [project-md.md](../../../../engine/project-instructions/project-md.md).

The page has two figures, each under a heading of its own. It closes with a contents list under In depth, which names Conventions. The figures live in `src/visual/pages/for-humans/what-a-project-holds/project-instructions/`.

The figures show what the engine states in its plans and in its manual on writing `PROJECT.md`. Both use the example of the section, with the conventions `testing.md` and `issues.md` of the first page.

### What `PROJECT.md` holds

The figure opens `PROJECT.md` as a sheet. It fills the sheet one part at a time, in the order of the manual's template.

- **The base.** The Rusu engine stands under the sheet as a dotted outline with recursive planning and self-maintenance. It is noted "the same in every project". The head of the sheet is noted "every session". Above the sheet stands the note "committed, for every user".
- **What the project is.** The sheet opens with one sentence, "A shop, with a website and payments.", and a link line, `plans/README.md`. The plan folders pop in beside it, holding only the root plan. A flow runs from the link line to the root plan.
- **The runbook.** A second link line follows, `docs/SET_UP_THIS_PROJECT.md`. The runbook pops in as a block. It has the project's colour because it belongs to the project, as [project-md.md](../../../../engine/project-instructions/project-md.md) holds. The block is noted "sets up a fresh clone". A flow runs from the link line to the block.
- **A section of the project's own.** The section Git follows, with the rule that work is committed on main. It carries the note "the project's own".
- **Checks.** The section Checks holds one line, "bun run test, then bun run build". It carries the note "named by the engine" in blue.
- **Conventions.** The section Conventions holds two link lines, "when testing a flow, read testing.md" and "when tracking work, read issues.md". It carries the note "named by the engine". An outline named conventions pops in with the two files as blocks. A flow runs from each line to its block.
- **Every session reads it.** Agent `a7f2` arrives beside the sheet and reads it from top to bottom.

At rest agent after agent arrives and reads the whole sheet. In the wide composition the plan folders stand right of the sheet, beside their link line. The flow to the root plan bends up to it. The runbook stands under the plan folders at the height of its line, with its note below it. The conventions stand right of the sheet at the height of their lines. So the flows of the runbook and the conventions run straight across. In the tall composition the plan folders stand at the top, and the runbook under them at the left. Its note and the note "committed, for every user" stand between the runbook and the sheet. The flow of the runbook runs up at the left, and the flow of the root plan at the right, clear of both notes. The conventions stand below the sheet. One short flow joins each of them to the sheet. The engine stands at the bottom.

### Every agent reads every line

The figure shows what follows from every session reading `PROJECT.md`. It draws which rules belong in that file and where the others go, as [project-md.md](../../../../engine/project-instructions/project-md.md) holds.

- **Three homes, each with its reader.** `PROJECT.md` is noted "read in every session". `testing.md` is marked convention and noted "read when testing a flow". `refunds.md` is marked plan and noted "read for work on refunds". Each home is a sheet with room for one line, and appears at a step of its own.
- **Three rules to write down.** Agent `a7f2` stands by a coral note with three lines to write down.
- **Each rule goes where its readers are.** "work is committed on main" travels into `PROJECT.md`, because any agent can break it. "tests run on a fresh database" travels into `testing.md`. "refunds go back to the card" travels into `refunds.md`. Each line is struck in the note once it has left.

At rest `a7f2` has left, and its note stays with every line struck. Two agents arrive in laps, `3c9e` and `e41b` first. Each reads `PROJECT.md`, then the one home its own work needs. The first reads `testing.md`, and the second reads `refunds.md`. Each new lap brings agents with other names to the same work. The wide composition sets the note above the three homes side by side. The tall composition stacks the note and the three homes.

The figure draws only the homes that hold for every user. The home of a rule for one user is drawn on the page of [user-instructions.md](../user-instructions.md).

## Steps

- [x] Write the page.
- [x] List the page below it.
- [x] Build the figures What `PROJECT.md` holds and Every agent reads every line.
- [!] The user reviews the figures. Awaiting the action "Review the figures on how an agent finds its instructions on the docs", `0a8e67f0-742f-42a5-a78a-7f343d099c21`.
