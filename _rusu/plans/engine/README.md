# Intent

## What & why

A project that is run by agents needs a few things to hold in every session, whoever the agent is and whatever the work. The agent has to find what the project knows. It has to leave the project true for the next agent. The instructions it follows have to stay right as the project changes. What holds for one user has to reach the agents of that user and no other.

When each project invents these for itself, they differ per project and decay with it. A rule that keeps agents from destroying each other's work is then only as good as the last person who wrote it down.

## Approach

The engine is the fixed part of Rusu. It comes the same to every project. A project may rewrite its copy. An upgrade merges those edits with the new version. The engine has these parts.

- **The entry files** put every agent into the system at the start of a session, whichever agent tool it runs in.
- **Recursive planning** stores what a project knows as a tree of plans, binds each plan to the code it describes, and flags a plan when that code changes. It also states how a session enters the tree and how it leaves.
- **The project instructions** give a project one place for its own rules and one way for an agent to find them.
- **Self-maintenance** keeps the instructions of a project true as the project changes, and holds the manual on writing an instruction well.
- **Communication** says how an agent reaches the user: when a decision is theirs, how a question is put while they are there, and how it waits for them while they are away.
- **The user instructions** give each user of a project a place git keeps out of the clone, and set each user up once.

The entry file sends an agent to each of the other parts. So an agent reaches the whole engine from the one file its tool loads.

The source of the engine is the `engine/` folder at the repository root. It holds the manuals and a folder that mirrors the root of a project. That folder is the source of the files with a fixed place in a project. These are the entry file with its import, the settings of an agent tool and the ignore file of `_rusu/`.

An install places the manuals in a project as `_rusu/docs/`, and places the root files at the root. A project's own files, such as the project manual and the conventions, sit outside that folder. The runbook of the project is the one exception, as [project-md.md](project-instructions/project-md.md) holds. The commands the manuals call belong to the `rusu` binary. The binary lives outside every project. [The cli](../cli/README.md) holds it.

A link or a path inside the engine is written for the installed position. So a link from `engine/` to the project manual or to the plan tree resolves only once the engine is installed. The folders of `engine/` mirror where their files land in a project, not the parts of this plan tree. So an install and an upgrade copy them as they stand.

# Plans

- [~] [entry-files.md](entry-files.md) -> the entry file, its import and the setting that put an agent into the system
- [~] [recursive-planning/](recursive-planning/README.md) -> the tree of plans, its binding to code, the drift report, and how a session enters and leaves
- [x] [project-instructions/](project-instructions/README.md) -> the project's own rules, where they live and how an agent finds them
- [x] [self-maintenance/](self-maintenance/README.md) -> how the instructions of a project stay true, and the manual on writing an instruction
- [~] [communication/](communication/README.md) -> when a decision is the user's, how an agent asks it, and the questions that wait for a user who is away
- [x] [user-instructions/](user-instructions/README.md) -> what holds for one user only, kept out of git, and how each user is set up

# Cursor

[communication/](communication/README.md) is being moved out of [recursive-planning/](recursive-planning/README.md). Its manuals come first, then its code.

# Open threads

No open threads yet.
