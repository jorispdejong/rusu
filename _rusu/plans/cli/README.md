# Intent

## What & why

The tooling of Rusu is a set of Python scripts that run through `uv`. So every machine that works on a project needs `uv` before it can make a commit, and every command starts an interpreter.

Agents run the tooling, and they need one surface to call. A surface that also holds what each command does grows into a second home for every concern of Rusu.

## Approach

The cli is one binary, `rusu`, written in Rust. Its crate is `cli/` at the repository root. The binary lives outside a project, at the version the project records.

The cli is a surface. It owns what is particular to a command line: the crate, the dispatch, the release and the way the binary reaches a machine. What a command does belongs to the plan of its concern, and that plan covers the code of the command.

- `rusu check` belongs to [install/versions.md](../install/versions.md).

# Plans

- [~] [command.md](command.md) -> the crate, how a command is dispatched, and the version of the binary
- [~] [release.md](release.md) -> the workflow that builds the binary per platform and publishes a release
- [ ] [reaching-a-machine.md](reaching-a-machine.md) -> how the binary of the right version arrives on every machine that works on a project

# Cursor

[release.md](release.md) waits on a GitHub repository to run in. [reaching-a-machine.md](reaching-a-machine.md) is next, because every command runs through the binary.

# Open threads

- The commands of the engine are Python scripts. Their move into the binary, one command at a time, has no order yet.
