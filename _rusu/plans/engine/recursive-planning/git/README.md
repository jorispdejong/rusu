# Intent

## What & why

Recursive planning keeps its plans and its stamps in git. Several agents share one working tree and one history. So one agent's git command can break another agent's work or turn stamps into drift. A step after a commit that only prose asks for is skipped by whoever forgets it. A person who commits reads no manual at all.

## Approach

Recursive planning needs a few rules from git. The agent manual states them. Every other choice about git is the project's, and its project manual states it.

The engine brings one git hook, the post-commit hook. It refreshes the drift report and names any stale hook of the clone. The drift report belongs to [drift.md](../drift.md). The pre-commit hook belongs to the project.

# Plans

- [x] [rules.md](rules.md) -> what recursive planning needs from git, what a project chooses, and the merge manuals
- [x] [hooks.md](hooks.md) -> the post-commit hook, its installer and the stale-hook check

# Cursor

No cursor yet.

# Open threads

No open threads yet.
