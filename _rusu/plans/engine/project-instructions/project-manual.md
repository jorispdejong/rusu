# Project manual

## What & why

The agent manual is the same in every project, so it names no branch, no command and no tool of one project. Every agent in a project needs that project's rules, checks and conventions, whatever its work. A new project has none of them written down.

How a convention lives in a project belongs to [conventions.md](conventions.md).

## Approach

The entry file sends every session to two files. The agent manual describes the engine and is the same in every project, so it names no branch, no command and no tool of a project. `_rusu/PROJECT.md` is the project manual, and it holds what one project needs every agent to know. The engine asks it only for its rules, its checks and its conventions.

Every line of the project manual is read by every agent, whatever its work. So it holds only what the project as a whole holds to. A rule for one kind of work is a convention, and a fact about one part of the project is in the plan of that part.

The project manual is free in structure, and these things are fixed.

- **It opens with one sentence that says what the project is,** followed by a link to the root plan.
- **A section named Checks** holds the check of each area, because the engine manuals speak of the project's checks.
- **A section named Conventions** holds one line per convention.

`HOW_TO_WRITE_PROJECT_MD.md` in the manuals of the engine states this to an agent that writes or rewrites the project manual. It sends the agent to the manual on how to write instructions, and adds only where the project manual differs from every other manual. Those differences are that every session reads the project manual, and that it has this structure. A project with no checks or no conventions says so in the section.

A value a script reads lives in `_rusu/project.toml` and never in the project manual. That file holds the staged-file rules, and [git/hooks.md](../recursive-planning/git/hooks.md) owns its format.

The layout of the `_rusu/` folder is fixed, so the plan tree, the scripts folder and the manuals folder are constants of the engine and not project values.

The files a new project receives have their source in `starter-files/` at the repository root. The project manual there is the one a project starts with. It says the project is not set up and names the setup manual. It holds the practices for working a plan as a section, which every project starts with. Its Checks and Conventions sections say the project has none.

A rule every project starts with is a default. The project owns the text from its first session, and it rewrites or removes a section that does not fit it.

### The setup of a new project

A new project receives two files beside each other at the top of its `_rusu/` folder. One is the project manual it starts with, `PROJECT.md`. The other is `PROJECT_SETUP.md`, which helps an agent set Rusu up with the user. It tells the agent to question the user closely about the project. It also says how to write the answers down. Neither file is part of the engine, because they exist only until a project is set up.

## Steps

- [x] The project manual and the staged-file rules as the two homes of a project value
- [x] The manual on writing the project manual
- [x] The project manual a new project starts with
- [ ] The setup manual
- [ ] A moment at which an agent is sent to the manual on writing the project manual

## Open threads

- Templates in the library point at the project manual for the command that runs a script, a test account and the tracing settings. Whether such a value lives in the project manual or in the convention itself is open.
