# Intent

## What & why

A project that is run by agents needs a few things to hold in every session, whoever the agent is and whatever the work. The agent has to find what the project knows. It has to leave the project true for the next agent. And the instructions it follows have to stay right as the project changes.

When each project invents these for itself, they differ per project and decay with it. A rule that keeps agents from destroying each other's work is then only as good as the last person who wrote it down.

## Approach

The engine is the fixed part of Rusu. It comes the same to every project. A project may rewrite its copy, and an upgrade merges those edits with the new version. It has these parts.

- **The entry files** put every agent into the system at the start of a session, whichever agent tool it runs in.
- **Recursive planning** stores what a project knows as a tree of plans, binds each plan to the code it describes, and flags a plan when that code changes. It also states how a session enters the tree and how it leaves.
- **The project instructions** give a project one place for its own rules and one way for an agent to find them.
- **Self-maintenance** keeps the `_rusu/` folder true as the project changes, and holds the manual on writing an instruction well.

The entry file sends an agent to each of the other parts. So an agent reaches the whole engine from the one file its tool loads.

The source of the engine is the `engine/` folder at the repository root. It holds the manuals, the scripts with their tests, and a folder that mirrors the root of a project. That last folder is the source of the entry file and the hooks, because the agent tools look for them at the root.

An install places the manuals in a project as `_rusu/docs/` and the scripts as `_rusu/_scripts/`, and places the root files at the root. The underscore marks the scripts as a folder nobody needs to read. A project's own files sit outside those two folders, so an install replaces each of them whole. The project manual, the conventions and the staged-file rules are such files.

A link or a path inside the engine is written for the installed position.

# Plans

- [x] [entry-files.md](entry-files.md) -> the entry file and the hooks that put an agent into the system
- [x] [recursive-planning/](recursive-planning/README.md) -> the tree of plans, its binding to code, the drift report, and how a session enters and leaves
- [~] [project-instructions/](project-instructions/README.md) -> the project's own rules, where they live and how an agent finds them
- [~] [self-maintenance/](self-maintenance/README.md) -> how the `_rusu/` folder stays true, and the manual on writing an instruction
- [ ] [user-instructions.md](user-instructions.md) -> what holds for one user only, kept out of git

# Cursor

Inside [project-instructions/](project-instructions/README.md), the setup of a new project is next, with its setup manual. Inside [self-maintenance/](self-maintenance/README.md), the design of `SELF_MAINTENANCE.md` is next, and the manual on writing instructions waits on a moment at which an agent is sent to it. That work ties in with the setup of a new project. [user-instructions.md](user-instructions.md) waits on a design.

# Open threads

- The manuals folder of the engine and the plan tree both carry the word plans. One holds the manuals of the plan system and the other holds the plans.
- The folders inside `engine/` are split by kind of file, and this plan tree is split by part. Which shape the source takes is open.
- From the source folder, a link to the project manual or the plan tree points at nothing.
