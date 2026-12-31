# Install the command

## What & why

A project runs on Rusu only on a machine that has the `rusu` command. A machine can also lack the tools the install needs. This plan holds the page an agent follows to get the command on the machine. What the install scripts do is held by [reaching-a-machine.md](../../cli/reaching-a-machine.md). What the agent does once the command is there is held by [new-project.md](new-project.md).

## Approach

The page stands at `/for-agents/install`. It is about the machine and not about a project.

- A machine that answers `rusu --version` has the command and needs no install.
- The machine needs `git`, `curl` and `tar`. The agent checks them first, and asks the user before it installs one that is missing.
- The page gives the line for a POSIX shell and the line for PowerShell. The request to add Rusu covers the install, so the agent runs the line without asking. Afterwards it tells the user what was placed and where. The page says briefly what the script does, as [reaching-a-machine.md](../../cli/reaching-a-machine.md) holds it.
- `rusu` has to be on the `PATH` for good, because the git hook of every project runs it. Where the script leaves the `PATH` as it is, the agent asks the user whether it may add the folder to their shell settings. On a yes, it adds the folder. On a no, it tells the user that the hook will not find `rusu` until they add the folder themselves. Until a new shell starts, the agent puts the folder on the `PATH` of each command it runs.
- When the script fails, the agent gives the user its message. A checksum that does not match means the download is not the published program, so the agent never installs it another way.
- Once `rusu --version` prints a version, the page leads to [New project](new-project.md), unless the project already runs on Rusu.

## Steps

- [x] Design and write the page.

## Open threads

No open threads yet.
