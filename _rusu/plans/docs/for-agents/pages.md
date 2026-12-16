# Pages

## What & why

An agent that is sent to the docs knows nothing about Rusu, and its user may know little more. The agent can meet a project in several states, and the right next move differs per state. This plan holds which pages the part has and what each one says. What belongs on any of them is held by the [README](README.md). How a page hands out its Markdown is held by [markdown.md](markdown.md).

## Approach

The part has a top page that tells an agent which state it is in, and one page per thing the agent then does. An agent with a new project reads the top page, Install the command and New project. Each page is complete for the agent that opens it, and is written by [HOW_TO_WRITE_INSTRUCTIONS.md](../../../docs/HOW_TO_WRITE_INSTRUCTIONS.md).

Links between the pages lead to their Markdown addresses, so any tool that follows one gets Markdown. On a rendered page the same link leads to the page, as [page.md](../site/page.md) holds.

### The top page

It stands at `/for-agents`, where the prompt sends the agent. It says in two or three sentences what Rusu is, in words the agent can repeat to its user. It then names each state by a sign the agent can check, with where to go.

- **The project holds no `_rusu/rusu.toml`, and no code or only the first files of a project.** It is a new project. The agent reads Install the command, then New project.
- **The project holds no `_rusu/rusu.toml`, and it holds code.** It is an existing project. The agent reads Existing project before it installs anything.
- **The project holds `_rusu/rusu.toml`.** It already runs on Rusu. The agent installs the command when the machine lacks it, and reads the `AGENTS.md` of the project, which takes over. A newer engine comes in through `rusu upgrade` and the manual `_rusu/docs/UPGRADE.md`.
- **The project holds `_rusu/.init/` and no `_rusu/rusu.toml`.** An install stopped halfway. The agent goes on with `rusu init`.
- **The user only wants to know what Rusu is.** The agent reads the pages of For humans, whose prose is written for it, and sends the user there for the figures.

When it is unclear whether a project is new or existing, it counts as existing, because that page changes nothing before the user has decided.

### Install the command

It stands at `/for-agents/install`. It covers one machine and no project.

- A machine that answers `rusu --version` has the command and needs no install.
- The machine needs `git`, `curl` and `tar`. The agent checks them first, and asks the user before it installs one that is missing.
- The page gives the line for a POSIX shell and the line for PowerShell. The request to add Rusu covers the install, so the agent asks nothing here and tells its user afterwards what was placed and where. The page says what the script does: it downloads the newest release from GitHub, checks it against its checksum and places one program in `~/.rusu/bin`.
- `rusu` has to be on the `PATH` for good, because the git hook of every project runs it. On Windows the script arranges that, and it counts from the next terminal. Elsewhere the script prints the folder, and the agent adds it to the shell settings of the user with their yes. Until a new shell starts, the agent runs the program by its full path.
- A failure is reported to the user with the message of the script. A checksum that does not match is never worked around.

### New project

It stands at `/for-agents/new-project`. It covers choosing the folder up to the moment the command takes over.

- The project is the folder the user names, or the open folder when it is empty or holds only the first files of the project. Otherwise the agent asks. A folder inside another git repository is refused by the command.
- The agent runs `rusu init` in the top folder of the project. The command creates the git repository when there is none.
- Placing the files is not the end. The command prints what comes next, such as a file to settle with the user or the setup to go through, and the agent follows it. The page repeats none of it. An agent that reads the files in `_rusu/.init/` can take them for the whole of what a file of the project may hold, so the command itself says that the project's own content stays.
- The user has to be there for the setup, because only they know what the project is. The agent tells them why it asks.
- An install or a setup that stopped goes on with `rusu init`.

### Existing project

It stands at `/for-agents/existing-project`. The agent explains and the user decides. Nothing is installed before that decision. The page gives the agent these facts to explain in its own words.

- `rusu init` works in a project that holds code. It changes no code. The files it places outside `_rusu/` are named, with the memory of Claude Code that one of them turns off. One that the project already holds is changed only together with the user.
- The install describes none of the code that is there. The plans start empty.
- Rusu needs code that is modular and the intention behind it. Most codebases lack both, and bringing them in is manual work that no command does.
- The user can go on, leave the project as it is, or start a new project with Rusu.

A user who goes on gets the same install as a new project, so the page then leads to Install the command and to New project.

## Steps

- [x] Design which pages the part holds and what each says.
- [x] Write the pages, and bring the Markdown of the [first page](../site/first-page.md) in line with them.
- [x] Bring the docs that `a7f2` reads in the figure One message, in [new-project.md](../for-humans/add-to-project/new-project.md), in line with the pages.
- [x] Give agents with no context the prompt and a local copy of the docs, one per state. Also try a folder that holds its own `CLAUDE.md` and a setup that stopped halfway. Fix the page or the command wherever an agent guesses or stalls.
- [ ] Try a new project against the real addresses, once the docs are online and a release holds the current engine.

## Open threads

- The newest release, `v0.1.0`, holds an engine without the setup. An agent that installs it gets no next step from `rusu init`, so New project ends nowhere until a newer release is out.
