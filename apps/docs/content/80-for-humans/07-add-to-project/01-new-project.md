# New project

You ask your agent to add Rusu, and it does the rest. It places every file, and then it fills them in with you.

## One message

The message is all you type. The agent reads the docs written for it, installs `rusu` on your machine, and checks that the machine has the tools Rusu needs. Then it makes a folder for the project, or takes the one you name, and runs `rusu init` in it. The command creates the git repository when there is none.

## Everything is placed

`rusu init` copies the files of Rusu into the project. In an empty folder nothing stands in the way, so it places the templates in the same run. When one of the files [outside `_rusu/`](/for-humans/add-to-project#every-file) is already there, the command leaves it alone. It puts what Rusu needs in `_rusu/.init/`, beside a copy of yours, and the agent settles each one with you.

Once nothing is left to settle, the agent runs `rusu init` again, which places the templates: `PROJECT.md`, the root plan and the runbook `_rusu/docs/SET_UP_THIS_PROJECT.md`. They are blank, because only you know what goes in them. The record, `_rusu/rusu.toml`, is written last, so an install that stopped halfway is seen and completed.

## The setup

The same chat goes on. The agent reads the prompt `_rusu/.init/set-up-project.md`, which leads the setup. It gets to know the project first. A high-level idea is enough, and you see how it would write that down before it goes into a file.

The rest is optional: the stack, the way of working, you, and the first plan. The agent offers them in one question, and you pick what you know already. What is true for you alone goes into your own `USER.md`, which git ignores. What you skip is no loss, because Rusu keeps the files up to date as the project is worked on.

The folder `_rusu/.init/` exists until the setup is done. It keeps track of which parts are written down and which are skipped, and a line in `AGENTS.md` sends every new session to it. So when a setup stops halfway, the next agent goes on from there.

## Ready to work

When every part has its answer, the agent checks the whole setup. Then it runs `rusu init --finish`, which removes the folder `_rusu/.init/` and the line in `AGENTS.md`. The command refuses while a part has no answer, so a setup never ends half done. Last, the agent commits the project. From here on, every session starts with what you told it.

Another user who clones the project has no `USER.md`, because git ignores it. The `rusu` command tells their agent, which sets them up the same way: it runs `rusu init`, asks what is true for them alone, and writes their `USER.md`. What the project needs on a new machine is in the runbook `_rusu/docs/SET_UP_THIS_PROJECT.md`, which the agents keep up to date.
