# Project

Describe the project here in a few sentences: what it is and who it is for.

# Route before you act

All work in this repository is planned in `_plans/`, and the plans are the source of truth for every agent.

1. Read [\_docs/plans/INSTRUCTIONS.md](_docs/plans/INSTRUCTIONS.md). It is the operating manual of the plan system and carries every rule. It links to a manual for each situation, and that manual is opened when its situation is the work in front of you.
2. Read [\_plans/README.md](_plans/README.md). Start at its Cursor and follow the READMEs down to the plan you will work. Collect each plan's Supporting docs pointers on the way.

Before your first tool call that is not a read, name the plan you landed on and one rule from the manual that constrains this task. If you cannot, you have not finished routing.

A request that names no plan is placed with [\_docs/plans/INTAKE.md](_docs/plans/INTAKE.md).

## Repo essentials

- The project's tools, branches and check commands are in [\_docs/PROJECT.md](_docs/PROJECT.md).
- The plan tooling in `_scripts/` is Python and runs with `uv`.

## Before ending any work

However small the change, work is finished only when the close-out in [\_docs/plans/INSTRUCTIONS.md](_docs/plans/INSTRUCTIONS.md), Ending a session, has run. A one-line rename counts. Skipping it leaves plans and code silently out of sync, which is the one failure the system cannot tolerate.

If you cannot complete the close-out, say so in your report. Never stop silently with uncommitted changes, an unstamped covered file or unresolved drift.

## Never write comments or docstrings in the code

If you break this rule, I will stop the session immediately.

- **Never** write a comment that says what the code does. If the code is unclear, fix the naming or split the function.
- **Never** write a section or banner comment. A file that needs signposting is a file that needs splitting.
- **Never** write a docstring, unless a framework or interface requires one to function.
- **Never** leave commented-out code, TODOs or notes to a future reader. Delete dead code and put open questions in the plan.
- **Never** describe your own edit. The diff already says it.

Code files hold only code. Everything about the code is written in the plan folders.

## Never `git stash`

Several agents share one working tree, and `git stash` destroys changes in flight. The same holds for every command that restores the working tree. [\_docs/plans/INSTRUCTIONS.md](_docs/plans/INSTRUCTIONS.md), Working with git, lists them.

## Flag friction

A broken script, a manual that contradicts another, or a plan that disagrees with the code is a fault in the system. Raise it with the user and fix the system, instead of working around it.

## Writing style

Every document follows the timeless-present rule and the writing style in [\_docs/plans/INSTRUCTIONS.md](_docs/plans/INSTRUCTIONS.md). A rule or a procedure lives in one document, and other documents link to it.
