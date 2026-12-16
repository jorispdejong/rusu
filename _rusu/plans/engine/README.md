# Intent

## What & why

A project that is run by agents needs a few things to hold in every session, whoever the agent is and whatever the work. The agent has to find what the project knows. It has to leave the project true for the next agent. And the instructions it follows have to stay right as the project changes.

When each project invents these for itself, they differ per project and decay with it. A rule that keeps agents from destroying each other's work is then only as good as the last person who wrote it down.

## Approach

The engine is the fixed part of Rusu. It comes the same to every project. A project may rewrite its copy, and an upgrade merges those edits with the new version. It has these parts.

- **The entry files** put every agent into the system at the start of a session, whichever agent tool it runs in.
- **Recursive planning** stores what a project knows as a tree of plans, binds each plan to the code it describes, and flags a plan when that code changes. It also states how a session enters the tree and how it leaves.
- **The project instructions** give a project one place for its own rules and one way for an agent to find them.
- **Self-maintenance** keeps the instructions of a project true as the project changes, and holds the manual on writing an instruction well.

The entry file sends an agent to each of the other parts. So an agent reaches the whole engine from the one file its tool loads.

The source of the engine is the `engine/` folder at the repository root. It holds the manuals and a folder that mirrors the root of a project. That last folder is the source of the entry file with its import, the settings of an agent tool and the ignore file of `_rusu/`, because each has a fixed place in a project.

An install places the manuals in a project as `_rusu/docs/`, and places the root files at the root. A project's own files sit outside that folder, so an install replaces it whole. The project manual and the conventions are such files. The commands the manuals call belong to the `rusu` binary, which lives outside every project, and [the cli](../cli/README.md) holds it.

A link or a path inside the engine is written for the installed position. So a link from `engine/` to the project manual or to the plan tree resolves only once the engine is installed. The folders of `engine/` mirror where their files land in a project, and not the parts of this plan tree, so an install and an upgrade copy them as they stand.

The manuals of recursive planning sit in `_rusu/docs/recursive-planning/`. The name keeps them apart from `_rusu/plans/`, which holds the plans themselves.

# Plans

- [x] [entry-files.md](entry-files.md) -> the entry file, its import and the setting that put an agent into the system
- [x] [recursive-planning/](recursive-planning/README.md) -> the tree of plans, its binding to code, the drift report, and how a session enters and leaves
- [~] [project-instructions/](project-instructions/README.md) -> the project's own rules, where they live and how an agent finds them
- [x] [self-maintenance/](self-maintenance/README.md) -> how the instructions of a project stay true, and the manual on writing an instruction
- [~] [user-instructions.md](user-instructions.md) -> what holds for one user only, kept out of git

# Cursor

The `QUESTIONS.md` of [project-instructions/](project-instructions/README.md) and the one of [recursive-planning/](recursive-planning/README.md) wait for answers. Inside [project-instructions/](project-instructions/README.md), the open thread of the setup of a new project is next. [user-instructions.md](user-instructions.md) waits on one open thread. When an agent asks the user directly is an open thread of [recursive-planning/](recursive-planning/README.md).

# Open threads

No open threads yet.
