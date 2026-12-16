# USER.md

## What & why

Whether a statement is true for one user only is often unclear. A wish of one user can also contradict a rule of the project. Setting up a user who has no `USER.md` belongs to [user-setup.md](user-setup.md). Where each kind of fact about a project lives belongs to [self-maintenance](../self-maintenance/README.md).

## Approach

A fact about the person, about the machine and about this user in this project share one home in the user instructions.

`_rusu/.gitignore` holds the rules `/USER.md` and `/user`. `/user` has no trailing slash, so it also matches `user` when it is a link. It is a file of the engine, so an install places it with the rest. The rules live inside `_rusu/`, so the project's own `.gitignore` stays as it is.

### `USER.md`

`USER.md` sits beside `PROJECT.md` in `_rusu/`. It is to the user what `PROJECT.md` is to the project, "the summary and collection of all the things pertaining to the user instructions". What is worth detail "is in a separate folder, the same way that project.md points to conventions". That folder is `_rusu/user/`, and git ignores it too. `USER.md` holds one line per file in it, which names the moment to read the file.

### What belongs to the user

The test is whether a statement is true for another developer who clones the project. When it is, it belongs to the project.

- **The project holds** its rules, its checks and its commands, such as the command that runs a script.
- **The user holds** their preferences in communication, what is set up on their machine, the outside tools they have access to, and their own values, such as a test account.

`SELF_MAINTENANCE.md` states the two sides and what always holds between them. [updates.md](../self-maintenance/updates.md) owns that manual. The user said "the crux here is to define the world in which the agent lives as opposed to a path to follow". So the manual describes how the two relate. From that, an agent works out where a statement belongs.

### A need and its answer

The project states the need, and the user instructions hold the answer. A convention on testing a real flow says that it needs a test user. It says that the user instructions hold that user. A user's value lives only in the user instructions. A rule of the project lives only in the project.

A tool only some users have is such a need. The user designs in Paper first. "Other users in the project might not have paper MCP set up". So the convention says "when designing any UI use paper, if it is available, as per the user instructions".

### A need without an answer

A need can have no answer yet. The project may state a need it did not state before. The agent that meets such a need asks the user for the answer at that moment. The answer is saved in the user instructions, so the need is asked about once. The user is asked only for what the work in front of the agent needs.

### A secret

A secret of a user, such as the password of a test account, lives in a file that git ignores. The user instructions hold a pointer to it, which names the file and where in it the secret stands. The secret itself stays in that file. Every session reads `USER.md`, so a secret there would reach every session. The file is an env file unless the user or the project names another.

The rest of the answer stays in the user instructions, such as which test account is the user's. When a need asks for a secret that is not there yet, the agent names the file and the place. The user enters the secret there. So the secret stays out of the conversation.

### An override

Where a user instruction and a project instruction disagree, the user instruction holds, for that user. The project instruction stays as it is. The override lives in the user instructions like any other user instruction.

## Steps

- [x] The two sides and what holds between them, in `SELF_MAINTENANCE.md`
- [x] The ignore file of `_rusu/` that keeps the user instructions out of git
- [x] What an agent does when a need has no answer, stated in [entry-files.md](../entry-files.md)
- [x] The templates of the library send a user's own value to the user instructions, with a pointer for a secret, and keep a project's value in the project manual

## Open threads

- What an agent does when a need has no answer and no user is there to ask. It is one case of when an agent asks the user directly, which is an open thread of [recursive-planning/](../recursive-planning/README.md).
