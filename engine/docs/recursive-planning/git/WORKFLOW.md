# Git

[INSTRUCTIONS.md](../INSTRUCTIONS.md) states the git rules. This manual holds the reasoning behind them, the staged-path trap, the flows a project can choose and the setup of a clone.

## Stamp last

A stamp records the commit at which a plan and a file agreed. A file edited after its stamp reads as changed, and that is correct, because the plan was checked against an older version of the file. Stamping as the final commit makes the stamp the newest commit that touches each covered file.

## Merge commits only

A stamp is a commit. It stays valid only while that commit exists in the history of the branch it lands on.

A merge commit keeps every commit of the branch. Squash and rebase replace them with new commits, so every stamp on the branch points at a commit that is gone, and the whole change reads as drift. So a branch is merged with a merge commit, and nothing is squashed, rebased or force-pushed.

A merge commit adds no drift of its own, because the detector attributes no files to a merge.

## One working tree, several agents

An agent changes the tree through git only by committing, and a commit names its paths. An uncommitted edit is known only to the agent that made it. A restore of the working tree reverts every uncommitted edit under its path, whoever made it.

These are all restores: `git checkout -- <path>`, `git checkout .`, `git restore`, `git reset --hard`, `git clean` and `git stash`. So is any tool that rewrites the tree the same way, such as `git archive` extracted into the working tree.

Read a committed version with `git show HEAD:<path>`. Then apply your own change onto the live file.

## A staged path outlives the commit

`git commit -- <path...>` commits the named paths and leaves the index untouched for every other path. A path staged once and never named again stays staged, holding the content it had when it was added.

It shows as a file that is always staged and different, while the working tree matches `HEAD`. It looks like two formatters disagreeing, and it is not that. Running the formatters again explains nothing.

It is harmless while every commit names its paths. A plain `git commit` would commit it.

Clear it with `git add <path>` once the working tree holds what should be staged.

## Two changes to one concern conflict in its plan

One agent adds a retry to the file upload. Another adds a size limit to it. They edit different functions of the same code file, so git merges the code without a conflict. Both also rewrote the Approach of `upload.md`, so git reports a conflict there.

Without the plan, nobody would have checked whether the retry and the size limit work together. The conflict in the plan makes someone check. So a conflict in a plan file is normal, and it is never avoided by keeping agents out of each other's plan folders. Whoever merges resolves it, following [MERGE.md](MERGE.md).

Two agents that stamp plans in one folder both write its `coverage.json`, and git reports a conflict on that file too. The file is generated. The commands write it again after the merge, and nobody edits it by hand.

## The project's own flow

Which branch the work happens on, who merges it and when it is pushed are the project's own. Every flow works with recursive planning, as long as the stamp is last and merges are merge commits. These are examples.

- An agent commits its work and its stamp on the base branch. Nothing is merged.
- An agent works on a task branch off the base branch and pushes every commit. The user reviews the branch and merges it.
- An agent works on a task branch and merges it into the base branch itself when the work is done.
- Several agents each work a part of one large concern on a child branch, in a clone of their own. A merge brings the parts into their parent branch, following [FAMILY.md](FAMILY.md).

## Setting up a clone

These are local to a clone and are done once in each.

- **Install the `rusu` command,** when the machine does not have it. It is one binary per machine, and [its README](https://github.com/jorispdejong/rusu#installing-the-cli) holds the command that installs it. Without it, no command these manuals name can run.
- **Set up the user.** Run `rusu init`. In a worktree it links the user instructions of the main checkout.
- **Install the hook.** Run `rusu hooks install`. Until it runs, the clone has no drift detection. `rusu init` runs it in the clone it installs Rusu in, and when it sets up a user. The binary carries the hook, so run it again after `rusu self update`. Each commit names this command while the hook of the clone differs from the one the binary carries. Nothing else updates an installed hook.
- **Install the hooks of the project,** when the project has any of its own.
- **Give the clone push access** to the remote, when the project has one.
