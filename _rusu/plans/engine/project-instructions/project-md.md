# PROJECT.md

## What & why

The agent manual is the same in every project, so it names no branch, no command and no tool of one project. Every agent in a project needs that project's rules, checks and conventions, whatever its work.

How a convention lives in a project belongs to [conventions.md](conventions.md). What a new project starts with, and how it is set up, belongs to [project-setup.md](project-setup.md).

## Approach

The entry file sends every session to two files. The agent manual describes the engine and is the same in every project, so it names no branch, no command and no tool of a project. `_rusu/PROJECT.md` is the project manual, and it holds what one project needs every agent to know. The engine asks it only for its rules, its checks and its conventions.

Every line of the project manual is read by every agent, whatever its work. So it holds only what the project as a whole holds to. A rule for one kind of work is a convention, and a fact about one part of the project is in the plan of that part.

The project manual is free in structure, and these things are fixed.

- **It opens with one sentence that says what the project is,** followed by a link to the root plan.
- **A section named Checks** holds the check of each area, because the engine manuals speak of the project's checks.
- **A section named Conventions** holds one line per convention.

`HOW_TO_WRITE_PROJECT_MD.md` in the manuals of the engine states this to an agent that writes or rewrites the project manual. It sends the agent to the manual on how to write instructions, and adds only where the project manual differs from every other manual. Those differences are that every session reads the project manual, and that it has this structure. A project with no checks or no conventions says so in the section.

An agent reaches that manual through self-maintenance. The entry file hands every update of `_rusu/` to a subagent, and `SELF_MAINTENANCE.md` sends the subagent to the manual before it edits the project manual. [updates.md](../self-maintenance/updates.md) owns that route.

A value a script reads lives in `_rusu/project.toml` and never in the project manual. That file holds the staged-file rules, and [staged-file-rules.md](staged-file-rules.md) owns its format.

The layout of the `_rusu/` folder is fixed, so the plan tree, the scripts folder and the manuals folder are constants of the engine and not project values.

## Steps

- [x] The project manual and the staged-file rules as the two homes of a project value
- [x] The manual on writing the project manual
- [x] The route that sends an agent to the manual on writing the project manual

## Open threads

- Templates in the library point at the project manual for the command that runs a script, a test account and the tracing settings. Whether such a value lives in the project manual or in the convention itself is open.
