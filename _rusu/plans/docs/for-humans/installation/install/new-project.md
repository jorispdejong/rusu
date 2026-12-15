# New project

## What & why

A new project holds no code, no plans and no instructions, and nobody has written down what it is going to be. Only the user knows, and an agent that is never told to ask works without it. The conversation that brings it out is long, so a session can end in the middle of it. This plan holds the page at `/for-humans/installation/install/new-project`, from `content/80-for-humans/06-installation/01-install/01-new-project.md`.

## Approach

A new project is set up in two moments, as the user shaped it. The first is to "place everything with the blank files and template files for PROJECT.md and USER.md". In the second "the agent sets it up with you", and it follows a prompt of the library, "which says that to set up Rusu and to grill the user about the project". The page has one figure for each.

What the command places is held by [first-install.md](../../../../install/first-install.md), and the setup by [project-setup.md](../../../../engine/project-instructions/project-setup.md).

### Everything is placed

The figure draws the picture that the [README](../README.md) of the installation pages holds. The project has an empty box for its work and an empty history. The source holds version 1. `a7f2` runs `rusu init`. Version 1 travels from the source into the project, and the band of the engine stands there, with the prompts. Then a dotted band labelled "blank files" pops in, with `plans/README.md`, `PROJECT.md` and `USER.md`. It leaves out `plans/MEMORY.md`, which [overview.md](overview.md) lists, because the setup does not fill it. The band stands under the step note "git ignores USER.md". The record is written last and names version 1, and the install is the first commit on the history. At rest the copy travels from the source to the band again and again.

That an install which stopped halfway is completed by running the command again is said in the prose and not drawn. It is a repair an agent reads about, not part of the story of a project.

### The setup

The folder `_rusu/` stands at the right with the prompt and the files the setup fills, each with a note of what it holds. The notes start as "blank", "none yet" and "not set up". At the left stands the user, with one card under them at a time.

The user asks "Set up Rusu", and `a7f2` reads the prompt. A card with the questions about the project comes up, and the note of the root plan turns to "the project". Then the session stops, halfway, and the files stay as they are. `e41b` starts a new session, reads that `PROJECT.md` says "not set up", reads what is written, and goes on with the work and then the user. The note of `PROJECT.md` turns to "set up" last. At rest the card lists the three topics with a check each, and a band of light sweeps over the files in turn.

The stop stands in the middle of the story and not in a figure of its own, because going on from it is how the setup works and not a repair.

## Steps

- [x] Draw both moments and write the prose.
- [ ] The user reviews the page.

## Open threads

- Whether the page shows how the `rusu` binary reaches a machine. The page Install of [For agents](../../../for-agents/README.md) says how to install it.
- Whether `rusu init` sets an entry file the project already holds aside for the agent to merge. The session-start hook copies `AGENTS.md` over `CLAUDE.md`, so a `CLAUDE.md` of the project's own is overwritten at the first session after an install.
