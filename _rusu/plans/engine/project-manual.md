# Project manual

Part of [the engine](README.md).

## Scope

The one place for the values that differ per project, and the manual that sets a new project up. The lines that list a project's conventions belong to [conventions.md](conventions.md).

## What exists

The engine is the same in every project, so it names no branch, no command and no tool of a project. Where an engine manual needs such a value, it links to the project manual.

The project values live in two places, and a value lives in one of them only.

- **`PROJECT.md`** in the conventions folder holds what an agent reads: what the project is, the rules every session holds, its branches and remote, its tools per language, the check to run per area, a pointer to the rules at commit time, and what the project keeps outside the boundary.
- **`_rusu/project.toml`** holds what a script reads, which is the staged-file rules. [git-hooks.md](session/git-hooks.md) owns its format. The project manual points at it.

The layout of the `_rusu/` folder is fixed, so the plan tree, the scripts folder and the manuals folder are constants of the engine and not project values.

A project that is not set up carries one line in its project manual, which says so and points at the setup manual. `PROJECT_SETUP.md` is followed once. An agent learns the project from the user, writes the project manual, installs the git hooks, adds the rules at commit time, writes the problem of the project into the root plan, and commits. Everything in it is asked of the user directly, because no plan exists yet to hold a question.

## What is missing

A setup manual that knows the current layout. It tells the agent to replace the whole project manual, which removes the lines that list the conventions.

A blank project manual with a place for every choice a project makes about git. [git.md](session/git.md) names the missing ones.

## Approach

TBD.

## Steps

- [x] The project manual and the staged-file rules as the two homes of a project value
- [ ] The setup manual for the current layout

## Open threads

- Templates in the library point at the project manual for values it has no place for, such as the command that runs a script, a test account and the tracing settings.
