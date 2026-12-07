# Git workflow

[INSTRUCTIONS.md](../INSTRUCTIONS.md) states the git rules. This manual holds the reasoning behind them, the staged-path trap and the setup of a clone. The branch names and the remote of the project are in [PROJECT.md](../../PROJECT.md).

## The shape

An agent works a plan on a task branch off the base branch. It commits its work and pushes every commit. When the branch is ready, the user opens the pull request, reviews it and merges it.

- **The agent** writes the code, updates the plan to match, and stamps its own coverage. It has just done the work, so it knows whether the plan describes the code. It pushes each commit and stops there.
- **The user** owns the pull request. They merge it, or they request changes and the agent keeps working the branch. Coverage and drift are never the user's job.

So a branch holds a change that is already complete: code, plan and coverage reconciled in pushed commits.

An agent continues on the branch it stands on. `git branch --show-current` names it. [PROJECT.md](../../PROJECT.md) says who opens a new branch.

A project with no remote skips the push. Everything else holds.

## A family of branches

A large concern can be split over several agents. Each works a part on a child branch cut from one parent branch, in a clone of its own. The parts cover separate plan subtrees and separate code.

When the parts are finished, the user asks a merge agent to bring them together. It merges each child into the parent and the parent back into each child, following [MERGE.md](MERGE.md). This is the one place where an agent merges.

## Merge commits only

A stamp is a commit. It stays valid after a merge only when that commit still exists on the base branch.

A merge commit keeps every commit of the branch. Squash and rebase replace them with new commits, so every stamp on the branch points at a commit that is gone, and the whole change reads as drift. So a branch is merged with a merge commit, and an agent never squashes, rebases or force-pushes.

A merge commit adds no drift of its own, because the detector attributes no files to a merge.

## Stamp last

A file edited after its stamp reads as changed once merged. That is correct, because the plan was reconciled against an older version of the file. Stamping as the final commit makes the stamp the newest commit that touches each covered file. The branch then lands in sync.

## One task per plan subtree

Two branches that stamp plans in the same folder both edit one `coverage.json`, and the second one conflicts. So each task running at the same time owns a plan subtree no other task touches.

A conflict on a `coverage.json` means two tasks were given overlapping territory. The file is generated, so it is never edited by hand to resolve the conflict. Report the overlap so the tasks are divided again. Inside a merge pass, [MERGE.md](MERGE.md) says how the scripts rewrite it.

## One working tree, several agents

An agent changes the tree through git only by committing. An uncommitted edit is known only to the agent that made it. A restore of the working tree reverts every uncommitted edit under its path, whoever made it.

These are all restores: `git checkout -- <path>`, `git checkout .`, `git restore`, `git reset --hard`, `git clean` and `git stash`. So is any tool that rewrites the tree the same way, such as `git archive` extracted into the working tree.

Read a committed version with `git show HEAD:<path>`. Then apply your own change onto the live file.

## A staged path outlives the commit

`git commit -- <path...>` commits the named paths and leaves the index untouched for every other path. A path staged once and never named again stays staged, holding the content it had when it was added.

It shows as a file that is always staged and different, while the working tree matches `HEAD`. It looks like two formatters disagreeing, and it is not that. Running the formatters again explains nothing.

It is harmless while every commit names its paths. A plain `git commit` would commit it.

Clear it with `git add <path>` once the working tree holds what should be staged.

## Setting up a clone

These are local to a clone and are done once in each.

- **Install the hooks.** Run `uv run install_hook` from `rusu/scripts/`. Until it runs, the clone has no staged-file rules and no drift detection. Run it again whenever the hook sources change, because nothing else updates an installed hook.
- **Create the Python environments in this clone.** A `.venv` records the folder it was created in. One that arrived by copying a clone runs the source clone's interpreter. Delete every copied `.venv`, and `uv run` creates a fresh one on first use.
- **Give the clone push access** to the remote, when the project has one.
