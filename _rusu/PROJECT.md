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

## Working a plan

These practices cover how a solution is designed, built and verified.

### Designing the solution

A plan folder is designed on the premise that the solution is unknown and is revealed through iterative design, implementation and verification. A spine gives the plan something to hold on to. The spine is the set of overarching steps that hold true whatever the solution turns out to be. A spine exists when common sense dictates clear steps in the problem. Otherwise there is none, and the approach and steps build up as information emerges.

The scope of the design depends on the altitude.

- A high-level or large concern designs the scope split and a robust shape, not the code.
- A low-level or small concern designs the actual implementation.

A plan with a `TBD` Approach starts with context gathering, research, brainstorming or design.

### Building and verifying

- **Design to production-ready, not minimum-viable.**
- **Design is expensive, effort is cheap.** Agents execute well-defined tasks at little cost. So a decision rests on scope and complexity, never on effort or the quickest win. Ask whether the thing is worth building, and if so, how to build it to be stable, robust and maintainable.
- **Each proposition is sanity-tested before it is built.** Gather context, research, and write throwaway scripts, to catch anything that would steer the design.
- **Each implementation is tested and verified.** When to test is the agent's call. Every implementation tests the happy flow, tests the edge cases and errors, and gets a creative attempt to break it. The checks of the project are under [Checks](#checks).
- **A bug fix follows one arc:** reproduce, diagnose, fix, confirm the reproduction is gone.

## Spawning a subagent

A subagent arrives cold and reads the repository itself. Its brief must be neutral and objective and add only what is deliberately written nowhere in the repository. Information in the repository must be pointed to, not repeated. Therefore, the brief is never more than a few sentences. A subagent is spawned because of its outside perspective, so it must not be steered into a particular direction.

## Edit the engine under `engine/`, never its installed copy

`_rusu/docs/`, `_rusu/_scripts/` and the entry files at the repository root are an installed copy of `engine/`. An install replaces them whole, so an edit made there is lost. A fix to `_rusu/docs/plans/INSTRUCTIONS.md` is made in `engine/docs/plans/INSTRUCTIONS.md`, also when it is one word.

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

The conventions follow the stack of the project. Each change below is put to the user as one yes-or-no question through the question tool, and is made only on a yes.

- **A language, framework or tool that no line here names.** Before writing code in it, run `rusu library list`. When a template fits, ask whether to take it, with the templates it needs. `rusu library show <name>` prints a template. When no template fits, ask whether a convention is researched and written, and on a yes read [CREATE_NEW_CONVENTIONS.md](docs/CREATE_NEW_CONVENTIONS.md).
- **A convention whose part of the stack is gone.** Ask whether to remove it. Its file and its line here go together.

A convention is one file in `conventions/` with one line here. Read [HOW_TO_WRITE_INSTRUCTIONS.md](docs/HOW_TO_WRITE_INSTRUCTIONS.md) before you write one.
