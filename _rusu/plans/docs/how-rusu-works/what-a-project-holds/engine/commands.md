# The commands

## What & why

The page The engine names the `rusu` commands as one of its parts. A reader does not yet see what work they do, or where they stand. This plan holds the page at `/how-rusu-works/what-a-project-holds/engine/commands`, from `content/80-how-rusu-works/01-what-a-project-holds/01-engine/03-commands.md`. The commands themselves are held by [cli/](../../../../cli/README.md). The engine as a whole is held by [overview.md](overview.md).

## Approach

The page has two figures, each under a heading of its own, One program outside every project and A manual says when, a command does the work. The first shows where the commands stand, and the second what work they do. Its figures live in `src/visual/pages/how-rusu-works/what-a-project-holds/engine/commands/`.

The text lists every command group of the program, as its usage text groups them. A figure shows one command per group, so the program stays a few large forms.

### One program outside every project

The `rusu` program is a dashed place outside the projects, with a version note. It holds one row per group, a caption in caps and one command chip: the project with `rusu upgrade`, the plans with `rusu coverage add`, the git hooks with `rusu hooks install`, the library with `rusu library list`, and itself with `rusu self update`. Two projects stand beside it, named "a project" and "another project" as on the page The engine. Each holds a block of the manuals, and a line runs from it to the program.

The story builds in this order: the program, its groups, the first project and its line, the second project and its line, `a7f2` running `rusu coverage add` from the first project, `3c9e` running `rusu hooks install` from the second at the same time, and `rusu self update` turning the version note from version 1 to version 2. So the manuals are copied into each project, and the program is one for all of them.

### A manual says when, a command does the work

The project holds `refunds.ts`, and `_rusu/` with the manual closing out and the plan folders holding `refunds.md`. Below them stands the git hook after a commit, in the outline git hooks. The `rusu` program stands outside.

The story builds in this order: the project, `a7f2` opening closing out before its first commit, a line from the manual to the chip `rusu coverage add` it names, `a7f2` running it, `coverage.json` travelling from the command into the plan folders with its check, and the hook after a commit running `rusu drift check` along a line of its own. What `coverage.json` means stays for [When the code changes](../../maintaining-it/keeping-the-plans-true/when-the-code-changes.md). The figure shows only that a command writes it.

## Steps

- [x] Write the page.
- [x] Build the two figures.
- [ ] The user reviews the page.

## Open threads

No open threads yet.
