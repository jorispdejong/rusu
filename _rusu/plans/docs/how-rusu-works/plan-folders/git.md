# Git

## What & why

The page A session follows one agent. In a real project several agents work at once, in one working tree and one history, and one agent can lose the work of another or break the stamps the plans rely on. This plan holds the page at `/how-rusu-works/plan-folders/git`, from `content/80-how-rusu-works/01-plan-folders/03-git.md`. The manuals it explains are `engine/docs/plans/INSTRUCTIONS.md` under Working with git, and `git/WORKFLOW.md`, `git/MERGE.md` and `git/FAMILY.md`. A single session is held by [session.md](session.md). The page of Inside Rusu held by [git.md](../../inside/pages/git.md) is an example to draw from.

## Approach

The page shows several agents working on the example at once, such as one on the website and one on payments. Its figure covers these, as the manuals state them.

- An agent commits only the paths it names, so it never carries another agent's work.
- No agent restores the working tree, because that undoes work it cannot see.
- History is never rewritten, and a branch is merged with a merge commit, so every stamp keeps pointing at a commit that exists.
- A merge conflict in a plan is resolved by rewriting the plan, so it states what is true with both changes in place.

How the figure tells this is the builder's call, within what the [README](../README.md) of the section holds of every page.

## Steps

- [x] Write the skeleton page.
- [ ] Build the figure of the page.

## Open threads

No open threads yet.
