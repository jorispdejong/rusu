# Rusu

Rusu is a repository layout for projects built mostly by AI agents. The name is Japanese (留守) for being away from home: the repository is looked after while the developer is away. An agent starts every session with no context. This system stores what an agent needs as a tree of plans, binds each plan to the code it describes, and flags a plan the moment that code changes.

## What is here

This repository holds the product, and it is itself a project that Rusu manages.

The product is these folders.

- [`engine/`](engine/) is the source of the engine. The engine is the part of Rusu that is the same in every project.
    - [`engine/docs/`](engine/docs/) holds the manuals. [`engine/docs/recursive-planning/INSTRUCTIONS.md`](engine/docs/recursive-planning/INSTRUCTIONS.md) is the manual every agent reads.
    - [`engine/root/`](engine/root/) holds the files a project receives at its root: `AGENTS.md`, the `CLAUDE.md` that imports it, the settings of Claude Code, and the ignore file of `_rusu/`.
- [`cli/`](cli/) is the source of `rusu`, the binary that installs Rusu in a project and upgrades it. It also holds the commands of the engine, which bind plans to code and report drift.
- [`library/`](library/) holds what a project can start from. [`library/index.toml`](library/index.toml) says when a project takes each template.
    - [`library/conventions/`](library/conventions/) holds templates. A template is a quick way to start one convention of a project.
    - [`library/prompts/`](library/prompts/) keeps reusable prompts. A user sends one by naming its file.
- [`starter-files/`](starter-files/) holds the files a new project starts with, such as its project manual and the runbook that sets up a clone.
- [`apps/docs/`](apps/docs/) is the documentation of Rusu, the site at `docs.rusu.app`. It has three parts. For agents is text for an agent, so a developer only tells their agent to read the docs and add Rusu to the project. For humans teaches a person how Rusu works through figures. Miscellaneous holds figures of systems that are in progress or only an idea. The last two are where the system of Rusu is designed, as [Designing Rusu](#designing-rusu) states.

The project is these folders.

- [`_rusu/docs/`](_rusu/docs/) is the installed copy of the engine. The agents that work in this repository follow this copy.
- [`_rusu/prompts/`](_rusu/prompts/) keeps the reusable prompts of this repository.
- [`_rusu/PROJECT.md`](_rusu/PROJECT.md) is the project manual. It holds what is true of this repository, and it lists the conventions.
- [`_rusu/conventions/`](_rusu/conventions/) holds the conventions of this repository.
- [`_rusu/plans/`](_rusu/plans/) holds the plan tree. Its `README.md` is the root plan and the entry point of every session.
- [`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md) and the memory setting in `.claude/settings.json` at the root are the installed copy of `engine/root/`.

## Installing the cli

The `rusu` command is one binary per machine. It needs `git`, `curl` and `tar`.

On Linux, macOS, or Git Bash on Windows:

```
curl -fsSL https://raw.githubusercontent.com/jorispdejong/rusu/main/cli/install.sh | sh
```

In PowerShell on Windows:

```
irm https://raw.githubusercontent.com/jorispdejong/rusu/main/cli/install.ps1 | iex
```

`rusu self update` replaces the binary with its newest release.

## Putting Rusu in a project

In the top folder of a project, `rusu init` places the newest version of the engine and the prompts of the library, with the blank files a project starts with, and records the version. It creates the git repository when there is none. When the project already holds one of the files Rusu needs outside `_rusu/`, the command lists it, and running `rusu init` again goes on once each is settled. The command then opens the setup, in which an agent fills in the blank files with the user. `rusu init --finish` ends it. Another user who clones the project has no `USER.md` yet. The commands that work on the plans say so, and `rusu init` then leads their agent through setting them up. `rusu library list` prints the templates of the library, and `rusu library show <name>` prints one. `rusu upgrade` brings the project to a newer version later. Where the project edited its copy of the engine, an agent merges the two, following the manual the command writes.

## Designing Rusu

Any system design of Rusu is done in [`apps/docs/`](apps/docs/), brainstormed and drawn as figures. A system that is part of Rusu is designed in For humans, so the page that comes out of it is the page other developers read. A system in progress or only an idea is designed in Miscellaneous, and its page moves to For humans once it is part of Rusu. Generally the designs are ahead, and the engine follows immediately behind.

## Changing the engine

Edit the source in `engine/`. The installed copy in `_rusu/` and the entry files at the root change only when this repository upgrades to a release, with `rusu upgrade`. The release it holds is in [`_rusu/rusu.toml`](_rusu/rusu.toml).

## Checking the binary

Run `cargo test`, then `cargo clippy --all-targets -- -D warnings`, from `cli/`.

## License

Rusu is licensed under the [Apache License 2.0](LICENSE). Copyright 2026 Joris de Jong.

The files Rusu places in your project come with an [additional permission](INSTALLED-FILES.md). You can use, change and share them as part of that project without crediting Rusu. The license applies in full when you share them on their own or in something made to give them to others, such as a starter template. What you write in your own project is yours.

The license does not cover the name and the logo of Rusu, as [LOGO.md](LOGO.md) states.
