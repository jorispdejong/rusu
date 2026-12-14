# Sharing the project

## What & why

The pages before this one show one agent at work at a time. In a real project several agents work at once, in one working tree and one history, and one agent can lose the work of another or break the stamps the plans rely on. This plan holds the page at `/how-rusu-works/maintaining-it/sharing-the-project`, from `content/80-how-rusu-works/03-maintaining-it/04-sharing-the-project.md`. The manuals it explains are `engine/docs/plans/INSTRUCTIONS.md` under Working with git, with `git/WORKFLOW.md` and `git/MERGE.md`. The stamp is held by [when-the-code-changes.md](keeping-the-plans-true/when-the-code-changes.md), and a single session by [a-session.md](../a-session.md). The page of Inside Rusu held by [git.md](../../inside/pages/git.md) is an example to draw from.

## Approach

The page shows several agents working on the example at once. Its reader knows the terms of the pages before it: a plan, the tree, a plan folder, a plan file, the root `README.md`, the code that follows the split, the sections of a README, the markers, the cursor, the timeless present, a memory entry, a question, the history and a commit, coverage, the stamp, drift, `DRIFT.md` and reconciling. The rules on stamps are drawn as following from the stamp, which the reader met on the page When the code changes.

The page has four figures, each under a heading of its own, each one step deeper. Every figure sets the project and the plan folders side by side, the project on the left, with the history across the full width below them as a rail labelled `main`. The phone composition stacks the three.

### Each agent commits only what it names

`a7f2` works on account and `3c9e` on refunds, at once, in the same project. A coral dot marks what each one is changing. `a7f2` commits by naming its paths, so account and the plan of account travel into a commit on `main`, and the dots of `3c9e` stay. A plain commit would carry whatever else is staged, the work of `3c9e` too. The prose says so, and the figure draws only the commit by named paths.

**New:** several agents in one project, a commit by named paths.

### Never restore

A restore, such as `git restore`, reverts every edit not yet committed under its path, whoever made it. `main` already holds the commit of account. `3c9e` works on refunds, and `a7f2` comes to account. The command appears faded and struck through, while the dots of `3c9e` stay on refunds. `a7f2` then reads the committed version instead: the plan of account rises from its commit on `main`, a read sweeps it, and it fades without landing in the project. The command is gone from the next figure on.

**New:** restore as the command that destroys unseen work.

### Merge commits only

`3c9e` works on refunds on a branch that leaves `main`. Refunds and its plan travel into a commit on the branch, and the stamp follows last, with a mint line from the stamp to the commit it records. A rebase or a squash would replace those commits with new ones. The commits of the branch turn faded, dashed and struck through, and travel into one new commit on `main`, labelled squash. The stamp would then point at a commit that no longer exists: a dotted coral line runs to the struck commit, and the plan of refunds takes the mark of what is out of date, so the whole change reads as drift. These two steps are an alternative, and are gone from the merge on. The branch joins `main` in a merge commit instead, the stamp keeps a mint ring because it still holds, and a check pops on the plan of refunds.

**New:** a branch, a merge commit, a stamp that points at nothing.

### A conflict in a plan

Two branches both change refunds, one adding a retry and one a limit. `3c9e` commits the retry and its stamp on one branch, and `a7f2` the limit and its stamp on another. `3c9e` joins its branch to `main` first. When `a7f2` joins its branch, the code merges cleanly and a check pops on refunds in the project. Both branches rewrote the Approach of `refunds.md`, so it conflicts, and takes a dashed coral ring. The two versions slide together into one plan that states what is true with both in place, and a check pops on it. The merge commit lands on `main`, and the plan is stamped again after it, because the rewrite is newer than both stamps.

**New:** a conflict in a plan, resolved by rewriting it.

At rest the agents keep doing the same work, under new names lap after lap. Each commit carries its paths into the history again, each read lifts the committed plan again, and each merge brings the two versions of the plan together again. An agent that only works, such as `3c9e` in the first two figures, stays and circles its part. The figures hide their narrated line.

The four figures share one scene, the project, the plan folders and `main`, drawn by one module of the page with the same places in each figure.

## Steps

- [x] Build the page and its figures.

## Open threads

No open threads yet.
