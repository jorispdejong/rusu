# The commands

The `rusu` commands do the mechanical work that a manual names. They belong to one program that stands outside every project.

## One program outside every project

The `rusu` program is installed once on a machine. Every project on it calls the same program, and holds no copy of it. Its commands are grouped by what they work on.

- **The project.** `rusu init` places Rusu in a project, leads it through its setup, and sets up each user who works in it. `rusu upgrade` brings it to a newer version.
- **The plans.** `rusu coverage`, `rusu boundary`, `rusu drift`, `rusu plans` and `rusu cleanup` tie the plans to the code and check them.
- **The questions.** `rusu questions` holds the questions that wait for you while you are away, and takes your answers.
- **The git hook.** `rusu hooks` writes the git hook into a clone, and checks whether the one there is current.
- **The library.** `rusu library` lists the templates a project can take, and prints one.
- **The program itself.** `rusu self update` replaces the program with its newest release, for every project at once.

## A manual says when, a command does the work

A manual says when a command is run, and the agent decides to run it. The command then does the work the same way every time. A file that a command writes, such as `coverage.json`, is never edited by hand. A hook runs a command too, and then no agent decides at all.
