# Starter files

## What & why

The entry file sends every session to the project manual, and every plan of a project hangs below the root plan. A project that has just received Rusu holds neither of them. Some rules hold in every project from its first session, such as how a plan is worked. A new project has no file that states them. A new user of the project has no runbook to follow either.

What the project manual holds once it is written belongs to [project-md.md](project-md.md). Filling the starter files in with the user belongs to [project-setup.md](project-setup.md). Placing them in a project belongs to [install/first-install.md](../../install/first-install.md).

## Approach

The files a new project receives have their source in `starter-files/` at the repository root. The project manual there is the one a project starts with. Its first line holds placeholders for the name of the project and the one sentence that says what it is. It links to the runbook of the project, which [project-md.md](project-md.md) holds. It has a section on the practices for working a plan. Its Checks and Conventions sections say the project has none.

The runbook a project starts with is `docs/SET_UP_THIS_PROJECT.md` among the starter files. Its steps are to install the `rusu` command and to set up the user with `rusu init`. It says the project needs nothing else yet.

The Conventions section a project starts with also raises a formatter. When a language of the stack has a formatter and no commit runs it, the agent asks the user whether commits are formatted automatically. On a yes, the formatter runs in a pre-commit hook of the project. A tool that fits the stack sets up the hook and installs it in each clone. The hook formats and stages only the files of its own commit, because other agents work in the same tree. The pre-commit hook belongs to the project, as [git/hooks.md](../recursive-planning/git/hooks.md) holds.

A rule every project starts with is a default. The project owns the text from its first session, and it rewrites or removes a section that does not fit it.

Beside the project manual and the runbook, a new project receives the blank root plan, `plans/README.md` with its `plans/MEMORY.md`. Its README holds the Intent and Plans sections with nothing filled in. Its memory file holds only its heading. None of them is part of the engine. A project starts with no `USER.md`, because each user is set up one way, as [user-instructions.md](../user-instructions.md) holds.

## Steps

- [x] The project manual a new project starts with
- [x] The runbook a new project starts with
- [x] The blank root plan

## Open threads

- Whether the blank root plan holds every section of a README waits on an answer in [QUESTIONS.md](QUESTIONS.md).
