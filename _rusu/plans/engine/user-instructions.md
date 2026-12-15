# User instructions

## What & why

Some of what an agent must remember is true for one user only, such as how that user wants an answer written. The project manual, the conventions and the plans are committed and shared. A fact about one user written there steers the agents of every other user wrong. The memory of an agent tool is never used in Rusu, so such a fact has no home.

The project instructions and the user instructions depend on each other. A convention of the project can rest on something that is true on one machine only, such as the browser binary that a Playwright convention expects in a per-machine cache. That fact about the machine has meaning only through the convention that uses it. The two are stated apart, and nothing ties one to the other.

Where each kind of fact about a project lives belongs to [self-maintenance](self-maintenance/README.md). Setting a user up at the start belongs to [project-setup.md](project-instructions/project-setup.md).

## Approach

The user instructions hold what is true for one user of a project. They live inside the project and git ignores them, so each user has their own. A fact about the person, about the machine and about this user in this project share that one home.

`_rusu/.gitignore` holds the two rules, `/USER.md` and `/user/`. It is a file of the engine, so an install places it with the rest. The rules live inside `_rusu/`, so the `.gitignore` of the project is never touched.

### `USER.md`

`USER.md` sits beside `PROJECT.md` in `_rusu/`. It is to the user what `PROJECT.md` is to the project, "the summary and collection of all the things pertaining to the user instructions". What is worth detail "is in a separate folder, the same way that project.md points to conventions". That folder is `_rusu/user/`, and git ignores it too. `USER.md` holds one line per file in it, which names the moment to read the file. `AGENTS.md` sends every session to `USER.md`, beside the project manual and the manual of the plan folders.

### What belongs to the user

The test is whether a statement is true for another developer who clones the project. When it is, it belongs to the project.

- **The project holds** its rules, its checks and its commands, such as the command that runs a script.
- **The user holds** their preferences in communication, what is set up on their machine, the outside tools they have access to, and their own values, such as a test account.

`SELF_MAINTENANCE.md` states the two sides and what always holds between them, and [updates.md](self-maintenance/updates.md) owns that manual. The user said "the crux here is to define the world in which the agent lives as opposed to a path to follow". So the manual describes how the two relate, and an agent works out from that where a statement belongs.

### A need and its answer

The project states the need, and the user instructions hold the answer. A convention on testing a real flow says that it needs a test user, and that the user instructions hold it. The project never holds a user's value, and the user instructions never restate a rule of the project.

A tool only some users have is such a need. The user designs in Paper first, and "other users in the project might not have paper MCP set up". So the convention says "when designing any UI use paper, if it is available, as per the user instructions".

### A need without an answer

A need can have no answer yet. The user is new to the project, the clone or the worktree is fresh, or the project states a need it did not state before. A fresh clone has no `USER.md`, because git ignores it.

The agent that meets such a need asks the user for the answer at that moment. The answer is saved in the user instructions, so the need is asked about once. When `USER.md` is absent, saving the first answer creates it. The user is asked only for what the work in front of the agent needs.

A project that receives Rusu also receives a `USER.md` to start from, which says that the user is not set up yet. Its source is in `starter-files/`.

### A secret

A secret of a user, such as the password of a test account, lives in a file that git ignores. The user instructions hold a pointer to it, which names the file and where in it the secret stands. They never hold the secret itself, because every session reads `USER.md` and a secret there reaches every one of them. The file is an env file unless the user or the project names another.

The rest of the answer stays in the user instructions, such as which test account is the user's. When a need asks for a secret that is not there yet, the agent names the file and the place, and the user enters the secret there. So the secret never passes through the conversation.

### An override

Where a user instruction and a project instruction disagree, the user instruction holds, for that user. The project instruction stays as it is. The user said "What I want to avoid is that the project instructions get overwritten by temporary user instructions". An override has no marking and no mechanism of its own, because it lives in the user instructions and that already says what it is.

## Steps

- [x] The two sides and what holds between them, in `SELF_MAINTENANCE.md`
- [x] The `USER.md` a project starts with
- [x] The ignore file of `_rusu/` that keeps the user instructions out of git
- [x] The line in `AGENTS.md` that sends every session to `USER.md`, and what an agent does when a need has no answer
- [x] The templates of the library send a user's own value to the user instructions, with a pointer for a secret, and keep a project's value in the project manual

## Open threads

- What an agent does when a need has no answer and no user is there to ask. It is one case of when an agent asks the user directly, which is an open thread of [recursive-planning/](recursive-planning/README.md).
- Reusing what is true of a person across their projects is a later step, and the user said "definitely not for now".
