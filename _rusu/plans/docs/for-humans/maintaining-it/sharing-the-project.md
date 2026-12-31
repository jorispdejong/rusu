# Sharing the project

## What & why

The pages before this one show one agent at work at a time. In a real project several agents work at once, in one working tree and one history. One agent can lose the work of another, or break the stamps the plans rely on.

This plan holds the page at `/for-humans/maintaining-it/sharing-the-project`, from `content/80-for-humans/03-maintaining-it/04-sharing-the-project.md`. The page explains the section Working with git of `engine/docs/recursive-planning/INSTRUCTIONS.md`, and the manuals `git/WORKFLOW.md` and `git/MERGE.md` beside it. [drift.md](keeping-the-plans-true/drift.md) holds the stamp, and [a-session.md](../a-session.md) holds a single session.

## Approach

The page shows several agents working on the example at once. Its reader knows these terms from the pages before it.

- **The plans:** a plan, the tree, a plan folder, a plan file, the root `README.md` and the code that follows the split.
- **What a plan holds:** the sections of a README, the markers, the cursor, the timeless present, a memory entry and a question.
- **The history:** the history and a commit, coverage, the stamp, drift, `DRIFT.md` and reconciling.

The reader met the stamp on the page Drift, so the figures draw each rule on stamps as something that follows from it.

Each figure of the page stands under a heading of its own. The figures share one scene, so the code, the plan folders and the history keep their places from figure to figure. One project holds the code on the left and the plan folders beside it. A command stands at the top of the project, beside its name, because it acts on the code and the plans alike. The history runs across the full width below the project, as a rail labelled `main`. The phone composition stacks the three.

At rest the agents keep doing the same work, under new names lap after lap.

- Each commit carries its paths into the history again.
- Each read lifts the committed plan again and strikes its way back again.
- Each merge brings the two versions of the plan together again.
- An agent that only works, such as `3c9e` in the first two figures, stays and circles its part.

### Each agent commits only what it names

`a7f2` works on account and `3c9e` on refunds, at once, in the same project. A coral dot marks what each one is changing.

A plain commit would carry whatever else is staged. The command `git commit` appears faded and struck through. Account and refunds travel with their plans into one struck commit on `main`. Its label names both and is struck through too. This step is an alternative, and is gone from the next step on.

`a7f2` then runs `git commit -- account`, shown as a command. Account and its plan travel into a commit on `main`, and the dots of `3c9e` stay.

**New:** several agents in one project, a plain commit that carries the work of another agent, a commit by named paths.

### Never restore

A restore, such as `git restore`, reverts every edit not yet committed under its path, whoever made it. `main` already holds the commit of account. `3c9e` works on refunds, and `a7f2` comes to account. The command appears faded and struck through, while the dots of `3c9e` stay on refunds. The struck command stands to the end of the figure.

`a7f2` reads the committed version instead. A copy of the plan of account rises from its commit on `main`, and a read sweeps it. A dashed way then runs from the copy back to the plan of account in the plan folders. A cross strikes the way through, because the copy is never written back. The copy and the struck way stand.

**New:** restore as the command that destroys unseen work, a committed version that is read and never written back.

### Merge commits only

`3c9e` works on refunds on a branch that leaves `main`. Refunds and its plan travel into a commit on the branch. The stamp comes last, with a mint line to the commit it records.

A rebase or a squash would replace those commits with new ones. The commits of the branch turn faded, dashed and struck through, and travel into one new commit on `main`, labelled squash. The stamp would then point at a commit that no longer exists, so the whole change would read as drift. A dotted coral line shows this, running from the squash commit back to the struck commit of refunds, and the plan of refunds takes the mark of what is out of date. These two steps are an alternative, and are gone from the merge on.

The branch joins `main` in a merge commit instead. The stamp keeps a mint ring because it still holds, and a check pops on the plan of refunds.

**New:** a branch, a merge commit, a stamp that points at nothing.

### A conflict in a plan

Two branches both change refunds, one adding a retry and one a limit. `3c9e` commits the retry and its stamp on one branch, and `a7f2` the limit and its stamp on another. `3c9e` joins its branch to `main` first.

When `a7f2` joins its branch, the code merges cleanly and a check pops on refunds in the code. Both branches rewrote the Approach of `refunds.md`, so the plan conflicts. It takes a dashed coral ring with the mark of what is out of date. The two versions slide together into one plan that states what is true with both in place, and a check pops on it. The merge commit lands on `main`. After that commit the plan is stamped again, because the rewrite is newer than both stamps.

**New:** a conflict in a plan, resolved by rewriting it.

## Steps

- [x] Build the page and its figures.

## Open threads

No open threads yet.
