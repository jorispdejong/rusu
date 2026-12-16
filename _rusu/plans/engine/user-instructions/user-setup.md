# User setup

## What & why

A user who clones the project has no `USER.md`, because git ignores it. Their agent knows nothing that is true for them alone. What `USER.md` holds belongs to [user-md.md](user-md.md). The setup of the project itself belongs to [project-setup.md](../project-instructions/project-setup.md).

## Approach

The first user of a new project is set up the same way as every later one.

- **The command reports it.** A project holds a user who is not set up when it has a record, holds the guide `_rusu/docs/SET_UP_USER.md` and has no `_rusu/USER.md`. Every command on the plans then ends its output with a notice to run `rusu init` before any other work. The notice follows its findings too. While the setup of the project is open, the notice is left out, because that setup leads to the user's part. A refusal and `--help` carry no notice. A project without the guide reports nothing.
- **`rusu init` leads the setup.** In a project with a record and the guide and no `USER.md`, it installs the hook and says to read the guide. When the installer refuses, its refusal is printed and the setup goes on. During an open project setup it says so after the status of that setup. There the user is set up as one part of the project setup, after the project itself is described.
- **The guide** is `SET_UP_USER.md`, a manual of the engine. The agent first tells the user in a few sentences what the project is, unless the user has just described it. It offers the parts in one question, and the user can skip each. The parts are how the user wants to work with the agent, their machine, and what the project needs from each user. The agent finds that last part in `PROJECT.md` and the conventions before it asks. It reads `SELF_MAINTENANCE.md` before it writes. It asks for no secret. It summarizes what it intends to write before it writes it. `USER.md` is written last, so a setup that stops starts again in the next session. A user who skips every part still gets a `USER.md` that says so. A subagent has no user to ask, so it reports the missing setup to the agent that started it.
- **A worktree** shares the user of its main checkout. When the main checkout has a `USER.md`, `rusu init` in the worktree links `USER.md` and `user/` to those of the main checkout. When it has none, the command says to write them there first and run `rusu init` again. When the main checkout has a `USER.md`, the notice in a worktree says that `rusu init` links it. A link that points nowhere, such as one left after the main checkout moved, is replaced. Windows lets a user without extra rights create a link only in Developer Mode. Where Windows refuses the link, the command says to turn that mode on and to run `rusu init` again.

## Steps

- [x] A user who is not set up, reported by the command and set up through `rusu init` and `SET_UP_USER.md`

## Open threads

- Whether the link of a worktree works on Windows is unknown until the tests of a release run it there.
