# A session

## What & why

The page Plan folders shows that an agent finds its plan, works and leaves the plans true. A reader does not yet see what an agent does at the start and the end of one session, and in what order. This plan holds the page at `/how-rusu-works/plan-folders/session`, from `content/80-how-rusu-works/01-plan-folders/02-session.md`. The manuals it explains are `engine/docs/plans/INSTRUCTIONS.md` under Starting a session and Ending a session, `INTAKE.md`, `drift/CODE.md` and `CLOSE_OUT.md`. The tree itself is held by [recursive-planning.md](recursive-planning.md), and the rules of git by [git.md](git.md). The page of Inside Rusu held by [session.md](../../inside/pages/session.md) is an example to draw from.

## Approach

The page follows one agent through one session on the example, such as a request to add refunds to payments. Its figure covers these, as the manuals state them.

- Drift is reconciled before the request.
- The plans of the request are found before the work starts. A request no plan holds is placed in the tree first.
- The agent works on the code and its plan together.
- Before it stops, the agent leaves the tree true. It sets the markers and the cursor, commits, and stamps coverage last.

How the figure tells this is the builder's call, within what the [README](../README.md) of the section holds of every page.

## Steps

- [x] Write the skeleton page.
- [ ] Build the figure of the page.

## Open threads

No open threads yet.
