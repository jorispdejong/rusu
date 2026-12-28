# The engine

## What & why

A reader of the first page has seen the engine as one block. They do not yet see which parts it has, where each part stands, or what stays the same from project to project. This plan holds the page at `/for-humans/what-a-project-holds/engine`, from `content/80-for-humans/01-what-a-project-holds/01-engine/index.md`. Each part in depth is held by the plan of its own page, listed in the [README](README.md).

## Approach

The page stays at the level of the engine as a whole. It draws from the manuals `engine/root/AGENTS.md`, `engine/docs/SELF_MAINTENANCE.md`, `engine/docs/UPGRADE.md` and `engine/docs/SET_UP_USER.md`.

The page has two figures, each under a heading of its own. It closes with a contents list under In depth, which names the manuals, the git hook and the commands.

### What the engine holds

The figure names the four parts of the engine and shows where each stands.

- **The front door**, `AGENTS.md`, stands in the project beside `_rusu/`.
- **The manuals** say how to work. They stand inside `_rusu/` in one outline, with one block per manual of `engine/docs/` except communication. Each block is named by what the manual is for, not by its file name: recursive planning, self-maintenance, writing an instruction, writing PROJECT.md, a new convention, upgrading and setting up a user. The runbook `SET_UP_THIS_PROJECT.md` also stands in `_rusu/docs/`. It belongs to the project, so it is no block of the engine.
- **The `rusu` commands** do the mechanical work. They stand in a dashed place outside the project, as the chips `rusu coverage`, `rusu drift` and `rusu upgrade`. A line runs to them from the manuals, because a manual names the command.
- **The git hook** runs a command after every commit. It stands in the project as one block in an outline named git hook. The block is named by its moment, after a commit. What the hook runs is drawn on [hooks.md](hooks.md).

The story builds in this order.

1. The project appears with `_rusu/` and the front door.
2. The manuals appear.
3. The commands appear.
4. The git hook appears.
5. Agent `a7f2` enters by the front door.
6. `a7f2` opens recursive planning.
7. `a7f2` runs `rusu coverage`.

In the wide composition the door stands above the git hook, both left of `_rusu/`. The manuals fill two columns from the top, so the last row holds one block at the left. In the tall composition the door and the git hook share the top row of the project. `_rusu/` stands below them, with the manuals one under the other. The commands stand below the project.

### The same in every project

The figure shows two projects side by side, named "a project" and "another project". Each holds the same engine band at its base, with the blocks front door, manuals and git hook. Each adds a band of its own on top. Both of these bands hold `PROJECT.md`, and their conventions differ. One project has conventions on design and testing, the other on data and releases.

The story builds in this order.

1. The first project appears with its engine band.
2. The second project appears with the same engine band.
3. Each project adds its own band.
4. The second project edits its copy of the manuals. That block turns to the colour of the project under the note "edited", as on [Upgrade](../../add-to-project/upgrade.md).
5. A new version of the engine comes out as a block of its own. In the wide composition it stands below the two projects, midway. In the tall one it stands between them.
6. A line runs from the new version into each project. The note on each engine band turns from version 1 to version 2. The project bands stay as they are. The edited manuals flash and stay edited.

## Steps

- [x] Write the page.
- [x] Build the two figures.
- [x] List the pages below it.
- [ ] Draw the manual of communication as a block in the figure of what the engine holds.
- [ ] The user reviews the page.

## Open threads

No open threads yet.
