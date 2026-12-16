# Intent

## What & why

Some of what an agent must remember is true for one user only, such as how that user wants an answer written. The project manual, the conventions and the plans are committed and shared. A fact about one user written there steers the agents of every other user wrong. The memory of an agent tool is never used in Rusu, so such a fact has no home.

The project instructions and the user instructions depend on each other. A convention of the project can rest on something that is true on one machine only, such as the browser binary that a Playwright convention expects in a per-machine cache. That fact about the machine has meaning only through the convention that uses it. The two are stated apart. Nothing ties one to the other.

A user who joins a project brings facts about themselves that the project has never held, and their agent starts without any of them.

Where each kind of fact about a project lives belongs to [self-maintenance](../self-maintenance/README.md). Setting up the project with its first user belongs to [project-setup.md](../project-instructions/project-setup.md).

## Approach

The user instructions hold what is true for one user of a project. They live inside the project. Git ignores them, so each user has their own. `USER.md` is their entry, and every session reads it.

A user without a `USER.md` is set up once, before any other work, through `rusu init` and the guide `SET_UP_USER.md`. That is the only way a user is set up, so a `USER.md` always means its user is set up.

# Plans

- [~] [user-md.md](user-md.md) -> `USER.md` and its folder, what belongs to the user, and how a user instruction meets a project instruction
- [x] [user-setup.md](user-setup.md) -> how a user who is not set up is reported, and how `rusu init` and `SET_UP_USER.md` set them up

# Cursor

[user-md.md](user-md.md) waits on its open thread.

# Open threads

- Reusing what is true of a person across their projects is a later step. The user said "definitely not for now".
