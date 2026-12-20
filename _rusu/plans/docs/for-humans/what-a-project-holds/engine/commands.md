# The commands

## What & why

The page The engine names the `rusu` commands as one of its parts. A reader does not yet see what work they do, or where they stand. This plan holds the page at `/for-humans/what-a-project-holds/engine/commands`, from `content/80-for-humans/01-what-a-project-holds/01-engine/03-commands.md`. The commands themselves are held by [cli/](../../../../cli/README.md). The engine as a whole is held by [overview.md](overview.md).

## Approach

The page has two figures, each under a heading of its own, One program outside every project and A manual says when, a command does the work. The first shows where the commands stand, and the second what work they do. Its figures live in `src/visual/pages/for-humans/what-a-project-holds/engine/commands/`.

The text lists every command group of the program, as its usage text groups them. A figure shows one command per group, so the program stays a few large forms.

### One program outside every project

The `rusu` program is a dashed place outside the projects, with a version note. It holds one row per group, a caption in caps and one command chip: the project with `rusu upgrade`, the plans with `rusu coverage add`, the git hook with `rusu hooks install`, the library with `rusu library list`, and itself with `rusu self update`. Two projects stand beside it, named "a project" and "another project" as on the page The engine. Each holds a block of the manuals, and a line runs from it to the program.

The story builds in this order: the program, its groups, the first project and its line, the second project and its line, `a7f2` running `rusu coverage add` from the first project, `3c9e` running `rusu hooks install` from the second at the same time, and `rusu self update` turning the version note from version 1 to version 2. So the manuals are copied into each project, and the program is one for all of them.

### A manual says when, a command does the work

The project holds `refunds.ts`, and `_rusu/` with the manual closing out and the plan folders holding `refunds.md`. It also holds the git hook after a commit, in the outline git hook. The `rusu` program stands outside.

The story builds in this order: the project, `a7f2` opening closing out before its first commit, a line from the manual to the chip `rusu coverage add` it names, `a7f2` running it, `coverage.json` travelling from the command into the plan folders with its check and the note "never edited by hand" appearing under it, and the hook after a commit running `rusu drift check` along a line of its own. What `coverage.json` means stays for [Drift](../../maintaining-it/keeping-the-plans-true/drift.md). The figure shows only that a command writes it, and that no hand does. At rest the file travels from the command again and lands where it stands, so the command writes it the same way every time.

In the wide composition the program stands right of the project. In the tall composition it stands above the project, with `rusu coverage add` on its upper row at the right and `rusu drift check` on its lower row at the left. In the project the git hook stands at the top left, `_rusu/` below it with closing out on its first row, and `refunds.ts` at the bottom. So the line from closing out runs straight up beside the git hook to its command, and the line from the hook runs straight up to its own, and neither runs over another part of the figure.

## Steps

- [x] Write the page.
- [x] Build the two figures.
- [ ] The user reviews the page.

## Open threads

- The text names the group of the questions, and the figure of the one program draws no row for it yet. The row is a change to what a person sees, so it is designed first.
