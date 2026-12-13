# A session

## What & why

The page Plan folders shows that an agent finds its plan, works and leaves the plans true. A reader does not yet see what an agent does at the start and the end of one session, and in what order. This plan holds the page at `/how-rusu-works/plan-folders/session`, from `content/80-how-rusu-works/01-plan-folders/02-session.md`. The manuals it explains are `engine/docs/plans/INSTRUCTIONS.md` under Starting a session and Ending a session, `INTAKE.md`, `drift/CODE.md` and `CLOSE_OUT.md`. The tree itself is held by [recursive-planning.md](recursive-planning.md), and the rules of git by [git.md](git.md). The page of Inside Rusu held by [session.md](../../inside/pages/session.md) is an example to draw from.

## Approach

The page follows one agent through one session on the example, a request to add refunds to payments. Its prose opens on the problem in one sentence: an agent arrives with one request and knows nothing yet. Its one figure stands under the heading One session, and covers these, as the manuals state them.

- Drift is reconciled before the request.
- The plans of the request are found before the work starts. A request no plan holds is placed in the tree first.
- The agent works on the code and its plan together.
- Before it stops, the agent leaves the tree true. It sets the markers and the cursor, commits, and stamps coverage last.

The figure sets the project and the plan folders side by side as the page Plan folders does, the project on the left, with a third outline under both labelled "history". The phone composition stacks the three. The example starts one step earlier than on the page Plan folders: payments has no refunds yet, in the project or in the tree. The plans show their markers from the start. The README, the website and account are in progress, sign-in and payments are done, and the cursor rings account. The history holds a few earlier commits. The story runs in this order.

- **The project and its plans.** The project, the plan folders and the history appear, with no refunds anywhere.
- **Drift is flagged.** The code of sign-in flashes, its plan is ringed in dashed coral with a stale mark, and `DRIFT.md` pops into the plan folders with a coral spine.
- **Drift first.** An agent reads `DRIFT.md`, reads the code of sign-in and brings its plan back to true with a check. `DRIFT.md` is struck, and is gone from the next step on.
- **Finding the plans.** Asked to add refunds, the agent reads down the tree, the README and then payments.
- **Placing the request.** No plan holds refunds, so a plan for refunds pops under payments, open, with the cursor on it. Payments turns to in progress.
- **The work.** The agent adds refunds to payments in the project, then comes back to the plan of refunds, which turns to in progress.
- **The markers.** Refunds and payments turn to done, and the cursor moves back to account. The README stays in progress.
- **Commit, then stamp.** The agent adds a commit to the history, and then a stamp with its mint ring, labelled "commit" and "stamp".

At rest the next agent walks the same way again and again: down the tree to payments, to the code of refunds, to its plan, which a check pops on, and out through the commit and the stamp. Drift is not repeated at rest. The figure hides its narrated line. It names nothing the page Git explains, such as the staged-path trap or a hook.

## Steps

- [x] Write the skeleton page.
- [x] Build the figure of the page.

## Open threads

No open threads yet.
