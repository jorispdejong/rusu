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

A prompt of the library, `set-up-project.md`, leads the setup. An install places it in `_rusu/prompts/` with the others. It tells the agent to set Rusu up with the user and to question the user closely, and it says where each answer is written.

The setup goes through three topics, in this order, because each one builds on the one before it.

- **The project:** what it is, who it is for and why it exists. The answers go into the root plan.
- **The work:** what it is built with, how it is checked and how it uses git. The answers go into `PROJECT.md` and the conventions.
- **The user:** how they want answers, and the tools and the machine they have. The answers go into `USER.md`.

### A setup that stops halfway

The files hold the progress, so no separate record of it exists that can disagree with them.

- The agent writes each answer into its file as it comes, so a stop in the middle of a topic loses nothing.
- `PROJECT.md` says the project is not set up until the last topic is written. That line leaves it last.
- Every session reads `PROJECT.md`, so the next agent learns of an unfinished setup without being told. It reads what is written and asks only for what is missing.

A user may open a session with another request while the project is not set up. The agent says so in one line and offers to finish the setup first. It does the request when the user prefers that.

## Steps

- [x] The project manual a new project starts with
- [ ] The prompt that leads the setup
- [x] The blank root plan

## Open threads

- Setting a user up at the start. The first session of a user without user instructions goes through what the project needs from that user, so later work is not interrupted. The agent has to find every need the project states. The `USER.md` a project starts with links to this setup once it exists. A need met later without an answer belongs to [user-instructions.md](../user-instructions.md).
- The setup writes most of the project manual, so the prompt has to send its agent to the manual on writing it.
- Whether a topic is committed once it is written. Uncommitted answers do not reach another worktree or clone.
