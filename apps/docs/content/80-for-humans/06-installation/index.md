# Installation

Rusu is one program, `rusu`. It is installed once on a machine, outside every project, and serves all the projects on that machine. Putting Rusu in a project comes after it, on [Add to project](/for-humans/add-to-project).

## Install the command

The command needs `git`, `curl` and `tar`. On Linux, macOS, or Git Bash on Windows:

```
curl -fsSL https://raw.githubusercontent.com/jorispdejong/rusu/main/cli/install.sh | sh
```

In PowerShell on Windows:

```
irm https://raw.githubusercontent.com/jorispdejong/rusu/main/cli/install.ps1 | iex
```

`rusu self update` replaces the program with its newest release. It changes no project.

## In depth

- [Upgrade](/for-humans/installation/upgrade): how a newer version of the engine comes in, also when the project edited its copy.
