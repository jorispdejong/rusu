# Intent

## What & why

A project that is not this repository has no way to receive Rusu. A project that holds Rusu cannot tell whether a newer version exists. The project's copy of the engine may hold edits of its own. Overwriting that copy with a newer version destroys them.

A new project also lacks the files a project starts with. They are the project manual, the runbook and the blank root plan. What they hold belongs to [engine/project-instructions/starter-files.md](../engine/project-instructions/starter-files.md). How a prompt leads their setup belongs to [project-setup.md](../engine/project-instructions/project-setup.md). The setup of each user belongs to [engine/user-instructions/user-setup.md](../engine/user-instructions/user-setup.md).

## Approach

An agent carries out an install and an upgrade. So the interface is a manual an agent reads. A step that has to be exact is a command of [the cli](../cli/README.md).

Rusu is distributed from its git repository. A version is a tag of the form `v1.2.3` on a commit of that repository. The tag is the one home of the version number. A project holds a record that names the source and the version it took.

A project receives a copy of the manuals of the engine. It also receives the scripts folder when the version holds one. The binary that carries out the steps stays outside the project.

An install places the newest version and the files a project starts with in a project that holds no version. A file outside `_rusu/` that the project already holds stays as it is. The agent that installs settles each such file with the user.

An upgrade is built from blocks that each stand alone.

- **The check** compares the recorded version with the newest version of the source.
- **The two diffs** both start at the recorded version of the source. One runs to the new version of the source. The other runs to the engine files in the project.
- **The upgrade** takes the two diffs. A project whose copy is untouched is overwritten. A project that edited any engine file is merged by an agent, in a workspace beside the copy.
- **The record** takes the new version when the upgrade is done.

# Plans

- [x] [versions.md](versions.md) -> what a version is, the record a project keeps, and the check
- [x] [source.md](source.md) -> how the binary reaches the source, and where each part of the engine sits in it
- [~] [upgrade.md](upgrade.md) -> the two diffs, the two situations, the workspace and the merge an agent makes
- [!] [first-install.md](first-install.md) -> how a project receives Rusu for the first time, with its starter files. Awaiting answer in QUESTIONS.md

# Cursor

Next in [first-install.md](first-install.md) are the instructions for the agent that installs, which wait for an answer in [QUESTIONS.md](QUESTIONS.md). Next in [upgrade.md](upgrade.md) is an upgrade of a real project. [QUESTIONS.md](QUESTIONS.md) also holds the open choices about versions and upgrades.

# Open threads

No open threads yet.
