# Scripts package

Part of [recursive planning](README.md).

## Scope

The Python project that holds the commands of the plan system, and the code every command shares: how an argument is resolved, how a file is written, and how git is called. What one command does belongs to the plan of that command.

## Approach

### The package

The tooling is one Python project with no runtime dependency. Every command runs as `uv run <command>` from the scripts folder. Each module holds one concern, such as git access, path resolution or the layout of the drift report, and each command is a module of its own.

### Arguments

A plan argument is a `.md` file inside the plan tree. A `README.md` covers no code and is refused as a key.

A path argument is tried against the current directory and against the repository root. When both exist as different files the command refuses and asks for an absolute path. A path that exists nowhere is read against the root, unless only the other reading lands inside the repository. That last case is how a deleted plan named from the scripts folder still resolves.

### Writes

`coverage.json` and `boundary.json` are written to a sibling temporary file and moved into place, so a crash leaves the old file whole. They are written with line feeds on every platform, with sorted keys.

A command that writes a file prints the `git add` and `git commit` lines for it, because a file git has never seen cannot be committed by path alone.

### Git

Git discovery drops `GIT_DIR` and `GIT_WORK_TREE` from the environment. A hook exports them, and with them set git answers with the current directory as the repository root.

Paths are handed to git in chunks that stay inside the command length limit.

### Tests

The tests mirror the source folders. Each test runs against a git repository of its own, built in a temporary folder.
