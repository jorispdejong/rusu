# Install the command

`rusu` is one program per machine, and it serves every project on it. When `rusu --version` prints a version, the machine has it and there is nothing to install.

## What the machine needs

The install needs `curl` and `tar`, and `rusu` itself needs `git`. Check that all three are there. When one is missing, ask the user before you install it.

## Install it

The user's request to add Rusu covers this install. The script puts a program on their machine, so tell them what it placed and where. It downloads the newest release of `rusu` from GitHub, checks it against its published checksum, and places the one program in `~/.rusu/bin`. It needs no administrator rights.

On Linux, macOS, or Git Bash on Windows:

```
curl -fsSL https://raw.githubusercontent.com/jorispdejong/rusu/main/cli/install.sh | sh
```

In PowerShell on Windows:

```
irm https://raw.githubusercontent.com/jorispdejong/rusu/main/cli/install.ps1 | iex
```

When the script fails, give the user its message. A checksum that does not match means the download is not the published program, so it is never installed another way.

## Put it on the `PATH`

Every project with Rusu has a git hook that runs `rusu` after each commit. The hook finds it only when `~/.rusu/bin` is on the `PATH` of every new shell, so a `PATH` set for your own session is not enough.

- **In PowerShell** the script adds the folder itself.
- **Everywhere else** the script changes no file of the user. When the folder is missing from the `PATH`, the script says so. Ask the user whether you may add it to the settings of their shell, such as `~/.zshrc` or `~/.bashrc`, and add it on their yes. On a no, tell them that the hook will not find `rusu` until they add it themselves.

A shell that was already open does not see the change. Until a new one starts, put the folder on the `PATH` of each command you run, such as `PATH="$HOME/.rusu/bin:$PATH" rusu --version`.

The command is installed when `rusu --version` prints a version. Go on with [New project](/for-agents/new-project.md), unless the project already runs on Rusu.
