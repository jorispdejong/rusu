# Communication with the user

## What & why

An agent reaches the user in the chat, through the question tool, through `QUESTIONS.md` and in its final report. Which of them an agent takes is spread over several manuals. A question in `QUESTIONS.md` is prose an agent writes and reads by hand, so nothing can list the open questions, and the user can build nothing around them. This plan holds the page at `/for-humans/maintaining-it/communication-with-the-user`, from `content/80-for-humans/03-maintaining-it/04-communication-with-the-user.md`. The page is the design of how an agent working in Rusu communicates with the user. The channel as the manuals hold it is explained by [questions.md](questions.md).

## Approach

The user said "I want to make it more mechanical", because "a mechanical way of questions will streamline the communication of agents working in rusu with the user". So a question is data in one fixed shape, and the user reads it through whatever is built around that data. The user said "I won't need markdown to read the questions. Once it's mechanical, I can easily build something around it."

The page is a design of Rusu that is ahead of the engine, as the [README](../README.md) of the section allows. The manuals and the binary follow it.

### In the chat or parked

The user said "If the user is there, the agent can ask everything directly in the chat, whereas if the user is not there it should ask in the mechanical questions and plan folders and make sure the plan folders and questions are always up to date for cold agents." So the page shows two ways to reach the user, and which one an agent takes follows from whether the user is there.

Presence is declared and never detected, because an agent cannot sense whether the user is there. The user said "The default can be that a user is there and other it is mentioned in the prompt that the user is not there."

Each case has an instruction file of its own. The user said "those should probably be two separate instruction files as to not give unnecessary information when in one of the two scenarios." So an agent reads what to do when the user is there, or what to do when the user is away, and never both.

### The shape of a question

The user asked for "the same format as your AskUser tool for the title, question, options, and answer". A question has these parts.

- **`id`** names the question. It is generated when the question is raised, and the agent never chooses it. It is unique across the plan tree, so a question whose plan moves keeps its name.
- **`path`** is the plan folder or the plan file the question blocks. It is optional.
- **`header`** is a short label.
- **`problem`** is the situation in plain words, for a reader who does not know the concern. The user said it is "a necessary addition to the question".
- **`question`** is one sentence that ends in a question mark.
- **`options`** are the directions, each with a label and a description. A question can have none, and its answer is then written.
- **`multiSelect`** says whether several options can be chosen.
- **`answer`** holds the chosen options, the user's own words, or both. It is absent while the question is open.

These rules hold for every question.

- **A question stays neutral.** It recommends no option. The user said "Let's keep the neutral rule."
- **The user can always write.** "Other" is added by whatever shows the question, and is never stored as an option.
- **A question has no status.** It has an answer or it has none, and an answered question is removed once an agent has acted on it. The user said "Questions are not retained".

### What a question blocks

A question with a path blocks that plan. The agent that raises the question sets the `[!]` marker and propagates it, by hand. The user said the plan files "are still prose in the end and prose is prone to inconsistencies, so it cannot automatically block the plan".

A question without a path blocks no plan. It is about the project, such as the user's example "Should I add convention for Rust?", or about one user. Its reader has no plan to take the context from, so its `problem` says what each answer leads to.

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

The rules that hold in both cases stay in the main manual of recursive planning. They are what counts as the user's decision, how a question is written, and how an agent resumes from an answered question. Each of the two instruction files holds only what differs.

- **The user is there.** The agent asks in the chat and folds the answer into the plan at once. A question the user leaves unanswered in the chat is not parked. The user said "Once presence is assumed, the chat questions that were unanswered, were unanswered for a reason."
- **The user is away.** The agent raises the question with the command, marks the plan `[!]`, goes on with the work the question does not block, and names the questions it raised in its final report.

### The figures

The page has its list of figures in `src/visual/pages/for-humans/maintaining-it/communication-with-the-user/`, and the list is empty. Its entry in the contents list of Maintaining it has a picture, as [in-depth.md](../in-depth.md) holds. It shows the user and the agent outside the project, with an arrow from each to the other.

## Steps

- [x] Write the page with the two ways to reach the user, the shape of a question, what a question blocks and where a question is kept.
- [ ] Design what each of the two instruction files tells an agent in full, with the user.
- [ ] Design and build the figures of the page.

## Open threads

- One file for the whole project is written by every agent and merged across branches. Whether that needs one file per question is settled when the commands are built.
- Whether this page takes the place of the page Questions once the engine follows it.
- The engine and the binary are framed as plans of their own once the store and the agent's work are designed.
