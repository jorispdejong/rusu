# Shared code of the commands

## What & why

The plan system has several commands, and each one resolves a path, writes a file and calls git. A command that does one of these in a way of its own answers differently from the others on the same input. A file written halfway, or a git call that answers for the wrong repository, corrupts the records the system rests on.

What one command does belongs to the plan of that command. How a command is named, dispatched and reports its result belongs to [the command plan of the cli](../../cli/command.md).

## Approach

### The modules

The commands of the plan system are modules of the binary, under `cli/src/plans/`. Each command is one module with a `run` function. Each shared module holds one concern, such as git access, path resolution or the files of the plan tree.

A command receives the folder it starts from as an argument. It never reads the current directory of the process, so the tests of the crate run side by side in one process.

### Arguments

A flag takes its value as the next word or behind an equals sign, such as `--under docs` and `--under=docs`. Flags and other arguments come in any order. Every word after a bare `--` is an argument and never a flag. A flag the command does not know is answered with the usage of the command.

A plan argument is a `.md` file inside the plan tree. A `README.md` covers no code and is refused as a key.

A path argument is tried against the folder the command starts from and against the repository root. When both exist as different files the command refuses and asks for an absolute path. A path that exists nowhere is read against the root, unless only the other reading lands inside the repository. That last case is how a deleted plan named from a folder below the root still resolves.

### Paths

A path is compared in its real form, with every symbolic link followed. The repository root that git names and a path argument both take that form through one function. A path that exists nowhere takes the real form of its nearest folder that exists.

A path is stored and printed relative to the repository root, with forward slashes on every platform. The root itself is `.`.

A prefix covers a path when the two are equal or the path sits in a folder below the prefix. The prefix `.` covers every path.

### JSON

The binary uses the standard library alone, so it holds its own JSON reader and writer. The reader keeps the keys of an object in the order of the file, and a key given twice keeps its last value. The writer prints an indent of two spaces, the keys in the order given, characters outside ASCII as they are, and a line feed at the end.

A file that is absent reads as an empty object. A file that is not JSON, or whose top value is not an object, is refused with its path.

### Writes

`coverage.json` and `boundary.json` are written to a sibling temporary file and moved into place, so a crash leaves the old file whole. They are written with line feeds on every platform, with sorted keys.

A command that writes a file prints the `git add` and `git commit` lines for it, because a file git has never seen cannot be committed by path alone.

### Git

Git is called as a process. A machine without git gets the refusal `git is not installed or not on PATH`, and a folder outside every repository gets `not inside a git repository`.

Git discovery drops `GIT_DIR` and `GIT_WORK_TREE` from the environment. A hook exports them, and with them set git answers with the current directory as the repository root.

Paths are handed to git in chunks that stay inside the command length limit.

### Tests

The tests sit in `cli/tests/`, one file per group of commands. Each test runs against a git repository of its own, built in a temporary folder by one shared helper module.

## Steps

No steps yet.

## Open threads

No open threads yet.
