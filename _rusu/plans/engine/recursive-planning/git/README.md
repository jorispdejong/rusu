# Intent

## What & why

Several agents share one working tree and one history. A stamp points at a commit, so history that is rewritten turns every stamp on it into drift. A plain commit carries what another agent staged, and a restore reverts uncommitted edits, whoever made them.

## Approach

Recursive planning needs a few rules from git, and the agent manual states them. Every other choice about git is the project's, and its project manual states it.

Hooks enforce what a hook can. The pre-commit hook runs the staged-file rules of the project and guards the index against another process. The post-commit hook refreshes the drift report and belongs to [drift.md](../drift.md).

# Plans

- [x] [rules.md](rules.md) -> what recursive planning needs from git, what a project chooses, and the merge manuals
- [x] [hooks.md](hooks.md) -> the hook installer, the staged-file rules and the index guard of the pre-commit hook

# Cursor

No cursor yet.

# Open threads

- The staged-file rules are the formatters and checks of one project. They sit in [hooks.md](hooks.md) because one hook carries them and the index guard. Whether they belong with [the project instructions](../../project-instructions/README.md) is open.

# Supporting docs

- To see what recursive planning needs from git and what a project chooses, open [git.html](_docs/git.html) in a browser.
