# Intent

## What & why

Agents come and go. Each one arrives cold, and several share one working tree at the same moment. An agent that starts on top of a plan that no longer matches its code builds on something false. An agent that leaves without updating the plans hands the next agent a false tree. An agent that restores the working tree destroys work it cannot see.

Instructions that say how to do the work fail too. A fixed path ends at the first case its writer did not foresee.

## Approach

The session states the system an agent works in, and leaves the work to the agent. It fixes only how a session starts and how it ends.

**Entering.** `AGENTS.md` at the root sends every session to the project manual and to the agent manual. A session that finds a drift report reconciles all of it before anything else, whoever caused it. Then the agent finds the plans of the request, by coverage and by prose. A request that no plan holds is placed in the tree and framed as a new plan. A plan is read together with its folder.

**Leaving.** The tree is true at the moment the agent stops. The plan folders are updated, and the checks of the project pass. The code and the prose are committed by named path. Coverage is stamped as the final commit, and the agent confirms that no drift remains.

**Git.** Recursive planning needs a few rules from git, and the session holds them. A stamp comes after the commit it records. A branch is merged with a merge commit, because a replaced commit invalidates its stamps. A commit names its paths, because the index is shared. The working tree is never restored. A conflict in a plan file is resolved by rewriting the plan. Everything else is the project's choice, and its project manual states it: the base branch, the protected branches, task branches, who merges, and when work is pushed.

**Hooks.** A session-start hook copies `AGENTS.md` and the skills to where each agent tool reads them. A prompt hook points the agent at the conventions before it writes code.

# Plans

- [x] [entry-files.md](entry-files.md) -> the entry file and the hooks that put an agent into the system
- [x] [entering-and-leaving.md](entering-and-leaving.md) -> the manuals for placing a request and for closing out
- [x] [git.md](git.md) -> what recursive planning needs from git, what a project chooses, and the merge manuals
- [x] [git-hooks.md](git-hooks.md) -> the hook installer, the staged-file rules and the index guard of the pre-commit hook

# Cursor

No cursor yet.

# Open threads

- A project adds its own lines to the entry file and its own settings to the hook files. How an install keeps them is open.

# Supporting docs

- To see a session from entering to leaving, open [session.html](_docs/session.html) in a browser.
- To see what recursive planning needs from git and what a project chooses, open [git.html](_docs/git.html) in a browser.
