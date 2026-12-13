# Git

Several agents share one working tree and one history. Recursive planning needs a few rules from git, and they hold in every project. Hooks enforce what a hook can. Every other choice about git is the project's own, and its `PROJECT.md` states it. The stamp is the last commit of a piece of work, as [The stamp comes last](/inside/recursive-planning/session#the-stamp-comes-last) shows.

## History is kept

A stamp names a commit, so it stays valid only while that commit is in the history. A squash or a rebase replaces the commits of a branch with new ones. The stamp then names a commit that is gone, and the whole change reads as drift.

So nothing is squashed, rebased or force-pushed. A branch is merged with a merge commit, which keeps every commit of the branch, and the stamp still names a real commit.

## A commit names its paths

Several agents edit files in one working tree, and they share one index. An edit that is not committed is known only to the agent that made it. A plain `git commit` carries every staged path, another agent's too. So an agent commits only the paths it names, with `git commit -- <path...>`.

The working tree is never restored. `git restore`, `git checkout -- <path>`, `git reset --hard`, `git clean` and `git stash` revert every edit that is not committed, whoever made it. An agent reads a committed version with `git show HEAD:<path>` instead.

## A conflict in a plan is a signal

One agent adds a retry to the upload, and another adds a size limit. They edit different functions of one code file, so git merges the code without a conflict. Both also rewrote the Approach of `upload.md`, so git reports the conflict there.

That conflict makes someone check whether the retry and the size limit work together. It is normal, and agents are never kept out of each other's plans to avoid it.

## Merging is reconciling

Where two lines of work meet, the agent that merges reconciles them, following the merge manual of the engine. A generated file, such as a `coverage.json`, is written again by its command. Plans and code are rewritten to state what is true with both changes in place, so the merged Approach describes an upload with a retry and a size limit. The merge then ends in a new stamp.

When the two intents cannot both hold, such as chunks kept on the server and an upload straight to storage, the merge is aborted with `git merge --abort`. The question goes to `QUESTIONS.md` for the user, and the plan waits on the answer.

## The hooks

`rusu hooks install` puts two hooks into a clone. The pre-commit hook aborts the commit while a hook of the clone is stale, and names `rusu hooks install` as the fix. It runs the staged-file rules of the project and stages again the files a rule rewrote. It guards the index against another process that stages or unstages a path mid-commit.

After the commit, the post-commit hook starts the drift check in the background, so the commit returns at once. The check writes `DRIFT.md` when plans and code are out of step, and deletes it when they agree. A `DRIFT.md` is expected between a code commit and the stamp that clears it.

## Flows that fit

Any flow fits when the stamp comes last and every merge is a merge commit. An agent may commit its work and its stamp straight on the base branch. It may work on a task branch that is merged when the work is done. Several agents may each work a part of one large concern on a child branch, and the children are merged into their parent, which is stamped again.

## What the project decides

The choices about git that differ per project stand in `PROJECT.md`, each with the value of that project: the base branch, the protected branches, whether work uses task branches and how they are named, who opens a branch, who merges, the remote and when work is pushed, whether work is split over a family of branches, and the staged-file rules.

The git manuals of the engine name none of these. `WORKFLOW.md` holds the reasoning behind the rules, `MERGE.md` serves any single merge, and `FAMILY.md` merges a family of branches when the user asks. An agent that merges takes the values from `PROJECT.md` and the steps from `MERGE.md`. What else a project states in its `PROJECT.md` is the next page, [Project instructions](/inside/project-instructions).
