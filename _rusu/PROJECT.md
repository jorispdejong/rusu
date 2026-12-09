# Rusu

Rusu is a repository layout for projects built mostly by AI agents. This repository builds Rusu, and Rusu manages this repository. So the same thing exists here twice, once as the product and once in use, and the two are easy to confuse.

## What is where

- **`engine/`** is the source of the engine, the part of Rusu that is the same in every project. It holds the manuals, the scripts, the prompt snippets and, under `engine/root/`, the files a project receives at its root.
- **`cli/`** is the source of `rusu`, the binary that installs Rusu in a project and upgrades it.
- **`library/`** holds templates that other projects start their conventions from. It is not the place for a rule this repository follows.
- **`_rusu/`** runs this repository. `_rusu/docs/`, `_rusu/prompts/`, `_rusu/_scripts/` and the entry files at the repository root are an installed copy of the engine. `_rusu/conventions/` holds the conventions this repository follows. `_rusu/plans/` holds its plans.

A change to how this repository itself writes Python goes into `_rusu/conventions/`. A change to what a new project starts from goes into `library/`.

## Rules every session holds

### Code files hold only code

Code files are for code, and the plan folders are for documentation. A plan is bound to the code it describes and is flagged when that code changes. A comment is bound to nothing, so it is one more place where information goes stale. A code file therefore holds no comment and no docstring.

These all break the rule, and each looks normal.

- `# check the size before storing`, which says what the code does. When code is unclear, the naming is fixed or the function is split.
- `# --- validation ---`, a banner. A file that needs signposting is split.
- `"""Return the covered files."""`, a docstring that restates its function.
- `# TODO: handle the empty case`, a note to a later reader. The open question goes into the plan.
- `# changed to fix the upload bug`, which describes an edit. The diff already says it.
- A block of commented-out code. Dead code is deleted.

The rule holds for a short comment, for one that explains why and not what, and for code that is hard to follow.

The test is whether a program reads the line. A pragma or directive a tool needs stays, and so does a docstring a framework requires to function. Every other comment and docstring goes.

### The engine has one editable copy

A manual, a script, a prompt snippet or a root file of the engine is edited under `engine/`. The copies under `_rusu/docs/`, `_rusu/prompts/` and `_rusu/_scripts/` and the entry files at the repository root are replaced whole by the next install, so an edit made there is lost.

The manuals, the hooks and the commands all name `_rusu/docs/` and `_rusu/_scripts/`, because that is where the engine sits in a project. That makes the installed copy look like the place to edit. "Fix the typo in `_rusu/docs/plans/INSTRUCTIONS.md`" is the wrong action. The same fix in `engine/docs/plans/INSTRUCTIONS.md` is the right one, also for a change of one word.

An install copies `engine/docs/` to `_rusu/docs/`, `engine/prompts/` to `_rusu/prompts/`, `engine/scripts/` to `_rusu/_scripts/`, and the files under `engine/root/` to the repository root. An install that changed a git hook is followed by `uv run install_hook` from `_rusu/_scripts/`. The source is installed only when the user asks for it. Installing after an engine change because the installed copy is now behind is the wrong action.

## Git

Work is committed on `main` directly. The remote is `origin`, at `https://github.com/jorispdejong/rusu`. `main` is pushed when a session ends, after the coverage stamp.

A release is a version tag such as `v0.2.0`, pushed to `origin`. Pushing one publishes binaries, so a tag is made and pushed only when the user asks for a release.

## Tools

Python runs through `uv`. `pip install` and a bare `python script.py` are the wrong commands. `uv add` and `uv run` are the right ones.

Rust runs through `cargo`, from `cli/`.

## Checks

| Area           | Run from          | Command         |
| -------------- | ----------------- | --------------- |
| Engine scripts | `engine/scripts/` | `uv run pytest` |
| The binary     | `cli/`            | `cargo test`, then `cargo clippy --all-targets -- -D warnings` |

The check of an area passes before a session that touched the area ends. The full run of the engine scripts takes several minutes, so a single test file is the faster check while working.

## Rules at commit time

A commit that stages a Python file under `engine/scripts/` runs `ruff` on it, for import order and format, and stages the rewritten file again. A commit that stages a Rust file under `cli/` runs `rustfmt` on it and stages the rewritten file again. The rules are the `[[staged]]` entries in `_rusu/project.toml`.

## Boundary

The plans cover `engine/`, `library/`, `cli/` and `.github/`. A tracked file in one of those folders that no plan covers appears in the drift report as uncovered. Everything else in the repository is outside the boundary.

## Conventions

Each line names the moment to read one convention.

- When writing Python, read [python-best-practices.md](conventions/python-best-practices.md).
- When writing or running Python unit tests, read [python-unit-tests.md](conventions/python-unit-tests.md).
- When checking Python code against real dependencies, read [python-test-scripts.md](conventions/python-test-scripts.md).
