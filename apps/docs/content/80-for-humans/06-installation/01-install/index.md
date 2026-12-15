# Install

A project runs on Rusu once it holds four components, and once the machine it stands on has the `rusu` command. This page shows what has to be added. How each part is added depends on where the project stands today, and has a page per case.

## What an install adds

- **The `rusu` command** stands on the machine, outside every project. One serves all the projects on that machine.
- **The engine** is the same in every project: the front door `AGENTS.md`, the manuals, the hooks, the prompts, and the record, `_rusu/rusu.toml`, which names the version.
- **The project instructions** say how this project wants its work done. They are `PROJECT.md`, and the conventions its stack needs.
- **The user instructions** hold what is true for one user, in `USER.md`. Git ignores them, so each user has their own.
- **The plan folders** say what each part of the project is, and why. They start as one root plan.

The engine is the same everywhere, so it can be copied. The other three belong to this one project and its user, so they have to be written.

## In depth

- [New project](/for-humans/installation/install/new-project): setting up a project with Rusu from its first day.
- [Existing project](/for-humans/installation/install/existing-project): adding Rusu to code that is already there, which is skipped for now.
