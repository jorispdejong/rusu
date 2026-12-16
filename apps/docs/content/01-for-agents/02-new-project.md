# New project

The `rusu` command has to be on the machine. Read [Install the command](/for-agents/install.md) when `rusu --version` gives no answer.

## The folder

Rusu goes into the top folder of the project. That is the folder the user named, or else the open folder when it is empty or is the project itself. In any other case, such as a home folder or a folder that holds several projects, ask the user which folder to use or what to call a new one.

A project is one git repository. `rusu init` creates the repository when there is none, and refuses a folder that lies inside another one. That refusal often means the folder is the wrong one, so ask the user which is right.

## The user takes part

Rusu holds what the user knows about the project, and only they can tell you. So adding it ends in a conversation about what the project is and how they want to work. When you ask your first question, tell the user why you ask. They can skip most of it, and an agent can go on with it in a later session.

## Run `rusu init`

Run `rusu init` in the top folder of the project. It places the files of Rusu. It changes no file outside `_rusu/` that the project already holds.

The files being in place is not the end. The command prints what comes next, and you follow it until it says the setup is done. An install or a setup that stopped goes on when you run `rusu init` again.
