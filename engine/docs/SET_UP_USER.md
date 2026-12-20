# Set up a user

A user who works in this project for the first time has no `USER.md`, because git ignores it. Their agent knows nothing that is true for them alone, and would interrupt its work to ask for each thing it needs. So the user is set up once, before any other work.

While the setup of the project is open, setting up the user is one part of it. It comes after the project itself is described, because this setup builds on that description.

The setup is a conversation with the user, who is there throughout and waits on it. So you ask the user directly, and the two cases of asking in `AGENTS.md` do not apply. You write the files yourself. A subagent has no user to ask, so it reports the missing setup to the agent that started it and goes on with its task.

## The project comes first

The user may be new to the project. Skip this when they have just described the project to you. Before you ask anything, tell them in a few sentences what the project is, from [PROJECT.md](../PROJECT.md) and the root plan, [plans/README.md](../plans/README.md).

## What to understand

Offer these parts in one question where the user can pick several. Every part can be skipped.

- **How they want to work with you.** Their communication style, and the workflows that are theirs alone.
- **Their machine.** What is set up on it, and which outside tools they have access to.
- **What the project needs from each user,** such as which test account is theirs. `PROJECT.md` and the conventions in `_rusu/conventions/` state each need and say that the user instructions hold the answer. Find them before you ask, and name each one to the user.

Read [SELF_MAINTENANCE.md](SELF_MAINTENANCE.md) before you write. It says what belongs to the user and what belongs to the project.

Never ask for a secret, such as a password. Name the file that git ignores and the place in it, and the user enters the secret there.

## The setup is done when `USER.md` exists

The `rusu` command reports a user without a `USER.md` as not set up. So you write `_rusu/USER.md` last, once the user has answered or skipped every part. A setup that stops before that starts again in the next session.

A user who skips every part still gets a `USER.md`. It says that they skipped the setup, so that no later agent asks again.

Summarize for the user what you intend to write, and write it once they agree. Nothing is committed, because git ignores these files.
