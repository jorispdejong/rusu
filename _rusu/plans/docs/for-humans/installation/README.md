# Intent

## What & why

A project receives Rusu once, and takes each newer version of the engine after that. A reader who has seen what a project holds does not yet see how it came to hold it. This plan holds the page Installation and the pages below it. How an install and an upgrade work is held by [install/](../../../install/README.md), and what every page of the section holds to by the [README](../README.md) of the section.

## Approach

The page is at `/for-humans/installation`, from `content/80-for-humans/06-installation/index.md`. It only leads to the pages below it, so this README holds it. It has one sentence of prose and a contents list, and no figure. The user named it Installation and cut it into Install and Upgrade, with New project and Existing project below Install.

### The picture of the source and the project

The figures of [new-project.md](install/new-project.md) and [upgrade.md](upgrade.md) that show the engine coming in draw one picture, from `src/visual/pages/for-humans/installation/scene.tsx`. At the left, outside the project, stands the source of Rusu, a dashed place whose versions stand as blocks of the engine, each newer one on top. Under it stands the one command the agent runs at that step, as a command chip. At the right stands the project. Inside it the engine is the band of the page The engine, with the front door, the manuals and the hooks, and its version is a note on the band. Beside the band stands the record, `_rusu/rusu.toml`, with the version it names as a note. Under the project runs its history.

An agent walks from the chip to what the command touches, and is gone at rest. A version note that changes is struck and typed anew. A copy of the engine travels from its block in the source to the band.

A step note is a short line of text that pops in for one step and leaves with it. From `xl` up it stands in the empty column under the chip, and on a phone in a strip under the project. It says what the drawing alone does not, such as why a command acts as it does.

# Plans

- [~] [install/](install/README.md) -> what Rusu adds to a project, and how it gets there in a new and in an existing project
- [~] [upgrade.md](upgrade.md) -> how a newer version of the engine comes in, also when the project edited its copy

# Cursor

The user designs [install/](install/README.md) together with the agent, and the page New project is next. The figures of [upgrade.md](upgrade.md) wait for the user's review.

# Open threads

No open threads yet.
