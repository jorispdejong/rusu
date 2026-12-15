# New project

A new project is set up in two moments. A command places every file, and then an agent fills them in with you.

## Everything is placed

`rusu init` runs at the top of the project's repository. It copies the newest engine into the project, with the prompts. It also places the files that belong to this project alone: the root plan, `PROJECT.md` and `USER.md`. Those are blank, because only you know what goes in them. Git ignores `USER.md`, so it stays yours.

The record, `_rusu/rusu.toml`, is written last. An install that stopped halfway has no record, so running the command again completes it.

## The setup

The setup is one conversation, led by the prompt `_rusu/prompts/set-up-rusu.md`. The agent questions you closely, one topic at a time: the project, the work, and you. It keeps asking until it can write the topic down without guessing.

The files hold the progress. The agent writes a topic into its file before it starts the next one. `PROJECT.md` says the project is not set up until the last topic is written. Every session reads `PROJECT.md`, so when a setup stops halfway the next agent sees it, reads what is already written, and asks only for what is missing.
