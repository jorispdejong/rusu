# Rusu

Rusu is a repository layout for projects built mostly by AI agents. The name is Japanese (留守) for being away from home: the repository is looked after while the developer is away. An agent starts every session with no context. This system stores what an agent needs as a tree of plans, binds each plan to the code it describes, and flags a plan the moment that code changes.

## What is here

- [`rusu/docs/`](rusu/docs/) holds the manuals. [`rusu/docs/plans/INSTRUCTIONS.md`](rusu/docs/plans/INSTRUCTIONS.md) is the manual every agent reads. [`rusu/docs/plans/DESIGN.md`](rusu/docs/plans/DESIGN.md) explains why the system has its shape, for whoever maintains it.
- [`rusu/plans/`](rusu/plans/) holds the plan tree. Its `README.md` is the root plan and the entry point of every session.
- [`rusu/scripts/`](rusu/scripts/) holds the tooling that binds plans to code and reports drift. It is Python with no dependency and runs with `uv`.
- [`rusu/prompts/`](rusu/prompts/) holds prompt snippets a user pastes to steer a session.
- [`AGENTS.md`](AGENTS.md) is the file an agent loads at the start of a session. It routes the agent into the manuals and the plan tree.
- `.claude/` and `.codex/` hold the session hooks of two agent tools.

Everything else at the root belongs to the project.

## Starting a project

1. Copy this repository and start the project inside the copy.
2. Start an agent in it. The agent finds that the project is not set up and follows [`rusu/docs/PROJECT_SETUP.md`](rusu/docs/PROJECT_SETUP.md) with you.

From there, hand an agent a request. It places the request in the plan tree and works it.

## Checking the tooling

Run `uv run pytest` from `rusu/scripts/`.
