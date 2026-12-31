# Communication with the user

## What & why

Some decisions are the user's, and the user is not always in the chat. An agent that waits for an answer stops its work. An agent that decides alone takes a decision that was not its own. A person who has seen an agent keep the plans true has not yet seen how it reaches the user, or what waits for the user while the agent works on.

This plan holds the page at `/for-humans/maintaining-it/communication-with-the-user`, from `content/80-for-humans/03-maintaining-it/03-communication-with-the-user.md`. These plans hold the design that the page explains.

- [questions.md](../../../engine/communication/questions.md) holds the parts of a question, the stores and the commands.
- [asking.md](../../../engine/communication/asking.md) holds the two cases of presence and the manuals.
- [manuals.md](../../../engine/recursive-planning/manuals.md) holds what a question means to a plan.

## Approach

### The prose

Each heading of the page goes a step deeper than the one before it. The page says "parked" for a question that is stored while the user is away.

- **In the chat or parked.** The page shows two ways to reach the user. Whether the user is there decides which one an agent takes. An agent cannot see whether the user is there, so the page says that it is told. The user is there unless the prompt says otherwise or another agent started this one. The page names the two manuals, one for every agent and one for asking while the user is there. It also says that a later agent arrives cold, so the plan folders and the parked questions always say where the work stands.
- **A question.** The page names every part of a question, each with one line on what it means to a person. It says that the command fills in `createdAt`, `provider` and `session` by itself. It also says that the command leaves out `provider` and `session` when the coding tool does not tell it. It then says that a question is neutral and has no status. It adds that "Other" is always open to the user and never stored.
- **What a question blocks.** The page sets a question with a path beside one without. The first blocks its plan, and the agent that raises it sets the marker. The second blocks no plan, and its example is "Should Rust get a convention?". No plan gives its reader the context, so its problem says what each answer leads to. The page also says how a session meets the answered questions without a path.
- **Where a question is kept.** The page says that an agent never opens the store, so the store can be one file for the whole project. It says that a question about one user never reaches another user.
- **The commands.** The page gives each command one line, in the order `raise`, `list`, `show`, `answer` and `resolve`. It says who runs `answer` and what `raise` refuses. It says that `list` and `show` note a path that is gone. It says that each command can print JSON, because the user builds on that.

### The figures

One figure stands under each heading of the page. Together they tell one story about one question at refunds. Where the agent meets the question, it reads "a refund limit?". Once raised, it reads "Does a refund have a limit?". The agent `a7f2` meets the question and `e41b` picks it up. The question is `q-7f3a`, with the header Refund limit and the options "no limit" and "a limit per refund". The user chooses "a limit per refund". What the user builds and the rusu program stand outside the project.

#### In the chat or parked

Two figures take turns, named The user is there and The user is away. Each is one canvas of 400 by 440 units, the same on a phone. Both share their upper half. A dashed prompt stands on the left. On the right, the outline of the manuals holds two blocks of the engine, "communication" and "the user is there". Below the prompt stands the sheet `refunds.md` with its marker `[~]` and the line "store credit".

- **The user is there.** The prompt reads only "work on refunds". `a7f2` reads it, then reads both manuals. At refunds a dashed coral "a refund limit?" appears. A dashed place named chat stands on the right, with the user under it. `a7f2` asks, and the question pops into the chat as a choice with its two options. The bubbles of the chat are held by [example.md](../example.md). The user's answer travels from the user into the chat as a dark bubble. The chosen option gets a check, and the other fades. `a7f2` carries the answer into `refunds.md` at once, and the marker stays `[~]`. At rest the user's answer travels into the chat again and again.
- **The user is away.** The prompt reads "work on refunds" and "the user is away", the second in strong type. `a7f2` reads the manual of communication, and "the user is there" dims. An empty coral outline named parked stands on the right, and `account.md` stands under `refunds.md`. The question travels into the parked outline as the card `q-7f3a`, which shows its text and a dashed, empty answer. `refunds.md` turns `[!]`, and `a7f2` goes on with `account.md`. Only then does the user appear, under the parked outline. The answer travels from the user into the empty answer. `e41b` carries it into `refunds.md`, which turns `[~]`, and the card is struck and fades. At rest the parked outline is empty, and agent after agent arrives.

**New:** presence that the prompt declares, the manual of communication that every agent reads.

#### A question

The question is a coral sheet with the caps "question". Its parts stand one under the other, each a key in faded mono with its value. `a7f2` writes the path, the header, the problem and the question. The problem reads "Refunds go to store credit, and a large one may need a check." Then it writes the options, each a label with its description. It writes `multiSelect` together with them, and its value is `false`. "no limit" is described as "every refund goes through", and "a limit per refund" as "large ones wait for a check". The id `q-7f3a` pops into its empty place, because the command generates it. The answer is a dashed, empty field.

A dashed place named what the user builds appears beside the sheet, with the user under it. It shows the header, the question and both options. "Other" pops in under the options behind a dashed ring, while the sheet keeps its two options. The user chooses, the option gets a check, and "a limit per refund" travels into the answer of the sheet. At rest it travels again and again.

The wide composition sets the sheet on the left and the view on the right. The phone composition stacks them and wraps the path and the problem.

**New:** the parts of a question, the generated id, "Other" that is never stored.

#### What a question blocks

The tree of plans that [plan-tree.md](plan-tree.md) holds stands on the left. It is in progress, with sign-in done. The card `q-7f3a` stands on the right with its question and its path, `_rusu/plans/payments/refunds.md`. A coral flow runs from the card to refunds. `a7f2` marks refunds blocked, then payments turns blocked. The root stays in progress, and `a7f2` circles account.

The card `q-2b91`, "Should Rust get a convention?", pops in under the first. Its path is a dashed, empty field, no flow leaves it, and the tree stays as it is. Its problem reads "if yes, a convention is written for Rust" and "if no, Rust follows no convention".

The phone composition stacks the tree above the cards.

**New:** a question without a path.

#### Where a question is kept

The rusu program is a dashed place that holds the chip `rusu questions raise`. The project holds `_rusu/` with the sheets `questions.json` and `user/questions.json`. The note "git ignores it" stands under the second sheet. `a7f2` stands at the chip and never reaches a sheet. `q-7f3a`, Refund limit, travels from the chip into `questions.json`. `q-5e20`, Test account, travels from the chip into `user/questions.json`, as the user's own.

A second project appears with another user. `questions.json` travels into its `_rusu/` with `q-7f3a`, and `user/questions.json` stays behind.

The phone composition stacks the program, the project and the second project.

**New:** the two stores, the command as the only door to them.

#### The commands

The rusu program is a dashed place that holds the five commands as chips, in the order of the page. Each command that names a question names `q-7f3a`. A command flashes in coral when an agent runs it. It flashes in ink when the user or what the user builds runs it.

`a7f2` runs raise, and the sheet `_rusu/questions.json` pops in under the program with "q-7f3a open". The dashed place what the user builds stands on the right with the user under it. Dashed flows run from it to list and show, and it types "q-7f3a open" with the header, the question and both options. A dashed flow runs from the user to answer. "open" is struck and rewritten "answered", in the store and in the view, and the chosen option gets a check.

`e41b` runs list, and a read sweeps the store. It then runs resolve. The store is struck and fades, because the last question is gone and the file with it. The view empties. At rest agent after agent runs list and resolve.

The phone composition stacks the program, the store and the view. The flows are drawn only in the wide composition.

**New:** who runs which command, the store that exists only while it holds a question.

## Steps

- [x] Write the page.
- [x] Design and build the figures of the page.
- [x] The user reviews the figures.

## Open threads

Only the prose of the page makes these points. Whether a figure draws them too is open.

- A question left unanswered in the chat is not parked.
- An answer can hold the user's own words.
- `raise` refuses a question that misses a part or names no plan.
- `list` and `show` note a path that is gone.
- A question holds the moment and the session it was raised in.
- Each command can print its result as JSON.
- Every session lists the answered questions without a path at its start.
- An agent that another agent started has no user in its chat.
