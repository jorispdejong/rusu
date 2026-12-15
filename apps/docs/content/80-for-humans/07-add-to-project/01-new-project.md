# New project

You ask your agent to add Rusu, and it does the rest. It places every file, and then it fills them in with you.

## One message

The message is all you type. The agent reads the docs written for it, installs `rusu` on your machine, and checks that the machine has the tools Rusu needs. Then it makes a folder for the project, or takes the one you name, and runs `rusu init` in it. The command creates the git repository when there is none.

## Everything is placed

`rusu init` copies the files of Rusu into the project. In an empty folder nothing stands in the way, so it places the templates in the same run. When one of the files [outside `_rusu/`](/for-humans/add-to-project#every-file) is already there, the command leaves it alone. It puts what Rusu needs in `_rusu/.install/`, beside a copy of yours, and the agent settles each one with you.

Once nothing is left to settle, the agent runs `rusu init --finish`, which places the templates. They are blank, because only you know what goes in them. Git ignores `USER.md`, so it stays yours. The record, `_rusu/rusu.toml`, is written last, so an install that stopped halfway is seen and completed.

## The setup

The same chat goes on. The agent reads the prompt `_rusu/prompts/set-up-project.md`, which leads the setup. It questions you closely, one topic at a time: the project, the work, and you. It keeps asking until it can write the topic down without guessing.

The files hold the progress. The agent writes each answer into its file as it comes. `PROJECT.md` says the project is not set up until the last topic is written. Every session reads `PROJECT.md`, so when a setup stops halfway the next agent sees it, reads what is already written, and asks only for what is missing.
