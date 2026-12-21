# Command

## What & why

Agents run the tooling of Rusu through one binary. They call a command by its name, read its error and check its version. A command that does one of these in a way of its own has to be learned apart from the others.

What one command does belongs to the plan of its concern, which [the cli README](README.md) names.

## Approach

The binary is one Rust crate in `cli/` at the repository root. It has no dependency beyond the standard library, so it builds without a network and starts fast.

The first argument names the command. A missing or unknown command prints the usage and counts as an error.

### Results

A command returns the text it prints, or an error. The binary prints the text and exits with zero. A command that prints nothing prints no empty line.

Some commands complete and still report something to act on, such as drift or a broken link. Such a command returns its text as findings. The binary prints findings to standard output without a prefix and exits with one.

A command that fails returns an error. The binary prints it to standard error as `rusu: <message>` and exits with one.

A command on the plans or on the questions ends its text or its findings with a notice when the user of the project is not set up, as [user-setup.md](../engine/user-instructions/user-setup.md) holds. A command called with `--help` or `--json` before a bare `--` prints no notice, so its usage and its JSON stay whole.

### The modules of a command

A command of the engine is one module with a `run` function. The commands of the plan system are modules under `cli/src/plans/`, the commands of the questions are modules under `cli/src/questions/`, and the hook commands are modules under `cli/src/hooks/`. The code that every part of the binary shares sits at the root of the crate, and [shared-code.md](../engine/recursive-planning/shared-code.md) owns it.

The binary reads the current directory of the process once, and hands it to the command as the folder it starts from. A command never reads the current directory itself. So the tests of the crate run side by side in one process.

A command that reads standard input takes the reading as a function, and the binary hands it the one function of the crate that reads standard input. That function reads nothing when standard input is a terminal, so the command can refuse instead of waiting. A test hands the command a function that returns its text. A command that reads a variable of the environment takes the reading as a function the same way, and the binary hands it the one function of the crate that reads the environment. The clock is read the same way.

A group of the engine's commands is dispatched by one helper. A group called with no command, or with a command it lacks, answers with the usage of the group as an error. `--help` as the command prints the usage of the group. `--help` among the arguments of a command, before a bare `--`, prints the usage of that command and runs nothing.

A command reads its arguments through one parser. A flag takes its value as the next word or behind an equals sign, such as `--under docs` and `--under=docs`. Flags and other arguments come in any order. Every word after a bare `--` is an argument and never a flag. A flag may repeat. A command that takes one value reads the last, and a command that takes a list reads them all. A flag the command does not know, and a flag without its value, are answered with the usage of the command.

### The version

The version of the binary is set when it is built. A release passes the version of its tag through the environment variable `RUSU_VERSION`. A build without that variable reports the placeholder version of the crate, `0.0.0`. So no file is edited to make a release.

`rusu --version` prints the version of the binary.

### The names of commands

A command is named by what it acts on.

- **The binary itself** sits under `self`, such as `rusu self update`. Its version and its usage are the flags `--version` and `--help`, and `rusu help` prints the usage too.
- **The life of Rusu in a project** takes a bare verb. There are two, `rusu init` and `rusu upgrade`. A stage of either is a flag of it, such as `rusu init --finish`, which ends the setup, and `rusu upgrade --check`.
- **The tooling of the engine** takes a noun for its concern and then a verb, such as `rusu coverage add`.
- **The library** takes its own noun and then a verb, such as `rusu library list`.

`rusu --help` lists every command, by what it acts on. A group answers `--help` with its own commands alone, such as `rusu self --help`.

A flag is a whole word behind two dashes, such as `--source`. Agents type the commands, so a short form buys nothing.

## Steps

- [x] The crate, the dispatch and the version of the binary
- [x] The commands of the engine, each a module of its concern

## Open threads

- Whether the binary calls git as a process for good, or reads a repository through a library.
