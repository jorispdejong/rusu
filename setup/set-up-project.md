Set up this project together with the user.

Rusu is placed in this project and needs to be set up with the user. First, to understand how to work in Rusu, read these files from `_rusu/`.

- [INSTRUCTIONS.md](../docs/recursive-planning/INSTRUCTIONS.md)
- [HOW_TO_WRITE_PROJECT_MD.md](../docs/HOW_TO_WRITE_PROJECT_MD.md)
- [plans/README.md](../plans/README.md)
- [PROJECT.md](../PROJECT.md)

Second, read the rest of the files in this project, if there are any, to get to know its current state.

The objective is to understand the project and update `_rusu/`. The user started the setup and is there throughout it. So you ask the user everything directly, and the two cases of asking in `AGENTS.md` do not apply. You write the files yourself instead of delegating them.

## What to understand

Get to know the project first, because everything else builds on it. A high-level idea is enough. You have it when you can describe the project in a few sentences to someone who has never heard of it. How it is built is not part of it.

The Intent of the root plan, `plans/README.md`, holds the description. `PROJECT.md` holds the name of the project and the one sentence that says what it is.

The rest is optional. Offer all of these parts in one question where the user can pick several. Ask which ones the user knows already and wants to set up now.

- **The stack.** What the project is built with. It goes into `PROJECT.md` and the conventions. The Conventions section of `PROJECT.md` says how a convention is added. Also update [SET_UP_THIS_PROJECT.md](../docs/SET_UP_THIS_PROJECT.md) if necessary.
- **The project's way of working.** The rules and workflows specific to the project, such as how git is used, how work is checked and formatted, and which external tools are used. They go into `PROJECT.md`. Also update [SET_UP_THIS_PROJECT.md](../docs/SET_UP_THIS_PROJECT.md) if necessary.
- **The user's way of working.** The rules and workflows specific to the user, such as machine-specific information, accounts and communication style. Follow [SET_UP_USER.md](../docs/SET_UP_USER.md) for this part, also when the user skips it.
- **The first plan.** What gets built first. It goes into a plan under `plans/`.

Rules of the project's own can stand in `AGENTS.md`, beside the text of Rusu. Move them to `PROJECT.md`, also when the user skips the project's way of working. `AGENTS.md` then holds only the text of Rusu, and every rule of the project stands where an agent looks for it.

Any of these parts can be left out of the setup. What is not set up now, Rusu will bring up to date as the project is worked on.

## Don't lose sight of the objective

The setup can drag out when the user decides to set up optional parts. Do not lose sight of the objective, which is to bring the project up to date with everything the user knows about it. Be thorough in understanding what the user tells you, because understanding takes time and effort. At the same time, keep an overview of the high-level steps that lead to the end of the setup.

## Verify

Before you write anything into a file, verify with the user what you intend to write.

- **The project description** is shown word for word, exactly as you intend to write it, because it is the most important part to get right.
- **The other parts** are paraphrased and summarized, without the system design of Rusu. The user might not know how Rusu works, and then cannot verify its design. Things like the relationship between `PROJECT.md` and `USER.md` are yours to handle. Verify with the user only what they have knowledge of.

## When the setup is done

[progress.md](progress.md) lists the parts of the setup. The user's way of working is not in it, because each user has their own. That part is open while this user has no `USER.md`. Update the mark of a part the moment it changes, because a setup that stops halfway goes on from this list. Commit each time a part is written down, so that it can also go on in another clone.

Once every part is written down or skipped, read everything you wrote once more and check it against what the user told you. Then run `rusu init --finish` in the top folder of the project. It ends the setup. Commit the result.
