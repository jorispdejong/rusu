# Intent

## What & why

Tooling that runs through an interpreter needs that interpreter on every machine that works on a project, before the machine can make a commit. Every command then starts the interpreter.

Agents run the tooling, and they need one surface to call. A surface that also holds what each command does grows into a second home for every concern of Rusu.

## Approach

The cli is one binary, `rusu`, written in Rust. Its crate is `cli/` at the repository root. The binary lives outside every project. A machine holds one, and it serves every project on that machine.

The manuals of a project and the commands they call come with one version of Rusu, and they change together. So a project whose manuals expect a command the binary on the machine lacks is a case the commands do not handle.

Two words stay apart. To update is to replace the binary on a machine with a newer release. To upgrade is to bring the copy of Rusu in a project to a newer version.

The cli is a surface. It owns what is particular to a command line: the crate, the dispatch, the release and the way the binary reaches a machine. What a command does belongs to the plan of its concern, and that plan covers the code of the command.

- `rusu upgrade --check` belongs to [install/versions.md](../install/versions.md).
- `rusu upgrade` belongs to [install/upgrade.md](../install/upgrade.md).
- `rusu init` belongs to [install/first-install.md](../install/first-install.md).
- `rusu library list` and `rusu library show` belong to [library/reach.md](../library/reach.md).
- `rusu coverage`, `rusu boundary`, `rusu drift`, `rusu plans` and `rusu cleanup` belong to the plans of [recursive planning](../engine/recursive-planning/README.md).
- `rusu hooks install` belongs to [git/hooks.md](../engine/recursive-planning/git/hooks.md), and `rusu hooks format` to [staged-file-rules.md](../engine/project-instructions/staged-file-rules.md).
- `rusu self update` is particular to the binary and belongs to [self-update.md](self-update.md).

# Plans

- [~] [command.md](command.md) -> the crate, how a command is dispatched, and the version of the binary
- [x] [release.md](release.md) -> the workflow that builds the binary per platform and publishes a release
- [~] [reaching-a-machine.md](reaching-a-machine.md) -> the install scripts that put the binary on a machine for the first time
- [x] [self-update.md](self-update.md) -> the command that replaces the binary with its newest release
- [~] [engine-commands.md](engine-commands.md) -> the move of the engine's commands from the Python scripts into the binary

# Cursor

[reaching-a-machine.md](reaching-a-machine.md) keeps one open step, the moment at which a machine without the binary fetches it. [engine-commands.md](engine-commands.md) waits on the engine being installed again in this repository, which happens when the user asks for it. The last step of [command.md](command.md) closes with it.

# Open threads

No open threads yet.
