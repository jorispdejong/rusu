# New project

## What & why

An agent that has the command still has to know which folder is the project. It also has to know that the work goes on after the files are placed. This plan holds the page that brings a new project to the moment the command takes over. How the command gets on the machine is held by [install.md](install.md). What `rusu init` does is held by [first-install.md](../../install/first-install.md).

## Approach

The page stands at `/for-agents/new-project`. It sends an agent without the command to [Install the command](install.md) first. Then it starts at the choice of the folder.

- The project is the folder the user names. When they name none, it is the open folder, provided that folder is empty or is the project itself. In any other case, such as a home folder or a folder of several projects, the agent asks. When the command refuses the folder because it lies inside another git repository, the agent asks the user which folder is right.
- The agent runs `rusu init` in the top folder of the project. The page says what the command does about the git repository, as [first-install.md](../../install/first-install.md) holds it.
- Once the files are placed, the command prints what comes next, and the agent follows it. That can be a file to settle with the user, or the setup to go through.
- The user has to be there for the setup, because only they know what the project is. The agent tells them why it asks. They can skip most of the setup, and a later session can go on with it.
- An install or a setup that stopped goes on when the agent runs `rusu init` again.

## Steps

- [x] Design and write the page.
- [x] Try a new project against the real addresses.

## Open threads

No open threads yet.
