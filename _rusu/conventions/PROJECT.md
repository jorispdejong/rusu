# Rusu

Rusu is a repository layout for projects built mostly by AI agents. This repository holds the product and is itself a project that Rusu manages. The product is the engine in `engine/` and the templates in `library/`. The root plan in [_rusu/plans/README.md](../plans/README.md) states what Rusu solves.

## Rules every session holds

These rules are stated here in full, because an agent that skips them does harm.

### Code holds no comments and no docstrings

Code files hold only code. Everything about the code is written in the plan folders.

- **Never** write a comment that says what the code does. If the code is unclear, fix the naming or split the function.
- **Never** write a section or banner comment. A file that needs signposting is a file that needs splitting.
- **Never** write a docstring, unless a framework or interface requires one to function.
- **Never** leave commented-out code, TODOs or notes to a future reader. Delete dead code and put open questions in the plan.
- **Never** describe your own edit. The diff already says it.

### The engine is edited in its source

A manual, a script, a prompt snippet or a root file of the engine is edited under `engine/`. `_rusu/engine/` and the entry files at the root are the installed copy. The next install replaces them whole, so an edit made there is lost.

An install copies `engine/docs/`, `engine/scripts/` and `engine/prompts/` to `_rusu/engine/`, and the files under `engine/root/` to the repository root. After an install that changed a git hook, run `uv run install_hook` from `_rusu/engine/scripts/`.

## Branches

- **Base branch:** `main`. Work is committed on it directly.
- **Remote:** none.

## Tools

Python runs through `uv`. Never use `pip`, `pipenv` or `poetry`.

## Checks

| Area              | Run from          | Command         |
| ----------------- | ----------------- | --------------- |
| Engine scripts    | `engine/scripts/` | `uv run pytest` |

An agent runs the check for the area it touched while working, and every check before closing out. The full run of the engine scripts takes several minutes.

## Rules at commit time

The formatters and checks that run on every commit are the `[[staged]]` rules in `_rusu/project.toml`.

## Boundary

The plans own `engine/` and `library/`.

## Conventions

Each line names the moment to read one convention. The files are in this folder.

- When writing Python, read [python-best-practices.md](python-best-practices.md).
- When writing or running Python unit tests, read [python-unit-tests.md](python-unit-tests.md).
- When checking Python code against real dependencies, read [python-test-scripts.md](python-test-scripts.md).
