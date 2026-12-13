# Git

## What & why

The page A session follows one agent. In a real project several agents work at once, in one working tree and one history, and one agent can lose the work of another or break the stamps the plans rely on. This plan holds the page at `/how-rusu-works/plan-folders/git`, from `content/80-how-rusu-works/01-plan-folders/03-git.md`. The manuals it explains are `engine/docs/plans/INSTRUCTIONS.md` under Working with git, and `git/WORKFLOW.md`, `git/MERGE.md` and `git/FAMILY.md`. A single session is held by [session.md](session.md). The page of Inside Rusu held by [git.md](../../inside/pages/git.md) is an example to draw from.

## Approach

The page shows several agents working on the example at once, one on the website and one on payments. Its one figure covers these, as the manuals state them.

- An agent commits only the paths it names, so it never carries another agent's work.
- No agent restores the working tree, because that undoes work it cannot see.
- History is never rewritten, and a branch is merged with a merge commit, so every stamp keeps pointing at a commit that exists.
- A merge conflict in a plan is resolved by rewriting the plan, so it states what is true with both changes in place.

The figure stands under the heading One project, many agents. It starts from the project and the plan folders as the page Plan folders leaves them, with the same tree and the same names, and adds the history they share below them. The history is a rail labelled `main`. Its story runs in this order.

- **The project, its plans and their history.** The rail `main` stands empty below the project and the plan folders.
- **Two agents work at once.** `a7f2` stands at account and `3c9e` at refunds. A coral dot marks the part of the project and the plan each one is changing.
- **`a7f2` commits only the paths it names.** Account and the plan of account travel down into a commit on `main`, labelled account. The dots of `3c9e` stay.
- **No agent restores the project.** The command `git restore` appears in the project, faded and struck through, while refunds keeps its dots. It is gone from the next step on, so it never lies under the agents that walk the project.
- **`3c9e` commits the same way.** Refunds and its plan travel into the next commit on `main`.
- **A branch.** A branch leaves `main` before both commits and carries a commit of refunds and a stamp, both made by `e41b`.
- **The plan conflicts.** `e41b` goes to the plan of refunds, which takes a dashed coral ring and the mark of what is out of date.
- **The plan is rewritten.** Two versions of the plan of refunds slide together into one, and a check pops on it.
- **The merge commit.** The branch joins `main` in a merge commit, and the stamp on the branch takes a mint ring because it still holds.

At rest the agents keep doing the same work, under new names lap after lap. Each commit carries its paths into the history again, and each merge brings the two versions of the plan together again. The figure hides its narrated line. The wide composition sets the project and the plan folders side by side, with the history across the full width below them. The phone composition stacks the project, the plan folders and the history.

## Steps

- [x] Write the skeleton page.
- [x] Build the figure of the page.

## Open threads

No open threads yet.
