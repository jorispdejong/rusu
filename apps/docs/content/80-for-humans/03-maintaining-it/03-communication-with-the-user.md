# Communication with the user

Some decisions are the user's. The user is in the chat at some moments and away at others. So an agent has two ways to reach the user, and a question has one fixed shape.

## In the chat or parked

When the user is in the chat, the agent asks there, and the answer goes into the plan folders at once. A question the user leaves unanswered there is not parked. When the user is away, the agent parks the question and goes on with the work it does not block. The user answers when it suits them, and a later agent picks the work up from the answer. That agent arrives cold, so the plan folders and the parked questions always say where the work stands.

An agent cannot see whether the user is there, so it is told. The user is there unless the prompt says they are away, or the agent was started by another agent. One manual tells every agent what to do in each case, and a second tells it how to ask while the user is there.

## A question

A parked question is data, and every question has the same parts.

- `id` is the name of the question. It is generated when the question is raised, and no other question of the project has it.
- `path` is the plan folder or the plan file the question blocks. A question can stand without one.
- `header` is a short label.
- `problem` is the situation in plain words, for a reader who does not know the concern.
- `question` is one sentence that ends in a question mark.
- `options` are the directions to choose from, each with a label and a description. A question can have none.
- `multiSelect` says whether the user can choose several options.
- `answer` holds the options the user chose, the words the user wrote, or both. It is absent until the user answers.
- `createdAt` is the moment the question was raised. The command fills it in by itself.
- `provider` and `session` hold the coding tool and the chat session the question was raised in, so you can open that session again. The command fills them in by itself, and leaves them out when the tool does not tell it.

The options are neutral, and a question recommends none of them. The user can always write an answer of their own. Whatever shows the question adds "Other" for that, so "Other" is never stored as an option.

A question has no status. It is open until it has an answer, and it is removed once an agent has acted on the answer.

## What a question blocks

A question with a path blocks that plan. The agent that raises it marks the plan `[!]` itself, and the marker travels up the tree.

A question without a path blocks no plan. It is about the project, such as "Should Rust get a convention?", or about one user. No plan gives its reader the context, so its problem says what each answer leads to. No plan leads an agent to it either, so every session lists the answered ones when it starts and, while you are there, asks you whether to pick them up.

## Where a question is kept

An agent raises, reads and removes a question through the `rusu` command, and never opens the store itself. So the store can be one file for the whole project. A question about one user is marked as such when it is raised. It goes into a second file that git ignores, so it never reaches another user.

## The commands

Five commands manage the questions, and each can print its result as JSON.

- `rusu questions raise` reads the parts of a question as one JSON object on standard input, checks them, stores the question and prints its new `id`. It refuses a question that misses a part or names a path that is no plan.
- `rusu questions list` lists the questions, open and answered, for the whole project, under one path, or without a path. It marks a question whose path no longer exists.
- `rusu questions show` prints one question in full. When the path of the question no longer exists, it says so.
- `rusu questions answer` stores the answer of the user. The user runs it, or whatever the user builds around the questions does.
- `rusu questions resolve` removes a question once an agent has acted on its answer.
