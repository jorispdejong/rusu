# Overview

## What & why

An agent that is sent to the docs knows nothing about Rusu, and its user may know little more. The project can be in several states, and each state asks for a different next move. This plan holds the top page of the part, which tells the agent which state the project is in. What the agent then does is held by the plan of the page it is sent to.

## Approach

The page stands at `/for-agents`. It says in two or three sentences what Rusu is, in words the agent can repeat to its user. It then names each state by a sign the agent can check, and says where to go from there. The signs of an install come before the question whether the project holds code, because a project with a stopped install can hold code too.

- **The project holds `_rusu/rusu.toml`.** It already runs on Rusu. Its `AGENTS.md` takes over from the pages. The agent installs the command when the machine lacks it, and then runs `rusu init`. The command goes on with whatever is not set up yet, for the project or for this user. The agent runs `rusu upgrade` only when the user asks for a newer version.
- **The project holds `_rusu/.init/` and no `_rusu/rusu.toml`.** An install stopped halfway. The agent installs the command when the machine lacks it, and goes on with `rusu init`.
- **The project holds no `_rusu/rusu.toml`, and it holds code.** It is an existing project. The agent reads [Existing project](existing-project.md) before it installs anything.
- **The project holds no `_rusu/rusu.toml`, and no code or only the first files of a project.** It is a new project. The agent reads [Install the command](install.md), then [New project](new-project.md).
- **The user only wants to know what Rusu is.** The agent reads the pages of For humans, whose prose is written for agents. It sends the user there for the figures.

A project that could be new or existing counts as existing, because the page for an existing project changes nothing before the user has decided. When no project is open and the user named none, the agent asks which folder it is.

## Steps

- [x] Design and write the page.
- [x] Give agents with no context the prompt and a local copy of the docs, one per state. Also try a folder that holds its own `CLAUDE.md` and a setup that stopped halfway. Fix the page or the command wherever an agent guesses or stalls.

## Open threads

No open threads yet.
