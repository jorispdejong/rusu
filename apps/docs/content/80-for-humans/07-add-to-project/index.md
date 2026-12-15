# Add to project

A project runs on Rusu once it holds four components. This page shows what has to be added. It takes the `rusu` command, which [Installation](/for-humans/installation) puts on the machine. How each part is added depends on where the project stands today, and has a page per case.

## What Rusu adds

- **The engine** is the same in every project: the front door `AGENTS.md`, the manuals, the hooks, the prompts, and the record, `_rusu/rusu.toml`, which names the version.
- **The project instructions** say how this project wants its work done. They are `PROJECT.md`, and the conventions its stack needs.
- **The user instructions** hold what is true for one user, in `USER.md`. Git ignores them, so each user has their own.
- **The plan folders** say what each part of the project is, and why. They start as one root plan.

The engine is the same everywhere, so it can be copied. The other three belong to this one project and its user, so they have to be written.

## Every file

Inside `_rusu/` nothing can be in the way, because only Rusu writes there. The seven files outside it are shared with the project and its tools, so a project can already have them.

- **`AGENTS.md`** is the front door. A project may have written its own. When that one stays as it is, no agent is sent to Rusu.
- **`CLAUDE.md`** is a copy of `AGENTS.md`, for the tool that looks for that name first. A hook makes the copy at the start of every session, so anything else written in it is lost.
- **`.claude/settings.json`** and **`.codex/hooks.json`** hold the hooks of Rusu for each agent tool, beside settings of the project. Without the hooks, the copy is never made.
- **`.gitignore`** keeps `_rusu/USER.md` and `_rusu/user/` out of git. Without those lines, the instructions of one user are committed for everyone.
- **`.git/hooks/pre-commit`** and **`.git/hooks/post-commit`** run the checks of Rusu around a commit. Git never commits them, so each clone installs its own. A project may already have hooks there.

## In depth

- [New project](/for-humans/add-to-project/new-project): setting up a project with Rusu from its first day.
- [Existing project](/for-humans/add-to-project/existing-project): adding Rusu to code that is already there, which is skipped for now.
- [Upgrade](/for-humans/add-to-project/upgrade): how a newer version of the engine comes in, also when the project edited its copy.
