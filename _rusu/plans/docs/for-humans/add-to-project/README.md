# Intent

## What & why

A project runs on Rusu only once several parts stand in it. Some of them are the same everywhere and some belong to this project or this user alone, so they cannot all arrive the same way. A project that starts today and one that already holds years of code are also far apart. After that the project holds a copy of the engine while newer versions come out. This plan holds the page Add to project and the pages below it. How the `rusu` command reaches a machine is held by [installation.md](../installation.md), and what each component is by [what-a-project-holds/](../what-a-project-holds/README.md).

## Approach

The system of adding Rusu to a project is designed on these pages, with the user, as the [README](../README.md) of the section holds of every system. The user said an install is "a much larger undertaking than just `rusu init`, because this touches on project-setup as well". So the pages cover everything from a project without Rusu to a project an agent can work in. What the engine's own plans hold of it is in [install/](../../../install/README.md), with [first-install.md](../../../install/first-install.md), [upgrade.md](../../../install/upgrade.md) and [project-setup.md](../../../engine/project-instructions/project-setup.md).

The page Add to project gives the overview of what has to be added, and its pages below say how those components are added and how a newer engine comes in later. The page has figures of its own and pages below it, so [overview.md](overview.md) holds it. Its figures live in `src/visual/pages/for-humans/add-to-project/`, and those of a page below it in the folder of its name. The figures of New project and Upgrade that show the engine coming in share one picture, held by [source-and-project.md](source-and-project.md).

# Plans

- [~] [overview.md](overview.md) -> the page Add to project: the components a project needs
- [~] [new-project.md](new-project.md) -> setting up a new project with Rusu
- [x] [existing-project.md](existing-project.md) -> why adding Rusu to code that is already there is skipped for now
- [~] [upgrade.md](upgrade.md) -> how a newer version of the engine comes in, also when the project edited its copy
- [x] [source-and-project.md](source-and-project.md) -> the picture of the source of Rusu beside a project, shared by New project and Upgrade

# Cursor

The pages wait for the user's review. The user split them from Installation to go on refining them. For [new-project.md](new-project.md), the prompt that leads the setup is next, in [project-setup.md](../../../engine/project-instructions/project-setup.md), and the user designs it with the agent.

# Open threads

No open threads yet.
