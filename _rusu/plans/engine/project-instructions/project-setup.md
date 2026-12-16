# Project setup

## What & why

A project that has just received Rusu holds the engine and nothing of its own. No file says what the project is, how it is checked or how it uses git, and every later session leans on those. The user knows them, and an agent that is never told to ask works without them.

What the project manual holds once it is written belongs to [project-md.md](project-md.md). Placing the starter files in a project belongs to [install/first-install.md](../../install/first-install.md).

## Approach

The files a new project receives have their source in `starter-files/` at the repository root. The project manual there is the one a project starts with. It says the project is not set up and names the prompt that sets it up. It holds the practices for working a plan as a section, which every project starts with. Its Checks and Conventions sections say the project has none.

The Conventions section a project starts with also raises a formatter. When a language of the stack has a formatter and no commit runs it, the agent asks the user whether commits are formatted automatically. On a yes, the formatter runs in a pre-commit hook of the project, set up with a tool that fits the stack and installs the hook in each clone. The hook formats and stages only the files of its own commit, because other agents work in the same tree. The pre-commit hook belongs to the project, as [git/hooks.md](../recursive-planning/git/hooks.md) holds.

A rule every project starts with is a default. The project owns the text from its first session, and it rewrites or removes a section that does not fit it.

A new project receives its starter files beside each other at the top of its `_rusu/` folder. One is the project manual it starts with, `PROJECT.md`. Another is the `USER.md` it starts with, which belongs to [user-instructions.md](../user-instructions.md). The last is the blank root plan, `plans/README.md` with its `plans/MEMORY.md`. Its README holds the sections of a README with nothing filled in, and its memory file holds only its heading. None of them is part of the engine.

### The prompt

A prompt of the library, `set-up-project.md`, leads the setup. An install places it in `_rusu/prompts/` with the others. It speaks to the agent and names the user in the third person, because the user asked to "Remove the first-person from it". The user is present during the setup. So the agent asks the user directly, never through a `QUESTIONS.md`, and writes the files itself instead of delegating them.

The agent starts by reading what the setup writes with and into. The user named these files: the manual of the plan folders, `HOW_TO_WRITE_PROJECT_MD.md`, the root plan, `PROJECT.md` and `USER.md`. The agent shows the user the text it intends to write before it goes into a file, so the user can check that it says what they mean.

- **The project** comes first, because everything else builds on it. The user wants the instructions "to a minimum, because the idea is just to get a high-level idea so the project can be described in a few sentences at the highest level". The description goes into the Intent of the root plan. `PROJECT.md` gets the name of the project and the one sentence that says what it is. Rules of the project that stand below the text of Rusu in `AGENTS.md` move to `PROJECT.md`.
- **What the user knows already** is optional. It is the stack, the way of working, the user and the first plan. The user said these "should all be offered to the user to set up, or skipped", because "Rusu will take care of things like the stack or way of working being updated over time". The agent offers all of them in one question where the user picks several, "where the user can say which ones it knows already". Each has an answer before the setup ends. A skipped one leaves its file as it is, and the agent does not press for it. A picked one is written down as far as the user knows it, and what the user has not decided stays open.

The stack goes into `PROJECT.md` and the conventions, the way of working into `PROJECT.md`, the user into `USER.md`, and the first plan into a plan under `plans/`.

### A setup that stops halfway

The files hold the progress, so no separate record of it exists that can disagree with them.

- `PROJECT.md` says the project is not set up until the project is described, every option has an answer and what was picked is written. Removing that line is the last thing the setup does.
- Every session reads `PROJECT.md`, so the next agent learns of an unfinished setup without being told. It goes on from what the files already hold, and asks only for the rest.

A user may open a session with another request while the project is not set up. The agent says so in one line and offers to finish the setup first. It does the request when the user prefers that.

## Steps

- [x] The project manual a new project starts with
- [x] The prompt that leads the setup
- [x] The blank root plan

## Open threads

- Setting a user up at the start. The first session of a user without user instructions goes through what the project needs from that user, so later work is not interrupted. The agent has to find every need the project states. The `USER.md` a project starts with links to this setup once it exists. A need met later without an answer belongs to [user-instructions.md](../user-instructions.md).
- Whether what the setup writes is committed once it is written. Uncommitted answers do not reach another worktree or clone.
