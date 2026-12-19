# Sharing the project

Several agents work in one project at once. They share one working tree and one history, so one agent can lose the work of another or break the stamps the plans rely on. A few rules keep that from happening.

## Each agent commits only what it names

Agent `a7f2` works on account while agent `3c9e` works on refunds, in the same project. `a7f2` commits by naming its paths, so only account and the plan of account go into its commit on `main`. The work of `3c9e` stays where it is. A plain commit would carry whatever else is staged, the work of `3c9e` too.

## Never restore

A restore, such as `git restore`, reverts every edit not yet committed under its path, whoever made it. So no agent runs one, because it would undo work the agent cannot see. An agent that needs an earlier version reads the committed version from the history, and never writes it back.

## Merge commits only

A branch holds a commit of refunds and, last, its stamp. A rebase or a squash would replace those commits with new ones. The stamp would then point at a commit that no longer exists, and the whole change would read as drift. So a branch joins `main` in a merge commit, which keeps every commit of the branch, and the stamp still holds.

## A conflict in a plan

Two branches both change refunds, one adding a retry and one a limit. The code merges cleanly, but both rewrote the plan of refunds, so the plan conflicts. The agent that merges rewrites the plan so it states what is true with both changes in place. The plan is stamped again, because the rewrite is newer than both stamps.
