# Rusu

Rusu is a dependable engine for AI-native software projects. See [plans/README.md](plans/README.md).

## Never write comments/docstring in the code

If you break this rule, I will stop the session immediately.

- **Never** write a comment that says what the code does. If the code is unclear, fix the naming or split the function. Do not narrate it.
- **Never** write a section or banner comment (`# --- Validation ---`, `// Handlers`). A file that needs signposting is a file that needs splitting.
- **Never** write a docstring, unless a framework or interface genuinely requires one to function.
- **Never** leave commented-out code, TODOs, or notes to a future reader. Delete dead code; put open questions in the plan.
- **Never** describe your own edit (`// added`, `# new helper`, `// changed to fix X`). The diff already says this.

Code files should only contain code. Any documentation about the code should be written in plan folders.

## Edit the engine under `engine/`, never its installed copy

`_rusu/docs/`, `_rusu/prompts/`, `_rusu/_scripts/` and the entry files at the repository root are an installed copy of `engine/`. An install replaces them whole, so an edit made there is lost. A fix to `_rusu/docs/plans/INSTRUCTIONS.md` is made in `engine/docs/plans/INSTRUCTIONS.md`, also when it is one word.

The engine is installed only when the user asks for it.

## Git

Work is committed on `main` directly. The remote is `origin`, at `https://github.com/jorispdejong/rusu`. `main` is pushed when a session ends, after the coverage stamp.

A release is a version tag, pushed to `origin`. Pushing one publishes binaries.

The first version is not settled, so every release is `v0.1.0`. The tag is deleted on `origin` and made again on the new commit, and the workflow replaces the release. No other version tag is made until the user says the first version is done.

## Python runs through `uv` and Rust through `cargo`

Python runs through `uv`. `pip install` and a bare `python script.py` are the wrong commands. `uv add` and `uv run` are the right ones.

Rust runs through `cargo`, from `cli/`.

## Checks

| Area           | Run from          | Command                                                        |
| -------------- | ----------------- | -------------------------------------------------------------- |
| Engine scripts | `engine/scripts/` | `uv run pytest`                                                |
| The binary     | `cli/`            | `cargo test`, then `cargo clippy --all-targets -- -D warnings` |

The check of an area passes before a session that touched the area ends. The full run of the engine scripts takes several minutes, so a single test file is the faster check while working.

## Conventions

Each line names the moment to read one convention.

- When writing Python, read [python-best-practices.md](conventions/python-best-practices.md).
- When writing or running Python unit tests, read [python-unit-tests.md](conventions/python-unit-tests.md).
- When checking Python code against real dependencies, read [python-test-scripts.md](conventions/python-test-scripts.md).
