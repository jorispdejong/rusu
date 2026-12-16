# PROJECT.md

## What & why

The agent manual is the same in every project, so it names no branch, no command and no tool of one project. Every agent in a project needs that project's rules, checks and conventions, whatever its work.

How a convention lives in a project belongs to [conventions.md](conventions.md). What a new project starts with, and how it is set up, belongs to [project-setup.md](project-setup.md).

## Approach

The entry file sends every session to two files. The agent manual describes the engine and is the same in every project, so it names no branch, no command and no tool of a project. `_rusu/PROJECT.md` is the project manual, and it holds what one project needs every agent to know. The engine asks it only for its rules, its checks and its conventions.

Every line of the project manual is read by every agent, whatever its work. So it holds only what the project as a whole holds to. A rule for one kind of work is a convention, and a fact about one part of the project is in the plan of that part.

The project manual is free in structure, and these things are fixed.

- **It opens with one sentence that says what the project is,** followed by a link to the root plan and a link to the runbook `SET_UP_THIS_PROJECT.md`.
- **A section named Checks** holds the check of each area, because the engine manuals speak of the project's checks.
- **A section named Conventions** holds one line per convention.

`HOW_TO_WRITE_PROJECT_MD.md` in the manuals of the engine states this to an agent that writes or rewrites the project manual. It sends the agent to the manual on how to write instructions, and adds only where the project manual differs from every other manual. Those differences are that every session reads the project manual, and that it has this structure. A project with no checks or no conventions says so in the section.

An agent reaches that manual through self-maintenance. The entry file hands every update of `_rusu/` to a subagent, and `SELF_MAINTENANCE.md` sends the subagent to the manual before it edits the project manual. [updates.md](../self-maintenance/updates.md) owns that route.

### The runbook

`_rusu/docs/SET_UP_THIS_PROJECT.md` is the runbook of the project. It takes a user from a fresh clone, or a machine where the project is not set up, to a project they can work on. It holds the steps in order, such as the tools to install, the services to start and the env file to fill in. Every step is true for every user. What is true for one user only is in `USER.md`. The user chose it as the place that names the install of the `rusu` command: "_rusu/PROJECT.md should point to a file called 'SET_UP_THIS_PROJECT.md' in _rusu/docs/, which is a runbook of how to set up the project." `PROJECT.md` says to follow it when the project is not set up on this machine or in this clone.

The runbook belongs to the project, although it stands in the folder of the manuals of the engine. A project that has none gets one the first time there is a step to write down.

It goes stale unnoticed, because nobody who has set up the project reads it again. The user asked that "everywhere where anything related to those things is mentioned as updated, we need to add quick sentence like 'also update SET_UP_THIS_PROJECT.md if necessary'." So that sentence stands wherever the instructions say to change what a fresh clone needs. It stands in the manual on writing the project manual, in the manual on creating a convention, in the ending of a session in the manual of the plan folders, in the git workflow for a hook of the project or push access, in the checklist of an upgrade, in the Checks and Conventions sections of the project manual a project starts with, and in the parts of the setup on the stack and the project's way of working.

The layout of the `_rusu/` folder is fixed, so the plan tree and the manuals folder are constants of the engine and not project values.

## Steps

- [x] The project manual as the home of what the project as a whole holds to
- [x] The manual on writing the project manual
- [x] The route that sends an agent to the manual on writing the project manual
