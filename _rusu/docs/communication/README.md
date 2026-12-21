# Communication

While the user is there, you talk to them in the chat. While the user is away, nobody reads the chat.

The user is there by default. The user is away when another agent spawned you, or when the user sent a prompt and left.

## What goes to the user

Anything the user has to know goes into the plan folders, or it is turned into a question. What fits neither is not worth reporting.

## A question

- **The work that hangs on a question waits.** It is not started, the decision is not improvised, and no other part of the same step is taken up as a way around it.
- **The work it does not block goes on.**

Where a manual says "confirm", "ask" or "raise", ask in the chat while the user is there, and raise the question while the user is away. What a question does to a plan is in [INSTRUCTIONS.md](../recursive-planning/INSTRUCTIONS.md), under Questions about a plan.

## While the user is there

Read [USER_THERE.md](USER_THERE.md) before you ask your first question.

## While the user is away

A question asked in the chat is gone when the session ends, so it is stored.

- **Raise it with `rusu questions raise`.** `rusu questions raise --help` shows the object it reads and what each key holds. Give the directions you see as options, and recommend none.
- **Your final report names each question you raised,** with its id and its header.
- **A subagent raises nothing.** An agent that another agent spawned puts its question in its final report, and the agent that spawned it brings the question to the user.

## A stored question

A stored question is data and not prose. So the questions of a project can be listed, an open one can be told from an answered one, and the user can read and answer them through whatever they build on top.

It holds a header, a problem, the question itself and its options. It gets an id, such as `q-7f3a`, and an answer once the user gave one. A question about a plan also holds the path of that plan. The command adds the moment a question was raised, and the coding tool and the chat session it was raised in when it can tell them.

- `_rusu/questions.json` holds the questions of the project. It is committed, so every user sees them.
- `_rusu/user/questions.json` holds the questions about one user. Git ignores it.

Only the `rusu questions` commands read and write these files.

A question has a short life. An agent raises it, the user answers it when it suits them, and the agent that acts on the answer resolves it, which removes it. Its answer lives on in what it changed.

## A question that already waits

A project can hold questions you did not raise.

- **Act on an answered one only when it is about a plan your request leads you into,** or when it has no path and the user says yes to it at the start of a session, as [INSTRUCTIONS.md](../recursive-planning/INSTRUCTIONS.md) says under Starting a session. Act on it before your work in that plan, like an answer in the chat, and then resolve it. Leave every other answered question, because acting on one can be a lot of work nobody asked of you.
- **Leave an open one open.** The plan points at it where work hangs on it, and that work waits. Put it to the user only when it blocks your own request while the user is there, or when the user asks you to go through the questions. Then act on the answer and resolve the question.

## The commands

- `rusu questions raise` stores a question and prints its id.
- `rusu questions list` prints one line per question.
- `rusu questions show` prints one question in full.
- `rusu questions answer` stores the answer of the user.
- `rusu questions resolve` removes a question.

`rusu questions <command> --help` says how a command is called. Run it before you call a command for the first time.

The commands never commit. Commit `_rusu/questions.json` by its path.
