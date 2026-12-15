# Intent

## What & why

Several agents share one working tree and one history. A stamp points at a commit, so history that is rewritten turns every stamp on it into drift. A plain commit carries what another agent staged, and a restore reverts uncommitted edits, whoever made them.

## Approach

Recursive planning needs a few rules from git, and the agent manual states them. Every other choice about git is the project's, and its project manual states it.

The engine brings one git hook, the post-commit hook. It refreshes the drift report, which belongs to [drift.md](../drift.md), and names a hook of the clone that is stale. The pre-commit hook belongs to the project.

# Plans

- [x] [rules.md](rules.md) -> what recursive planning needs from git, what a project chooses, and the merge manuals
- [x] [hooks.md](hooks.md) -> the hook installer and the stale-hook check

# Cursor

No cursor yet.

# Open threads

No open threads yet.
