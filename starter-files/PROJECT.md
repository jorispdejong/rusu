# <project name>

This project is not set up. [PROJECT_SETUP.md](PROJECT_SETUP.md) sets it up with the user. See [plans/README.md](plans/README.md).

## Comments and docstrings in code

Code files hold only code. Everything about the code is written in the plan folders. A comment is one more place where information goes stale.

- **Never** write a comment that says what the code does. If the code is unclear, fix the naming or split the function.
- **Never** write a section or banner comment. A file that needs signposting is a file that needs splitting.
- **Never** write a docstring, unless a framework or interface requires one to function.
- **Never** leave commented-out code, TODOs or notes to a future reader. Delete dead code and put open questions in the plan.
- **Never** describe your own edit. The diff already says it.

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

A subagent arrives cold and reads the repository itself. Its brief must be neutral and objective and add only what is deliberately written nowhere in the repository. Information in the repository must be pointed to, not repeated. Therefore, the brief is never more than a few sentences. A subagent is spawned because of its outside perspective, so they must not be steered into a particular direction.

## Checks

The project has no checks.

## Conventions

Each line names the moment to read one convention. The project has no conventions.

The conventions follow the stack of the project. Each change below is put to the user as one yes-or-no question through the question tool, and is made only on a yes.

- **A language, framework or tool that no line here names.** Before writing code in it, run `rusu library list`. When a template fits, ask whether to take it, with the templates it needs. `rusu library show <name>` prints a template. When no template fits, ask whether a convention is researched and written, and on a yes read [CREATE_NEW_CONVENTIONS.md](docs/CREATE_NEW_CONVENTIONS.md).
- **A convention whose part of the stack is gone.** Ask whether to remove it. Its file and its line here go together.

A convention is one file in `conventions/` with one line here. Read [HOW_TO_WRITE_INSTRUCTIONS.md](docs/HOW_TO_WRITE_INSTRUCTIONS.md) before you write one.
