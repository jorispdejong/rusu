# User instructions

## What & why

Some of what an agent must remember is true for one user only, such as how that user wants an answer written. The project manual, the conventions and the plans are committed and shared. A fact about one user written there steers the agents of every other user wrong. The memory of an agent tool is never used in Rusu, so such a fact has no home.

The project instructions and the user instructions depend on each other. A convention of the project can rest on something that is true on one machine only, such as the browser binary that a Playwright convention expects in a per-machine cache. That fact about the machine has meaning only through the convention that uses it. The two are stated apart, and nothing ties one to the other.

Where each kind of fact about a project lives belongs to [self-maintenance](self-maintenance/README.md). Setting up the project with its first user belongs to [project-setup.md](project-instructions/project-setup.md).

## Approach

The user instructions hold what is true for one user of a project. They live inside the project and git ignores them, so each user has their own. A fact about the person, about the machine and about this user in this project share that one home.

`_rusu/.gitignore` holds the two rules, `/USER.md` and `/user`. The second has no trailing slash, so it also matches `user` when it is a link. It is a file of the engine, so an install places it with the rest. The rules live inside `_rusu/`, so the `.gitignore` of the project is never touched.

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

A need can have no answer yet. The project may state a need it did not state before. The agent that meets such a need asks the user for the answer at that moment. The answer is saved in the user instructions, so the need is asked about once. The user is asked only for what the work in front of the agent needs.

### A user who is not set up

A user who clones the project has no `USER.md`, because git ignores it. The user asked "how does a second user get onboarded?". Such a user is set up once, before any other work. `SET_UP_USER.md` is the only way a user is set up, also the first user of a new project, so a `USER.md` always means its user is set up.

- **The command reports it.** A project holds a user who is not set up when it has a record, holds the guide `_rusu/docs/SET_UP_USER.md` and has no `_rusu/USER.md`. Every command on the plans then ends what it prints, also its findings, with a notice to run `rusu init` before any other work. While the setup of the project is open, the notice is left out, because that setup leads to the user's part. A refusal and `--help` carry no notice. A project without the guide reports nothing. No line in `AGENTS.md` says it, because the user said such a line "is only necessary 1 time and the rest of the time, it's never necessary anymore."
- **`rusu init` leads the setup.** In a project with a record and no `USER.md`, it installs the hook and says to read the guide. During an open project setup it says so after the status of that setup. There the user is set up as one part of the project setup, after the project itself is described.
- **The guide** is `SET_UP_USER.md`, a manual of the engine. The agent first tells the user in a few sentences what the project is, unless the user has just described it. It offers the parts in one question, and each can be skipped: how the user wants to work with the agent, their machine, and what the project needs from each user, which the agent finds in `PROJECT.md` and the conventions before it asks. It reads `SELF_MAINTENANCE.md` before it writes, never asks for a secret, and summarizes what it intends to write before it writes it. `USER.md` is written last, so a setup that stops starts again in the next session. A user who skips every part still gets a `USER.md` that says so. A subagent has no user to ask, so it reports the missing setup to the agent that started it.
- **A worktree** shares the user of its main checkout, as the user agreed. When the main checkout has a `USER.md`, `rusu init` in the worktree links `USER.md` and `user/` to those of the main checkout. When it has none, the command says to write them there first and run `rusu init` again. The notice in a worktree says that `rusu init` links them.

### A secret

A secret of a user, such as the password of a test account, lives in a file that git ignores. The user instructions hold a pointer to it, which names the file and where in it the secret stands. They never hold the secret itself, because every session reads `USER.md` and a secret there reaches every one of them. The file is an env file unless the user or the project names another.

The rest of the answer stays in the user instructions, such as which test account is the user's. When a need asks for a secret that is not there yet, the agent names the file and the place, and the user enters the secret there. So the secret never passes through the conversation.

### An override

Where a user instruction and a project instruction disagree, the user instruction holds, for that user. The project instruction stays as it is. The user said "What I want to avoid is that the project instructions get overwritten by temporary user instructions". An override has no marking and no mechanism of its own, because it lives in the user instructions and that already says what it is.

## Steps

- [x] The two sides and what holds between them, in `SELF_MAINTENANCE.md`
- [x] The ignore file of `_rusu/` that keeps the user instructions out of git
- [x] The line in `AGENTS.md` that sends every session to `USER.md`, and what an agent does when a need has no answer
- [x] A user who is not set up, reported by the command and set up through `rusu init` and `SET_UP_USER.md`
- [x] The templates of the library send a user's own value to the user instructions, with a pointer for a secret, and keep a project's value in the project manual

## Open threads

- What an agent does when a need has no answer and no user is there to ask. It is one case of when an agent asks the user directly, which is an open thread of [recursive-planning/](recursive-planning/README.md).
- A link on Windows can need extra rights to create, and the link of a worktree is not tried there.
- Reusing what is true of a person across their projects is a later step, and the user said "definitely not for now".
