# The commands

## What & why

The page The engine names the `rusu` commands as one of its parts. A reader does not yet see what work they do, or where they stand. This plan holds the page at `/for-humans/what-a-project-holds/engine/commands`, from `content/80-for-humans/01-what-a-project-holds/01-engine/03-commands.md`. The commands themselves are held by [cli/](../../../../cli/README.md). The engine as a whole is held by [overview.md](overview.md).

## Approach

The page has two figures, each under a heading of its own. The first, [One program outside every project](#one-program-outside-every-project), shows where the commands stand. The second, [A manual says when, a command does the work](#a-manual-says-when-a-command-does-the-work), shows what work they do.

The text lists every command group of the program, as its usage text groups them. The first figure shows one command for each group, so the program is drawn with a few large forms.

### One program outside every project

The `rusu` program is a dashed place outside the projects, with a version note. It holds a row for each group. A row has a caption in caps and one command chip.

- The project has `rusu upgrade`.
- The plans have `rusu coverage add`.
- The questions have `rusu questions raise`.
- The git hook has `rusu hooks install`.
- The library has `rusu library list`.
- The program itself has `rusu self update`.

Two projects stand outside the program, with the names [overview.md](overview.md) gives them. Each holds a block of the manuals, and a line runs from that block to the program. This shows that each project has its own copy of the manuals, and that one program serves every project.

The story builds in this order.

1. The program appears.
2. Its groups appear.
3. The first project appears with its line.
4. The second project appears with its line.
5. `a7f2` runs `rusu coverage add` from the first project.
6. `3c9e` runs `rusu hooks install` from the second project at the same time.
7. `rusu self update` turns the version note from version 1 to version 2.

At rest agents keep coming to run the same two commands. The two that run at the same time always have different names.

In the wide composition the projects stand one above the other, left of the program. In the tall one they stand side by side above it.

### A manual says when, a command does the work

The project holds `refunds.ts`, `_rusu/` and the git hook. `_rusu/` holds the manual closing out, and the plan folders with `refunds.md`. The git hook is drawn as [overview.md](overview.md) holds. The `rusu` program stands outside.

The story builds in this order.

1. The project appears, and the program outside it.
2. `a7f2` opens closing out before its first commit.
3. A line runs from the manual to the chip it names, `rusu coverage add`.
4. `a7f2` runs the command.
5. `coverage.json` travels from the command into the plan folders, with its check. The note "never edited by hand" appears under it.
6. The hook runs `rusu drift check` after the commit, along a line of its own.

At rest agent after agent opens closing out and runs the command, each under a new name. The file travels from the command again and lands where it stands. This shows that the command writes it the same way every time. The figure shows only that a command writes `coverage.json`, never a hand. What the file means is explained on [Drift](../../maintaining-it/keeping-the-plans-true/drift.md).

In the wide composition the program stands right of the project.

In the tall composition the program stands above the project. The git hook stands at the top left of the project, above `_rusu/`. So the line from the hook runs straight up to its command, and the line from closing out runs straight up beside the hook to its own. Both lines stay clear of every other part of the figure.

## Steps

- [x] Write the page.
- [x] Build the two figures.
- [x] The user reviews the page.

## Open threads

No open threads yet.
