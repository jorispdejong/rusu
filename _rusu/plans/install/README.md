# Intent

## What & why

A project that is not this repository has no way to receive Rusu. A project that holds Rusu cannot tell whether a newer version exists. When one does, the project's copy of the engine may hold edits of its own, and overwriting that copy destroys them.

A new project also starts with files of its own. They are the project manual, the runbook and the blank root plan. [engine/project-instructions/starter-files.md](../engine/project-instructions/starter-files.md) says what they hold, and [project-setup.md](../engine/project-instructions/project-setup.md) says how a prompt leads the setup. Each user is set up apart from them, as [engine/user-instructions/user-setup.md](../engine/user-instructions/user-setup.md) says.

## Approach

Agents carry out an install and an upgrade, and users do not. So the interface is a manual an agent reads. A step that has to be exact is a command of [the cli](../cli/README.md).

Rusu is distributed from its git repository. A version is a tag of the form `v1.2.3` on a commit of that repository. The tag is the one home of the version number. A project holds a record that names the source and the version it took.

The manuals of the engine are copied into a project, with the scripts folder of a version that holds one. The binary that carries out the steps stays outside it.

An upgrade is built from blocks that each stand alone.

- **The check** compares the recorded version with the newest version of the source.
- **The two diffs** both start at the recorded version of the source. One runs to the new version of the source. The other runs to the engine files in the project.
- **The upgrade** takes the two diffs. A project whose copy is untouched is overwritten. A project that edited any engine file is merged by an agent, in a workspace beside the copy.
- **The record** takes the new version when the upgrade is done.

# Plans

- [x] [versions.md](versions.md) -> what a version is, the record a project keeps, and the check
- [~] [upgrade.md](upgrade.md) -> the two diffs, the two situations, the workspace and the merge an agent makes
- [~] [first-install.md](first-install.md) -> how a project receives Rusu for the first time, with its starter files

# Cursor

The user designs the install of a new project in [new-project.md](../docs/for-humans/add-to-project/new-project.md), and [first-install.md](first-install.md) follows that design. It has its command, and the instructions for the agent that settles the project's own files with the user are its open work. [upgrade.md](upgrade.md) has its commands and its manual, and waits for an upgrade of a real project.

# Open threads

- Adding Rusu to a project that already holds code is skipped for now, as [existing-project.md](../docs/for-humans/add-to-project/existing-project.md) holds.
