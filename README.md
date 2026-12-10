# Rusu

Rusu is a repository layout for projects built mostly by AI agents. The name is Japanese (留守) for being away from home: the repository is looked after while the developer is away. An agent starts every session with no context. This system stores what an agent needs as a tree of plans, binds each plan to the code it describes, and flags a plan the moment that code changes.

## What is here

This repository holds the product, and it is itself a project that Rusu manages.

The product is these folders.

- [`engine/`](engine/) is the source of the engine. The engine is the part of Rusu that is the same in every project.
    - [`engine/docs/`](engine/docs/) holds the manuals. [`engine/docs/plans/INSTRUCTIONS.md`](engine/docs/plans/INSTRUCTIONS.md) is the manual every agent reads.
    - [`engine/scripts/`](engine/scripts/) holds the tooling that binds plans to code and reports drift. It is Python with no dependency and runs with `uv`.
    - [`engine/root/`](engine/root/) holds the files a project receives at its root: `AGENTS.md`, the skills, and the session hooks of two agent tools.
- [`cli/`](cli/) is the source of `rusu`, the binary that installs Rusu in a project and upgrades it.
- [`library/`](library/) holds what a project can start from. [`library/index.toml`](library/index.toml) says when a project takes each template.
    - [`library/conventions/`](library/conventions/) holds templates. A template is a quick way to start one convention of a project.
    - [`library/prompts/`](library/prompts/) keeps reusable prompts. A user sends one by naming its file.
- [`starter-files/`](starter-files/) holds the files a new project starts with, such as its project manual.

The project is these folders.

- [`_rusu/docs/`](_rusu/docs/) and [`_rusu/_scripts/`](_rusu/_scripts/) are the installed copy of the engine. The agents that work in this repository follow this copy.
- [`_rusu/prompts/`](_rusu/prompts/) keeps the reusable prompts of this repository.
- [`_rusu/PROJECT.md`](_rusu/PROJECT.md) is the project manual. It holds what is true of this repository, and it lists the conventions.
- [`_rusu/conventions/`](_rusu/conventions/) holds the conventions of this repository.
- [`_rusu/plans/`](_rusu/plans/) holds the plan tree. Its `README.md` is the root plan and the entry point of every session.
- [`AGENTS.md`](AGENTS.md), `.agents/`, `.claude/` and `.codex/` at the root are the installed copy of `engine/root/`.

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

In the top folder of a project's git repository, `rusu init` places the newest version of the engine and the prompts of the library, and records the version. `rusu library list` prints the templates of the library, and `rusu library show <name>` prints one. `rusu upgrade` brings the project to a newer version later. Where the project edited its copy of the engine, an agent merges the two, following the manual the command writes.

## Changing the engine

Edit the source in `engine/`. The installed copy in `_rusu/` and the entry files at the root change only when the source is installed again.

## Checking the tooling

Run `uv run pytest` from `engine/scripts/`.
