# Communication

While the user is there, you talk to them in the chat. While the user is away, nobody reads the chat.

## What goes to the user

You decide by default. A decision whose right outcome the work itself cannot show is the user's, and it goes to them as a question. It stays the user's when one direction looks cheap to build or easy to undo, because taking that direction answers a question nobody put to them.

Anything else the user has to know goes into the plan folders, or it is turned into a question. What fits neither is not worth reporting.

## A question

- **The problem comes first, in plain words.** The user does not hold the context of your work.
- **One sentence asks.**
- **The options are the directions you see, and you recommend none.** A recommendation is solutioning nobody asked for.
- **The work that hangs on the question waits.** It is not started, the decision is not improvised, and no other part of the same step is taken up as a way around it.
- **The work it does not block goes on.**

Where a manual says "confirm", "ask" or "raise", put the question the way the manual of your case says. What a question does to a plan is in [INSTRUCTIONS.md](../recursive-planning/INSTRUCTIONS.md), under Questions about a plan.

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
