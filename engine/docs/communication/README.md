# Communication

An agent and its user talk in four ways. The agent tells the user something or asks the user something, and the user tells the agent something or asks the agent something. Each of the four works while the user is there. Each breaks when the user is away, because nobody reads the chat.

## The agent asks the user

- **The user is there.** The agent asks in the chat.
- **The user is away.** The agent stores the question with `rusu questions raise`, and it waits for the user.

In both cases the agent first updates the plan folders where the question touches them, and then goes on with the work the question does not block.

## The agent tells the user

While the user is there, the agent tells them in the chat.

While the user is away, nothing the agent says is read. What the next agent needs is written in the plan folders, so little is lost. What only the user needs passes one test: can it be put as a question to the user? When it can, it is raised as that question. When it cannot, it is not worth telling.

## The user tells or asks the agent

The agent answers in the chat. A user who has left does not read the answer. Rusu does not close that gap. Whoever manages the agents of a project closes it, for example with an agent that reads what the others reported.

## A stored question

A stored question is data and not prose. So the questions of a project can be listed, an open one can be told from an answered one, and the user can read and answer them through whatever they build on top.

It holds a header, a problem, the question itself and its options. It gets an id, such as `q-7f3a`, and an answer once the user gave one. A question about a plan also holds the path of that plan.

- `_rusu/questions.json` holds the questions of the project. It is committed, so every user sees them.
- `_rusu/user/questions.json` holds the questions about one user. Git ignores it.

Only the `rusu questions` commands read and write these files.

A question has a short life. An agent raises it, the user answers it when it suits them, and the agent that acts on the answer resolves it, which removes it. Its answer lives on in what it changed.

## The commands

- `rusu questions raise` stores a question and prints its id.
- `rusu questions list` prints one line per question.
- `rusu questions show` prints one question in full.
- `rusu questions answer` stores the answer of the user.
- `rusu questions resolve` removes a question.

`rusu questions <command> --help` says how a command is called. Run it before you call a command for the first time.

The commands never commit. Commit `_rusu/questions.json` by its path.
