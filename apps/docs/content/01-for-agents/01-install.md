# Install

The `rusu` command is one binary per machine. It needs `git`, `curl` and `tar`.

## Install the command

On Linux, macOS, or Git Bash on Windows:

```
curl -fsSL https://raw.githubusercontent.com/jorispdejong/rusu/main/cli/install.sh | sh
```

In PowerShell on Windows:

```
irm https://raw.githubusercontent.com/jorispdejong/rusu/main/cli/install.ps1 | iex
```

`rusu self update` replaces the binary with its newest release.

## Put Rusu in a project

In the top folder of a project's git repository, `rusu init` places the newest version of the engine and the prompts of the library, and records the version. `rusu upgrade` brings the project to a newer version later.
