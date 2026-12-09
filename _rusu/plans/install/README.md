# Intent

## What & why

A project that is not this repository has no way to receive Rusu. A project that holds Rusu cannot tell whether a newer version exists. When one does, the project's copy of the engine may hold edits of its own, and overwriting that copy destroys them.

The files a new project starts with have no source. They are the blank project manual, the setup manual and the blank root plan. [engine/project-manual.md](../engine/project-manual.md) says what the first two are.

The tooling of the engine is Python that runs through `uv`. So every machine that works on a project needs `uv` before it can make a commit.

## Approach

Agents carry out an install and an upgrade, and users do not. So the interface is a manual an agent reads, and tooling exists only where a step has to be exact.

Rusu is distributed from its git repository. A version is a tag of the form `v1.2.3` on a commit of that repository. The tag is the one home of the version number. A project holds a record that names the source and the version it took.

The tooling is one binary, `rusu`, written in Rust. A release builds it once per platform and attaches the files to a GitHub release of the tag. The binary lives outside a project, and the manuals and prompts of the engine are copied into it.

An upgrade is built from blocks that each stand alone.

- **The check** compares the recorded version with the newest version of the source.
- **The two diffs** both start at the recorded version of the source. One runs to the new version of the source. The other runs to the engine files in the project.
- **The upgrade** takes the two diffs. A project whose copy is untouched is overwritten. A project that edited any engine file is merged by an agent.
- **The record** takes the new version when the upgrade is done.

# Plans

- [~] [command.md](command.md) -> the `rusu` binary, its crate and how a command is dispatched
- [x] [versions.md](versions.md) -> what a version is, the record a project keeps, and the check
- [~] [release.md](release.md) -> the workflow that builds the binary per platform and publishes a release
- [ ] [reaching-a-machine.md](reaching-a-machine.md) -> how the binary of the right version arrives on every machine that works on a project
- [ ] [upgrade.md](upgrade.md) -> the two diffs, the two situations and the merge an agent makes
- [ ] [first-install.md](first-install.md) -> how a project receives Rusu for the first time, with its starter files

# Cursor

[release.md](release.md) waits on a GitHub repository to run in. [reaching-a-machine.md](reaching-a-machine.md) is next, because every later block runs through the binary. [upgrade.md](upgrade.md) holds its design and no code.

# Open threads

- Whether the plan folder and the crate folder share one name.
- The commands of the engine are Python scripts. Their move into the binary, one command at a time, has no order yet.

# Supporting docs

- To see the building blocks on two timelines, the two situations, the two diffs and the merge drawn as a box, open [install.html](_docs/install.html) in a browser.
