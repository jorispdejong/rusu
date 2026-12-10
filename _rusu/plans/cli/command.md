# Command

## What & why

Agents run the tooling of Rusu through one binary. They call a command by its name, read its error and check its version. A command that does one of these in a way of its own has to be learned apart from the others.

What one command does belongs to the plan of its concern, which [the cli README](README.md) names.

## Approach

The binary is one Rust crate in `cli/` at the repository root. It has no dependency beyond the standard library, so it builds without a network and starts fast.

The first argument names the command. Every command returns either the text it prints or an error. The binary prints the text and exits with zero, or prints the error to standard error with the prefix `rusu:` and exits with one. A missing or unknown command prints the usage and counts as an error.

The version of the binary is set when it is built. A release passes the version of its tag through the environment variable `RUSU_VERSION`. A build without that variable reports the placeholder version of the crate, `0.0.0`. So no file is edited to make a release.

`rusu --version` prints the version of the binary.

### The names of commands

A command is named by what it acts on.

- **The binary itself** sits under `self`, such as `rusu self update`. Its version and its usage are the flags `--version` and `--help`, and `rusu help` prints the usage too.
- **The life of Rusu in a project** takes a bare verb. There are two, `rusu init` and `rusu upgrade`. A stage of an upgrade is a flag of it, such as `rusu upgrade --check` and `rusu upgrade --finish`.
- **The tooling of the engine** takes a noun for its concern and then a verb, such as `rusu coverage add`.
- **The library** takes its own noun and then a verb, such as `rusu library list`.

`rusu --help` lists every command, by what it acts on. A group answers `--help` with its own commands alone, such as `rusu self --help`.

A flag is a whole word behind two dashes, such as `--source`. Agents type the commands, so a short form buys nothing.

Code is formatted with `cargo fmt` at a line width of 200, and `cargo clippy` passes with warnings as errors.

## Steps

- [x] The crate, the dispatch and the version of the binary
- [ ] The commands of the engine, moved in from the Python scripts

## Open threads

- Whether the binary calls git as a process for good, or reads a repository through a library.
