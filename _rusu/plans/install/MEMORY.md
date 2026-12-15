# Memory

## The source never enters a project's repository

A project reaches the source by listing its tags or by cloning it into a folder of its own, beside the project. The source is never a remote, a submodule or a subtree of a project, and none of its commits is fetched into a project's repository. **Why:** this repository uses SHA-256, and a project may use SHA-1 or SHA-256. Git refuses a fetch between two repositories of different hash formats with `mismatched algorithms`, while a tag listing and a separate clone work in every mix. **Mistake it prevents:** fetching a version of the source into the project to diff against it, or installing Rusu as a submodule, because it looks simpler than a separate clone.

## Two files that differ only in line endings are the same file

An upgrade compares the project's copy with the old version after it drops the carriage return before each line feed, and its diffs ignore that character too. **Why:** git on Windows often checks a project out with CRLF while the source holds LF, so a byte comparison finds an edit in every file of a project nobody edited. **Mistake it prevents:** comparing bytes or hashes because it is simpler, which sends every such project to an agent for a merge with nothing in it.

## The swap removes files of the copy and never an engine folder

An upgrade lists the project's copy through git, leaves out what tools write there, and the swap deletes only listed files that the incoming engine lacks. **Why:** `_rusu/_scripts/` also holds a virtual environment and caches that git ignores, and on Windows a file in use cannot be deleted. **Mistake it prevents:** removing an engine folder whole before writing the new one, which deletes the virtual environment and fails halfway on a locked file.

## The install changes no file outside `_rusu/` that the project holds

`rusu init` writes a file outside `_rusu/` only where the project holds none, and keeps the install open for every other one until it is settled. **Why:** the user decided that each of these files is settled with the user by the agent that installs, never by the agent or the command alone. **Mistake it prevents:** making the command merge such a file itself because the merge looks mechanical, such as putting the line `@AGENTS.md` at the top of a project's own `CLAUDE.md`.
