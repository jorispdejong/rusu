# The engine

## What & why

The first page shows the Rusu engine as the block at the base of the instructions. A reader who wants to know what the engine is made of, and why it is drawn as the base of every project, has no page to go to. This plan holds the page at `/for-humans/what-a-project-holds/engine`, from `content/80-for-humans/01-what-a-project-holds/01-engine/index.md`. The manuals it draws from are `engine/root/AGENTS.md`, `engine/docs/SELF_MAINTENANCE.md` and `engine/docs/UPGRADE.md`. Each part of the engine in depth is held by the plan of its own page, listed in the [README](README.md).

## Approach

The page stays at the level of the engine as a whole. Recursive planning is shown under [plan-folders/](../plan-folders/README.md), [Using it](../../using-it/README.md) and [Keeping the plans true](../../maintaining-it/keeping-the-plans-true/README.md), and self-maintenance under [Keeping the instructions true](../../maintaining-it/keeping-the-instructions-true/README.md). So no figure here goes into either.

The page has two figures, each under a heading of its own, and closes with a contents list under In depth of the manuals, the hooks and the commands.

### What the engine holds

The figure names the four parts of the engine and where each stands. The manual of self-maintenance states them: the manuals say how to work, the `rusu` commands do the mechanical work, and the hooks run a command at the right moment. The front door is the fourth.

- **The front door**, `AGENTS.md`, stands in the project beside `_rusu/`.
- **The manuals** stand inside `_rusu/`, as six blocks in one outline. They are named by what they are for and not by their file names: recursive planning, self-maintenance, writing an instruction, writing PROJECT.md, a new convention and upgrading.
- **The `rusu` commands** stand in a dashed place outside the project, as three command chips. A line runs from the manuals to them, because a manual names the command.
- **The hooks** stand in the project below the door, as four blocks named by their moment: session start, every request, before a commit and after a commit. A line runs from them to the door. What each hook runs is drawn on [hooks.md](hooks.md).

The story builds in this order: the project with `_rusu/` and the door, the manuals, the commands, the hooks, and then one agent that enters by the door, opens a manual and runs a command.

In the wide composition the door and the hooks stand one above the other left of `_rusu/`. In the tall composition the door and the hooks share the top row of the project, apart enough that the line between them shows. `_rusu/` stands below them with the manuals one under the other, and the commands stand below the project.

### The same in every project

The figure shows two projects side by side. Each holds the same engine band at its base, with the blocks front door, manuals and hooks. Each adds a band of its own on top, and the two differ: one holds conventions on design and testing, the other on data and releases. Then the second project edits its copy of the manuals, and that block turns to the colour of the project under the note "edited", as on [Upgrade](../../add-to-project/upgrade.md). Then a new version of the engine comes out, as a block between the two projects, and a line runs from it into each. The note on each engine band turns from version 1 to version 2, the project bands stay as they are, and the edited manuals flash and stay edited.

## Steps

- [x] Write the page.
- [x] Build the two figures.
- [x] List the pages below it.
- [ ] The user reviews the page.

## Open threads

No open threads yet.
