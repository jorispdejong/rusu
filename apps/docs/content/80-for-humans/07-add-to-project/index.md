# Add to project

A project runs on Rusu once it holds four components. This page shows what has to be added. It takes the `rusu` command, which [Installation](/for-humans/installation) puts on the machine. How each part is added depends on where the project stands today, and has a page per case.

## What Rusu adds

- **The engine** is the same in every project: the front door `AGENTS.md`, the manuals, the git hook, the prompts, and the record, `_rusu/rusu.toml`, which names the version.
- **The project instructions** say how this project wants its work done. They are `PROJECT.md`, the conventions its stack needs, and `docs/SET_UP_THIS_PROJECT.md`, the runbook that takes a user from a fresh clone to a project they can work on.
- **The user instructions** hold what is true for one user, in `USER.md`. Git ignores them, so each user has their own.
- **The plan folders** say what each part of the project is, and why. They start as one root plan.

The engine is the same everywhere, so it can be copied. The other three belong to this one project and its user, so they have to be written.

## Every file

Inside `_rusu/` nothing can be in the way, because only Rusu writes there. Its own `.gitignore` keeps `USER.md` and `user/` out of git, so the one of the project stays as it is. The runbook stands in `docs/` beside the manuals, but it belongs to the project, so an upgrade leaves it as it is. The four files outside `_rusu/` are shared with the project and its tools, so a project can already have them.

- **`AGENTS.md`** is the front door. A project may have written its own. When that one stays as it is, no agent is sent to Rusu.
- **`CLAUDE.md`** is for the tool that looks for that name first. It holds one line, `@AGENTS.md`, which loads the front door. A project that wrote its own keeps its text beside that line.
- **`.claude/settings.json`** turns off the memory of Claude Code, which stays on one machine where the next agent never sees it. A project may hold settings of its own there.
- **`.git/hooks/post-commit`** checks the plans against the code after every commit. Git never commits it, so each clone installs its own. A project may already have a hook there.

All four are needed for Rusu to work well. `rusu init` changes none that is already there. It lists them, and puts in `_rusu/.init/` what Rusu needs in each, with a copy of what the project had. The agent settles each one with you. You can decline, and the agent first says what you lose. Once every file is settled, `rusu init` goes on and completes the install.

## In depth

- [New project](/for-humans/add-to-project/new-project): setting up a project with Rusu from its first day.
- [Existing project](/for-humans/add-to-project/existing-project): adding Rusu to code that is already there, which is skipped for now.
- [Upgrade](/for-humans/add-to-project/upgrade): how a newer version of the engine comes in, also when the project edited its copy.
