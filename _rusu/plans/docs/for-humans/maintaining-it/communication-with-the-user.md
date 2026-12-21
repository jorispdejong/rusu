# Communication with the user

## What & why

Some decisions are the user's, and the user is not always in the chat. An agent that waits for an answer stops its work, and an agent that decides alone takes a decision that was not its own. A person who has seen an agent keep the plans true does not yet see how it reaches the user, or what waits for the user while it works on. This plan holds the page at `/for-humans/maintaining-it/communication-with-the-user`, from `content/80-for-humans/03-maintaining-it/03-communication-with-the-user.md`.

## Approach

The user said "I want to make it more mechanical", because "a mechanical way of questions will streamline the communication of agents working in rusu with the user". So a question is data in one fixed shape, and the user reads it through whatever is built around that data. The user said "I won't need markdown to read the questions. Once it's mechanical, I can easily build something around it."

The commands and the stores are held by [questions.md](../../../engine/communication/questions.md), and the manuals by [asking.md](../../../engine/communication/asking.md). This plan holds what the page shows of them.

### In the chat or parked

The user said "If the user is there, the agent can ask everything directly in the chat, whereas if the user is not there it should ask in the mechanical questions and plan folders and make sure the plan folders and questions are always up to date for cold agents." So the page shows two ways to reach the user, and which one an agent takes follows from whether the user is there.

Presence is declared and never detected, because an agent cannot sense whether the user is there. The user said "The default can be that a user is there and other it is mentioned in the prompt that the user is not there." An agent that another agent spawned has no user in its chat, so the user is away for it as well.

Every agent reads the manual of communication, which holds what it does in both cases. An agent whose user is there also reads a short manual on how to put a question in the chat, as [asking.md](../../../engine/communication/asking.md) holds.

### The shape of a question

The user asked for "the same format as your AskUser tool for the title, question, options, and answer". A question has these parts.

- **`id`** names the question. It is generated when the question is raised, and the agent never chooses it. No other question of the project has it, so a question whose plan moves keeps its name.
- **`path`** is the plan folder or the plan file the question blocks. It is optional.
- **`header`** is a short label.
- **`problem`** is the situation in plain words, for a reader who does not know the concern. The user said it is "a necessary addition to the question".
- **`question`** is one sentence that ends in a question mark.
- **`options`** are the directions, each with a label and a description. A question can have none, and its answer is then written.
- **`multiSelect`** says whether several options can be chosen.
- **`answer`** holds the chosen options, the user's own words, or both. It is absent while the question is open.
- **`createdAt`** is the moment the question was raised, which the command fills in by itself.
- **`provider` and `session`** hold the coding tool and the chat session the question was raised in. The page says the command fills them in by itself, because the user asked for exactly that.

These rules hold for every question.

- **A question stays neutral.** It recommends no option. The user said "Let's keep the neutral rule."
- **The user can always write.** "Other" is added by whatever shows the question, and is never stored as an option.
- **A question has no status.** It has an answer or it has none, and an answered question is removed once an agent has acted on it. The user said "Questions are not retained".

### What a question blocks

A question with a path blocks that plan. The agent that raises the question sets the `[!]` marker and propagates it, by hand. The user said the plan files "are still prose in the end and prose is prone to inconsistencies, so it cannot automatically block the plan".

A question without a path blocks no plan. It is about the project, such as the user's example "Should I add convention for Rust?", or about one user. Its reader has no plan to take the context from, so its `problem` says what each answer leads to. No plan leads an agent to it, so every session lists the answered ones at its start and, while the user is there, asks whether to pick them up.

### The store

An agent manages questions through the `rusu` command alone. The user said "Ideally, the agent would use the rusu cli for managing questions, in which case we don't really care how we store it and it can be a single json for the whole project for example." So the store is an implementation detail behind the command, and no agent reads or writes it directly.

A question about one user is kept, in a file of its own that git ignores. The user said it "should stay in, but gitignored", and that such questions "should go in a separate file and be marked through the cli somehow as user-specific". So the agent marks the question as the user's own when it raises it.

### The commands

The commands are the only door to the questions, so they are the design an agent meets.

- **`rusu questions raise`** is the agent's. It reads the parts of a question as one JSON object on standard input, checks them, stores the question and prints the new `id`. The part `user` marks the question as the user's own. The user left the form to "whatever you think works best for agents". An agent raises a question in one call this way, and the prose of a question passes through a quoted heredoc untouched. As flags, every apostrophe in the prose needs shell quoting. As a named file, the agent writes a file first, and two agents that pick the same file name overwrite each other. It refuses a question that misses a part or whose path is no plan folder and no plan file.
- **`rusu questions list`** lists the open and the answered questions, for the whole project or under one path.
- **`rusu questions show`** prints one question in full.
- **`rusu questions answer`** stores the chosen options, the written words, or both. The user runs it, or what the user builds does.
- **`rusu questions resolve`** is the agent's. It removes a question once the agent has acted on its answer.

Every command can print JSON, because that is what the user builds around.

A question whose path no longer exists stays as it is. The command that shows it adds a note that the path is gone. The user said "That can be done mechanically and it will only be relevant when the questions is looked at anyway."

### The manuals

Communication is a part of the engine of its own, beside recursive planning. One manual of communication holds what an agent does with a question, and what it does while the user is away. A second, short one holds how a question is put to a user who is there. What a question means to a plan, such as its marker and how an agent resumes from an answer, stays in the main manual of recursive planning.

- **The user is there.** The agent asks in the chat and folds the answer into the plan at once. A question the user leaves unanswered in the chat is not parked. The user said "Once presence is assumed, the chat questions that were unanswered, were unanswered for a reason."
- **The user is away.** The agent raises the question with the command, marks the plan `[!]`, goes on with the work the question does not block, and names the questions it raised in its final report.

### The figures

The figures live in `src/visual/pages/for-humans/maintaining-it/communication-with-the-user/`, one under each heading of the page. They tell one story about the example question of the section, "a refund limit?" at refunds, which the agent `a7f2` meets and `e41b` picks up. The question is `q-7f3a`, with the header Refund limit and the options "no limit" and "a limit per refund", and the user chooses "a limit per refund". A question is coral, because it calls for an agent. What the user builds and the rusu program stand outside the project, in dashed ink. Every figure hides its narrated line.

The entry of the page in the contents list of Maintaining it has a picture, as [in-depth.md](../in-depth.md) holds. It shows the user and the agent outside the project, with an arrow from each to the other.

#### In the chat or parked

Two figures in turns, named The user is there and The user is away. Each is one canvas of 400 by 440 units, the same on a phone. Both share their upper half. A dashed prompt stands on the left, and the outline of the manuals on the right holds two blocks of the engine, "communication" and "the user is there". Below the prompt stands the sheet `refunds.md` with its marker `[~]` and the line "store credit".

- **The user is there.** The prompt reads only "work on refunds". `a7f2` reads it, then reads both manuals. At refunds a dashed coral "a refund limit?" appears. A dashed place named chat stands on the right, with the user under it. `a7f2` asks, and a coral bubble pops into the chat with the question and its two options behind empty rings. The user's answer travels from the user into the chat as a bubble, and the chosen option gets a check. `a7f2` carries the answer into `refunds.md` at once, and the marker stays `[~]`. At rest the user's answer travels into the chat again and again.
- **The user is away.** The prompt reads "work on refunds" and, strong, "the user is away". `a7f2` reads the manual of communication, and "the user is there" dims. A coral outline named parked stands on the right, empty, and `account.md` stands under `refunds.md`. The crossroad travels into the parked outline as the card `q-7f3a`, with its question and a dashed, empty answer. `refunds.md` turns `[!]`, and `a7f2` goes on with `account.md`. The user appears only then, under the parked outline, and the answer travels from the user into the empty answer. `e41b` carries it into `refunds.md`, which turns `[~]`, and the card is struck and fades. At rest the parked outline is empty, and agent after agent arrives.

**New:** presence that the prompt declares, the manual of communication that every agent reads.

#### A question

The question is a coral sheet with the caps "question". Its parts stand one under the other, each a key in faded mono with its value. `a7f2` writes the path, the header, the problem and the question, then the options, each a label with its description, and `multiSelect`, `false`. The id `q-7f3a` pops into its empty place, because the command generates it. The answer is a dashed, empty field. A dashed place named what the user builds appears beside it, with the user under it. It shows the header, the question and both options, and "Other" pops in under them behind a dashed ring, while the sheet keeps its two options. The user chooses, the option gets a check, and "a limit per refund" travels into the answer of the sheet. At rest it travels again and again. The wide composition sets the sheet on the left and the view on the right. The phone composition stacks them and wraps the path and the problem.

**New:** the parts of a question, the generated id, "Other" that is never stored.

#### What a question blocks

The tree of plans from the figure of Memory stands on the left, in progress with sign-in done, as [the-memory.md](keeping-the-plans-true/the-memory.md) holds. The card `q-7f3a` stands on the right with its question and its path, `_rusu/plans/payments/refunds.md`, and a coral flow runs from it to refunds. `a7f2` marks refunds blocked, then payments turns blocked. The root stays in progress, and `a7f2` circles account. The card `q-2b91`, "Should Rust get a convention?", pops in under the first. Its path is a dashed, empty field, no flow leaves it, and the tree stays as it is. Its problem reads "if yes, a convention is written for Rust" and "if no, Rust follows no convention". The phone composition stacks the tree above the cards.

**New:** a question without a path.

#### Where a question is kept

The dashed place the rusu program holds the chip `rusu questions raise`. The project holds `_rusu/` with the sheets `questions.json` and `user/questions.json`, and the note "git ignores it" stands under the second. `a7f2` stands at the chip. `q-7f3a`, Refund limit, travels from the chip into `questions.json`. `q-5e20`, Test account, travels from the chip into `user/questions.json`, as the user's own. A second project appears with another user, and `questions.json` travels into its `_rusu/` with `q-7f3a`. Nothing travels from `user/questions.json`. The agent never reaches a sheet. The phone composition stacks the program, the project and the second project.

**New:** the two stores, the command as the only door to them.

#### The commands

The dashed place the rusu program holds the five commands as chips, in the order of the page. Each command that names a question names `q-7f3a`. `a7f2` runs raise, and the sheet `_rusu/questions.json` pops in under the program with "q-7f3a open". The dashed place what the user builds stands on the right with the user under it. Dashed flows run from it to list and show, and it types "q-7f3a open" with the header, the question and both options. A dashed flow runs from the user to answer, and "open" is struck and rewritten "answered", in the store and in the view. `e41b` runs list, and a read sweeps the store. It runs resolve, and the store is struck and fades, because the last question is gone and the file with it. The view empties. At rest agent after agent runs list and resolve. The phone composition stacks the program, the store and the view, and has no flows. A command the user runs flashes in ink, and one an agent runs in coral.

**New:** who runs which command, the store that exists only while it holds a question.

## Steps

- [x] Write the page with the two ways to reach the user, the shape of a question, what a question blocks and where a question is kept.
- [x] Design and build the figures of the page.

## Open threads

- The prose makes points that no figure draws: a question left unanswered in the chat is not parked, an answer can hold the user's own words, `raise` refuses a question that misses a part or names no plan, and `list` and `show` note a path that is gone.
