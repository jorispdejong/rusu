# Intent

## What & why

A project that is run by agents needs a few things to hold in every session, whoever the agent is and whatever the work. The agent has to find what the project knows. It has to leave the project true for the next agent. And the instructions it follows have to stay right as the project changes.

When each project invents these for itself, they differ per project and decay with it. A rule that keeps agents from destroying each other's work is then only as good as the last person who wrote it down.

## Approach

The engine is the fixed part of Rusu. It is the same in every project, and a project does not edit it. It has these parts.

- **Recursive planning** stores what a project knows as a tree of plans, binds each plan to the code it describes, and flags a plan when that code changes.
- **The session** states how an agent enters the project and how it leaves.
- **The manual on how to write instructions** lets any agent write or rewrite an instruction of a project well.
- **The conventions mechanism** gives a project one place for its own instructions and one way to find them.
- **The project manual** is the one place for the values that differ per project.

The source of the engine is the `engine/` folder at the repository root. It holds the manuals, the scripts with their tests, and a folder that mirrors the root of a project. That last folder is the source of the entry file, the skills and the hooks, because the agent tools look for them at the root.

An install places the manuals in a project as `_rusu/docs/` and the scripts as `_rusu/_scripts/`, and places the root files at the root. The underscore marks the scripts as a folder nobody needs to read. A project's own files sit outside those two folders, so an install replaces each of them whole. The project manual, the conventions and the staged-file rules are such files.

A link or a path inside the engine is written for the installed position.

# Plans

- [~] [recursive-planning/](recursive-planning/README.md) -> the tree of plans, its binding to code, and the drift report
- [~] [session/](session/README.md) -> how an agent enters a project and how it leaves
- [~] [how-to-write-instructions.md](how-to-write-instructions.md) -> the manual an agent follows when it writes an instruction
- [~] [conventions.md](conventions.md) -> the one place for a project's own instructions and the way an agent finds them
- [~] [project-manual.md](project-manual.md) -> the one place for the values of a project, and the files a new project receives to fill it
- [~] [self-maintenance.md](self-maintenance.md) -> how the `_rusu/` folder of a project stays true and how what a user says outlives the session

# Cursor

[project-manual.md](project-manual.md) is next, with the setup manual a new project receives. [conventions.md](conventions.md) and [how-to-write-instructions.md](how-to-write-instructions.md) are next with it. The open work of each is to integrate it into `_rusu/` and to send an agent to it at the right moment. That work ties in with the setup of a new project. [self-maintenance.md](self-maintenance.md) is being designed, and its manual is next.

# Open threads

- The manuals folder of the engine and the plan tree both carry the word plans. One holds the manuals of the plan system and the other holds the plans.
- The folders inside `engine/` are split by kind of file, and this plan tree is split by part. Which shape the source takes is open.
- From the source folder, a link to the project manual or the plan tree points at nothing.

# Supporting docs

- To see where the conventions sit beside the plans and the engine, how an agent finds one and where one comes from, open [conventions.html](_docs/conventions.html) in a browser.
- To see what every session reads and what the project manual holds, open [project-manual.html](_docs/project-manual.html) in a browser.
- To see how an agent becomes aware that `_rusu/` needs an update and where it is routed, open [self-maintenance.html](_docs/self-maintenance.html) in a browser.
- To see a manual drawn as a box with walls, open [how-to-write-instructions.html](_docs/how-to-write-instructions.html) in a browser.
