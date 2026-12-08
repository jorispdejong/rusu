# Project manual

Part of [the engine](README.md).

## Scope

The one place for the values that differ per project, and the two files a new project receives to fill that place. The lines that list a project's conventions belong to [conventions.md](conventions.md).

## What exists

The engine is the same in every project, so it names no branch, no command and no tool of a project. Where an engine manual needs such a value, it links to the project manual.

The project values live in two places, and a value lives in one of them only.

- **`_rusu/PROJECT.md`** holds what an agent reads: what the project is, the rules every session holds, its branches and remote, its tools per language, the check to run per area, a pointer to the rules at commit time, and what the project keeps outside the boundary.
- **`_rusu/project.toml`** holds what a script reads, which is the staged-file rules. [git-hooks.md](session/git-hooks.md) owns its format. The project manual points at it.

The layout of the `_rusu/` folder is fixed, so the plan tree, the scripts folder and the manuals folder are constants of the engine and not project values.

A new project receives two files beside each other at the top of its `_rusu/` folder. One is a blank project manual, which says the project is not set up and points at the other. The other is `PROJECT_SETUP.md`, which helps an agent set Rusu up with the user. It tells the agent to question the user closely about the project and how to write the answers down. Neither file is part of the engine, because they exist only until a project is set up.

## What is missing

The setup manual itself, and a blank project manual with a place for every choice a project makes about git. [git.md](session/git.md) names the choices. Neither has a source in this repository.

A blank project manual with a place for every choice a project makes about git. [git.md](session/git.md) names the missing ones.

## Approach

TBD.

## Steps

- [x] The project manual and the staged-file rules as the two homes of a project value
- [ ] The setup manual and the blank project manual a new project receives

## Open threads

- Templates in the library point at the project manual for values it has no place for, such as the command that runs a script, a test account and the tracing settings.
