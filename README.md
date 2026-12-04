# Recursive planning

A repository layout for projects built mostly by AI agents. An agent starts every session with no context. This system stores what an agent needs as a tree of plans, binds each plan to the code it describes, and flags a plan the moment that code changes.

## What is here

- [`_docs/`](_docs/) holds the manuals. [`_docs/plans/INSTRUCTIONS.md`](_docs/plans/INSTRUCTIONS.md) is the manual every agent reads. [`_docs/plans/DESIGN.md`](_docs/plans/DESIGN.md) explains why the system has its shape, for whoever maintains it.
- [`_plans/`](_plans/) holds the plan tree. Its `README.md` is the root plan and the entry point of every session.
- [`_scripts/`](_scripts/) holds the tooling that binds plans to code and reports drift. It is Python with no dependency and runs with `uv`.
- [`AGENTS.md`](AGENTS.md) is the file an agent loads at the start of a session. It routes the agent into the manuals and the plan tree.
- `.claude/` and `.codex/` hold the session hooks of two agent tools.

Everything else at the root belongs to the project.

## Starting a project

1. Copy this repository and start the project inside the copy.
2. Install the git hooks. Run `uv run install_hook` from `_scripts/`.
3. Describe the project at the top of [`AGENTS.md`](AGENTS.md).
4. Fill in [`_docs/PROJECT.md`](_docs/PROJECT.md) with the project's branches, tools and check commands.
5. Write the project's problem into the What & why of [`_plans/README.md`](_plans/README.md).
6. Add the project's formatters and checks to [`_scripts/project.toml`](_scripts/project.toml), so they run on every commit.

From there, hand an agent a request. It places the request in the plan tree and works it.

## Checking the tooling

Run `uv run pytest` from `_scripts/`.
