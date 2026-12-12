# Intent

## What & why

Several agents share one working tree and one history. A stamp points at a commit, so history that is rewritten turns every stamp on it into drift. A plain commit carries what another agent staged, and a restore reverts uncommitted edits, whoever made them.

## Approach

Recursive planning needs a few rules from git, and the agent manual states them. Every other choice about git is the project's, and its project manual states it.

Hooks enforce what a hook can. The pre-commit hook aborts a commit while a hook of the clone is stale, and it guards the index against another process. It also runs the staged-file rules of the project, which belong to [staged-file-rules.md](../../project-instructions/staged-file-rules.md). The post-commit hook refreshes the drift report and belongs to [drift.md](../drift.md).

# Plans

- [x] [rules.md](rules.md) -> what recursive planning needs from git, what a project chooses, and the merge manuals
- [x] [hooks.md](hooks.md) -> the hook installer, the stale-hook check and the index guard of the pre-commit hook

# Cursor

No cursor yet.

# Open threads

- Whether the hook scripts run on Windows, where the tests that run a hook script are not built.
- The pre-commit hook takes every staged file whose content on disk differs from its index entry as rewritten by a rule, and stages it again. So a commit that names no paths carries the unstaged edits of a file that is only partly staged. [hooks.md](hooks.md) states that only a file a rule rewrote is staged again.

# Supporting docs

- To see what recursive planning needs from git and what a project chooses, open [git.html](_docs/git.html) in a browser.
