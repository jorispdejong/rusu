# Git

Several agents work in one project at once. They share one working tree and one history, and none of them loses the work of another.

## One project, many agents

An agent commits only the paths it names, so it never carries the work of another agent. No agent restores the working tree, because that undoes work it cannot see. History is never rewritten, and a branch is merged with a merge commit, so every stamp keeps pointing at a commit that exists. A conflict in a plan is resolved by rewriting the plan, so it states what is true with both changes in place.
