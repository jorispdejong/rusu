# The user instructions

More than one person works on a project, and some of what an agent must know holds for one of them only. The user instructions hold it, in `USER.md`, apart from what every user shares.

## Three kinds of instructions

The instructions are of three kinds, and they differ in who they hold for.

- **The Rusu engine** is the same in every project.
- **The project instructions** hold for every user of the project. They are committed.
- **The user instructions** hold for one user only. They are ignored by git, so each user has their own.

The project states what it needs from a user, and the user instructions hold that user's answer. A convention says that a real flow is tested with a test user. Which test user it is belongs to each user.

So two agents in one project read the same engine and the same project instructions, and each reads the user instructions of its own user. Where a project instruction and a user instruction disagree, the user instruction holds, for that user. The project designs in Paper, and user B designs in code. So the agent of user B designs in code, and the project instruction stays as it is, because it is still true for user A.

## A tool only one user has

A convention may rest on a tool that some users have and others do not, such as a design app on one machine. The project cannot assume the tool. So the convention says what holds with it and what holds without it, and stays true for every user. Whether a user has the tool stands in their own `USER.md`.

Two agents then read the same convention and work in different ways. The agent of user A finds that user A has Paper, and designs a page there first. The agent of user B finds that user B has no Paper, and designs it in code. When `USER.md` does not say whether the user has the tool, the agent asks at the moment its work needs it, and the answer is saved there.

## Set up once

A fresh clone holds no `USER.md`, because git ignores it. Every `rusu` command on the plans then ends its output with a notice, and the agent runs `rusu init` before any other work. The agent follows the guide `SET_UP_USER.md`, and writes `USER.md` last, so a setup that stops starts again in the next session. The first user of a project is set up the same way, as part of [New project](/for-humans/add-to-project/new-project). What every user needs on a fresh clone is in [the runbook](/for-humans/what-a-project-holds/project-instructions#what-projectmd-holds) of the project.
