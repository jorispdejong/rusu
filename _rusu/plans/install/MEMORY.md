# Memory

## The source never enters a project's repository

A project reaches the source by listing its tags or by cloning it into a folder of its own, beside the project. The source is never a remote, a submodule or a subtree of a project, and none of its commits is fetched into a project's repository. **Why:** this repository uses SHA-256, while a project may use SHA-1 or SHA-256. Git refuses a fetch between two repositories of different hash formats with `mismatched algorithms`. A tag listing and a separate clone work in every mix. **Mistake it prevents:** fetching a version of the source into the project to diff against it, or installing Rusu as a submodule, because it looks simpler than a separate clone.

## Two files that differ only in line endings are the same file

An upgrade drops the carriage return before each line feed when it compares the project's copy with the old version. Its diffs ignore that character too. **Why:** git on Windows often checks a project out with CRLF while the source holds LF, so a byte comparison finds an edit in every file of a project nobody edited. **Mistake it prevents:** comparing bytes or hashes because it is simpler, which sends every such project to an agent for a merge with nothing in it.

## The swap removes files of the copy and never an engine folder

An upgrade lists the project's copy through git and leaves out what tools write there. The swap deletes only listed files that the incoming engine lacks. **Why:** `_rusu/_scripts/` also holds a virtual environment and caches that git ignores, and on Windows a file in use cannot be deleted. **Mistake it prevents:** removing an engine folder whole before writing the new one, which deletes the virtual environment and fails halfway on a locked file.

## The install changes no file outside `_rusu/` that the project holds

`rusu init` writes a file outside `_rusu/` only where the project holds none. It keeps the install open for every other one until it is settled. **Why:** the user decided that the agent that installs settles each of these files together with the user. Neither the agent nor the command settles one alone. **Mistake it prevents:** making the command merge such a file itself because the merge looks mechanical, such as putting the line `@AGENTS.md` at the top of a project's own `CLAUDE.md`.

## `_rusu/.init/` is committed

Git tracks `_rusu/.init/`, while the workspace of an upgrade ignores itself. **Why:** once the folder is committed, every clone and worktree sees where the install and the setup of the project stand. The user asked for the folder to stay tracked. **Mistake it prevents:** adding `_rusu/.init/` to an ignore file because it looks like a temporary workspace such as `_rusu/.upgrade/`.

## The install follows the user's design of a new project

[first-install.md](first-install.md) follows the design of a new project that the user shapes in [new-project.md](../docs/for-humans/add-to-project/new-project.md). **Why:** the user designs on that page how a new project receives Rusu. The install carries that design out. **Mistake it prevents:** changing what an install does in the plan or the code while the design on that page says otherwise.

## The upgrade is left immature on purpose

The upgrade keeps its gaps until someone other than the user runs Rusu, or the GitHub repository receives issues about it. An upgrade of an untouched copy prints only the two versions. It says nothing of what a new version asks of the project's own files. This repository is the one real project that upgrades, as [this-repository.md](this-repository.md) holds, and its copy is untouched. **Why:** the user does not want to spend on the edge cases an upgrade lives on while nobody else uses Rusu. **Mistake it prevents:** hardening the upgrade, adding release notes to it or trying it on another real project, because its gaps look like unfinished work.
