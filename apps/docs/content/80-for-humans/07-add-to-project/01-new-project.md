# New project

A new project is set up in two moments. A command places every file, and then an agent fills them in with you.

## Everything is placed

`rusu init` runs in the top folder of the project, and creates the git repository when there is none. It copies the newest engine into the project, with the prompts. It also places the files that belong to this project alone: the root plan, `PROJECT.md` and `USER.md`. Those are blank, because only you know what goes in them. Git ignores `USER.md`, so it stays yours.

When one of the files outside `_rusu/` is already there, the agent first [settles it with you](/for-humans/add-to-project#every-file), and `rusu init --finish` places the blank files after that.

The record, `_rusu/rusu.toml`, is written last. An install that stopped halfway has no record, so running the command again completes it.

## The setup

The setup is one conversation, led by the prompt `_rusu/prompts/set-up-rusu.md`. The agent questions you closely, one topic at a time: the project, the work, and you. It keeps asking until it can write the topic down without guessing.

The files hold the progress. The agent writes each answer into its file as it comes. `PROJECT.md` says the project is not set up until the last topic is written. Every session reads `PROJECT.md`, so when a setup stops halfway the next agent sees it, reads what is already written, and asks only for what is missing.
