# Questions

## What & why

Some decisions are the user's, and the user is not always in the chat. An agent that waits for an answer stops its work, and an agent that decides alone takes a decision that was not its own. This plan holds the page at `/for-humans/maintaining-it/questions`, from `content/80-for-humans/03-maintaining-it/03-questions.md`. The manuals it explains are `engine/docs/recursive-planning/INSTRUCTIONS.md`, under The `QUESTIONS.md`, with `files/QUESTIONS.md`.

## Approach

The user said questions are "the boundary between the agent and the user outside the chat", "a way for the agents to continue their work without being blocked by anything", "an asynchronous channel". So the page shows a question as the channel to the user outside the chat, while the agent goes on with the work the question does not block.

Its reader knows the terms of the pages before it, among them the sections of a README, the markers, a status that travels up, and `QUESTIONS.md` as the note that waits for the user.

The page has one figure, under the heading Questions. It lives in `src/visual/pages/how-rusu-works/maintaining-it/questions/`. It draws the tree of plans and the lines of a note from the figure of the page Memory, as [the-memory.md](keeping-the-plans-true/the-memory.md) holds. The wide composition sets the tree on the left and the folder `payments/` on the right. The phone composition stacks the tree above the folder.

### Questions

The tree starts with sign-in done and the rest in progress. The README of payments shows its Approach and its Plans, with `[~] refunds.md`. The agent `a7f2` meets a crossroad at refunds that is not its own, a dashed coral "a refund limit?". It writes the question into `QUESTIONS.md`, which pops into the folder with two directions, "no limit" and "a limit per refund", each behind an empty ring. Under them stands a dashed field that reads "answer", left empty, so the question recommends neither. The README marks `[!] refunds.md`, and refunds and payments turn blocked in the tree. The root stays in progress, because account is still open, and the agent goes on with account. The user appears beside the folder and answers: "a limit per refund" travels from the user into the empty field, the chosen direction gets a check, and the other is struck. A later agent, `e41b`, carries the answer from the field into the Approach. `QUESTIONS.md` is struck and fades, the user leaves, and refunds and payments are in progress again. At rest agent after agent reads the README and goes to refunds.

**New:** a question that blocks a step, the user as the one who settles a crossroad.

The figure hides its narrated line.

## Steps

- [x] Build the page and its figure.

## Open threads

No open threads yet.
