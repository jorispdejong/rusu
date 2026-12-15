# Project setup

## What & why

A project that has just received Rusu holds the engine and nothing of its own. No file says what the project is, how it is checked or how it uses git, and every later session leans on those. The user knows them, and an agent that is never told to ask works without them.

What the project manual holds once it is written belongs to [project-md.md](project-md.md). Placing the starter files in a project belongs to [install/first-install.md](../../install/first-install.md).

## Approach

The files a new project receives have their source in `starter-files/` at the repository root. The project manual there is the one a project starts with. It says the project is not set up and names the setup manual. It holds the practices for working a plan as a section, which every project starts with. Its Checks and Conventions sections say the project has none.

A rule every project starts with is a default. The project owns the text from its first session, and it rewrites or removes a section that does not fit it.

A new project receives its starter files beside each other at the top of its `_rusu/` folder. One is the project manual it starts with, `PROJECT.md`. Another is the `USER.md` it starts with, which belongs to [user-instructions.md](../user-instructions.md). The last is `PROJECT_SETUP.md`, which helps an agent set Rusu up with the user. It tells the agent to question the user closely about the project. It also says how to write the answers down. None of them is part of the engine. `PROJECT_SETUP.md` exists only until the project is set up.

## Steps

- [x] The project manual a new project starts with
- [ ] The setup manual

## Open threads

- Setting a user up at the start. The first session of a user without user instructions goes through what the project needs from that user, so later work is not interrupted. The agent has to find every need the project states. The `USER.md` a project starts with links to this setup once it exists. A need met later without an answer belongs to [user-instructions.md](../user-instructions.md).
- The setup writes most of the project manual, so the setup manual has to send its agent to the manual on writing it.
