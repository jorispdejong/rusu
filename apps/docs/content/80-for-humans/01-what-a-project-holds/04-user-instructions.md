# The user instructions

More than one person works on a project, and some of what an agent must know holds for one of them only. The user instructions hold it, in `USER.md`, apart from what every user shares.

## Three kinds of instructions

The instructions are of three kinds, and they differ in who they hold for.

- **The Rusu engine** is the same in every project.
- **The project instructions** hold for every user of the project. They are committed.
- **The user instructions** hold for one user only. They are ignored by git, so each user has their own.

The project states what it needs from a user, and the user instructions hold that user's answer. A convention says that a real flow is tested with a test user. Which test user it is belongs to each user.

So two agents in one project read the same engine and the same project instructions, and each reads the user instructions of its own user. Where a project instruction and a user instruction disagree, the user instruction holds, for that user. The project designs in Paper, and user B designs in code. So the agent of user B designs in code, and the project instruction stays as it is, because it is still true for user A.

## Set up once

A fresh clone holds no `USER.md`, because git ignores it. Every `rusu` command on the plans then ends its output with a notice, and the agent runs `rusu init` before any other work. The agent follows the guide `SET_UP_USER.md`, and writes `USER.md` last, so a setup that stops starts again in the next session. The first user of a project is set up the same way, as part of [New project](/for-humans/add-to-project/new-project). What every user needs on a fresh clone is in [the runbook](/for-humans/what-a-project-holds/project-instructions#what-projectmd-holds) of the project.
