# New project

## What & why

A new project holds no code, no plans and no instructions, and nobody has written down what it is going to be. After `rusu init` it holds the engine alone, and the entry file sends every agent to a `PROJECT.md` and a `USER.md` that do not exist. This plan holds the page at `/for-humans/installation/install/new-project`, from `content/80-for-humans/06-installation/01-install/01-new-project.md`.

## Approach

The page shows how each component of [overview.md](overview.md) comes into a new project, until an agent can work in it. How the engine comes in is drawn. How the project instructions, the user instructions and the plan folders come in is not designed yet, and is designed here with the user.

### The engine comes in

The figure draws the picture that the [README](../README.md) of the installation pages holds. The project has an empty box for its work and an empty history. The source holds version 1. `a7f2` runs `rusu init`. Version 1 travels from the source into the project, and the band of the engine stands there. The record is written last and names version 1, and the install is the first commit on the history. `a7f2` then runs `rusu init` again. The chip flashes, light reads the record, and the step note says "the record is there, so it refuses". At rest the copy travels from the source to the band again and again.

That an install which stopped halfway is completed by running the command again is said in the prose and not drawn. It is a repair an agent reads about, not part of the story of a project.

## Steps

- [x] Draw how the engine comes in.
- [ ] Design how the project instructions, the user instructions and the plan folders come in, with the user.
- [ ] The user reviews the page.

## Open threads

- What a command does and what an agent does with the user. Placing files, the ignore rule of `USER.md` and the git hooks are mechanical. What the project is and how it wants its work done only the user knows.
- What the user is asked while a project is set up, and in which order.
- Whether the page shows how the `rusu` binary reaches a machine. The page Install of [For agents](../../../for-agents/README.md) says how to install it.
- Whether `rusu init` sets an entry file the project already holds aside for the agent to merge. The session-start hook copies `AGENTS.md` over `CLAUDE.md`, so a `CLAUDE.md` of the project's own is overwritten at the first session after an install.
