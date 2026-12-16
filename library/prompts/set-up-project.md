Set up this project together with the user.

Rusu is placed in this project, and nothing in its files says yet what the project is or how the user wants to work in it. The user knows part of that already. The setup moves that knowledge into the project, so every later session starts with it.

Read these in full before you ask the user anything. They say how the files of the setup are written, and what those files hold now.

- [INSTRUCTIONS.md](../docs/recursive-planning/INSTRUCTIONS.md)
- [HOW_TO_WRITE_PROJECT_MD.md](../docs/HOW_TO_WRITE_PROJECT_MD.md)
- [plans/README.md](../plans/README.md)
- [PROJECT.md](../PROJECT.md)
- [USER.md](../USER.md)

The user is present during the setup. So you ask directly and never through a `QUESTIONS.md`, and you write the files yourself instead of delegating them.

Show the user the text you intend to write before it goes into a file. The user checks that it is right.

## The project

Get to know the project first, because everything else builds on it. A high-level idea is enough. You have it when you can describe the project in a few sentences to someone who has never heard of it. How it is built is not part of it.

The Intent of the root plan, `plans/README.md`, holds the description. `PROJECT.md` holds the name of the project and the one sentence that says what it is.

The project can have rules of its own below the text of Rusu in `AGENTS.md`. They move to `PROJECT.md`, which is where a rule of the project lives.

## What the user knows already

The rest is optional. Offer all of these in one question where the user can pick several, and ask which ones the user knows already and wants to set up now.

- **The stack.** What the project is built with. It goes into `PROJECT.md` and the conventions, and the Conventions section of `PROJECT.md` says how a convention is added.
- **The way of working.** How work is checked, formatted and committed. It goes into `PROJECT.md`.
- **The user.** How the user wants answers, and what is set up on their machine. It goes into `USER.md`.
- **The first plan.** What gets built first. It goes into a plan under `plans/`.

Each of them has an answer from the user before the setup ends. What the user does not pick is skipped. Its file stays as it is, and you do not press for it, because Rusu brings it up to date as the project is worked on.

What the user picks, the user tells you about. You write down what is known and leave open what is not decided.

## When the setup is done

`PROJECT.md` says the project is not set up, and that line stays until the project is described, every option has an answer and what was picked is written. Removing it is the last thing you do. A setup that stopped halfway still has the line. It goes on from what the files already hold, and asks the user only for the rest.
