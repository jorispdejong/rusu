# Shared code of the commands

## What & why

The plan system has several commands, and each one resolves a path, writes a file and calls git. A command that does one of these in a way of its own answers differently from the others on the same input. A file written halfway, or a git call that answers for the wrong repository, corrupts the records the system rests on.

What one command does belongs to the plan of that command. How a command is named, dispatched and reports its result belongs to [the command plan of the cli](../../cli/command.md).

## Approach

### The modules

The modules that serve every part of the binary sit at the root of the crate, beside `files.rs`. They read and write JSON, call git, resolve a path and move a file into place whole. The commands of the plan system use them, and so do the hook commands and [the questions](../communication/questions.md). Each of them holds one concern.

The code of the plan tree sits beside the commands of the plan system, under `cli/src/plans/`. It knows the files of the tree, such as `coverage.json` and `boundary.json`, and what a plan is. The history of a commit range is shared code of the detector alone, and [drift.md](drift.md) owns it.

### What a plan is

One module of the plan tree says what a plan is, and every part of the binary that asks goes through it. It is the one door through which the questions know a plan, and the cleanup asks it which folders are plan folders.

- A plan folder is a folder of the plan tree that holds a `README.md`.
- A plan file is a `.md` file in a plan folder, other than `README.md`, `MEMORY.md` and `DRIFT.md`.
- A folder whose name starts with an underscore, such as `_docs/`, holds no plan, and neither does anything beneath it.
- A `README.md` stands for its folder.
- A path has the form of a plan when it starts at `_rusu/plans`, has forward slashes and ends in no slash. None of its parts is empty, `.` or `..`, and none below `_rusu/plans` starts with an underscore. Its last part is none of `README.md`, `MEMORY.md` and `DRIFT.md`.

The door also offers the words that refuse a path which is no plan, so every refusal names a plan the same way.

### The plan tree

The plan tree is `_rusu/plans/`, and it is the one root. Every command finds that root itself, so none takes it as an argument. A single root gives every agent the same starting file. An area that could be a root of its own is a child folder.

### Arguments

A plan argument is a `.md` file inside the plan tree. A `README.md` covers no code and is refused as a key.

A path argument is tried against the folder the command starts from and against the repository root. When both exist as different files the command refuses and asks for an absolute path. A path that exists nowhere is read against the root, unless only the other reading lands inside the repository. That last case is how a deleted plan named from a folder below the root still resolves.

### Paths

A path is compared in its real form, with every symbolic link followed. The repository root that git names and a path argument both take that form through one function. A path that exists nowhere takes the real form of its nearest folder that exists.

A path is stored and printed relative to the repository root, with forward slashes on every platform. The root itself is `.`.

A prefix covers a path when the two are equal or the path sits in a folder below the prefix. The prefix `.` covers every path.

### JSON

The binary uses the standard library alone, so it holds its own JSON reader and writer. The reader keeps the keys of an object in the order of the file, and a key given twice keeps its last value. A second reader keeps every value of a key given twice, in the order of the file, for a file where a key that stands twice is an error to refuse, such as [a store of questions](../communication/questions.md). The writer prints an indent of two spaces, the keys in the order given, characters outside ASCII as they are, and a line feed at the end.

A file that is absent reads as an empty object. A file that is not JSON, or whose top value is not an object, is refused with its path.

### Writes

`coverage.json` and `boundary.json` are written with line feeds on every platform. The keys of `coverage.json` are sorted at both levels. `boundary.json` holds `include` before `exclude`, each a sorted list. Every file of the plan tree a command writes goes to a sibling temporary file first and is moved into place, so a crash leaves the old file whole. The temporary file carries the id of the process in its name, so two commands that write one file at once never share it.

A command that writes a `coverage.json` or [the cleanup ledger](cleanup/ledger.md) prints the `git add` and `git commit` lines for it, because a file git has never seen cannot be committed by path alone.

### Git

Git is called as a process. A machine without git gets the refusal `git is not installed or not on PATH`. A folder outside every repository gets `not inside a git repository`.

Every call to git drops `GIT_DIR` and `GIT_WORK_TREE` from the environment. A hook exports them. With them set, git takes the current directory as the repository root. So a command run from a hook reads the same repository as one run by hand.

Paths are handed to git in chunks that stay inside the command length limit.

### Tests

The tests sit in `cli/tests/`, one file per group of commands and one for the shared code. Each test runs against a git repository of its own, built in a temporary folder by one shared helper module.
