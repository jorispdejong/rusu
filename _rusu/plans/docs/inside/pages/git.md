# Git

## What & why

Several agents share one working tree and one history, and recursive planning needs a few rules from git to stay sound. This plan holds the page at `/inside/recursive-planning/git`, from `content/90-inside/01-recursive-planning/02-git.md`, with its figures in `src/visual/pages/git/`. The manuals it explains are `engine/docs/plans/git/WORKFLOW.md`, `MERGE.md` and `FAMILY.md`, with the hooks of `SYNC.md`, and the plans of [git](../../../engine/recursive-planning/git/README.md). The stamp is held by [session.md](session.md), and the page links there for it.

## Approach

The working agent is `a7f2`, and the second agent that shares its tree or its history is `3c9e`.

- **History is kept** shows why history is never rewritten: a squash or a rebase replaces the commits a stamp points at, and the stamp turns into drift. The manual argues from what goes wrong, so the figure draws that case, then the merge commit that keeps every commit.
- **A commit names its paths** shows the index both agents share. A plain `git commit` sweeps up the staged file of another agent, and a commit by named path leaves it out.
- **A conflict in a plan is a signal** shows two branches that touched one concern meeting in a plan file. The code merges cleanly, and the plan holds the conflict, as `WORKFLOW.md` holds.
- **Merging is reconciling** shows the two versions of a plan becoming one text that is true with both changes in place. Success and an aborted merge that leaves a question in `QUESTIONS.md` are alternatives.
- **The hooks** shows what each hook enforces, from the commit aborted on stale hooks to the drift check that runs after a commit.
- **Flows that fit** is a map of the branch flows of `FAMILY.md`, with its own tall composition.
- **What the project decides** shows the choices about git that a project states in its `PROJECT.md`, each with a value, and the manuals that name none of them.

## Steps

- [x] Build the page and its figures.

## Open threads

No open threads yet.
