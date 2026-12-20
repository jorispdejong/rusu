# Questions

Some decisions are the user's, and the user is not always there. A question asked in a chat nobody reads is gone when the session ends. So a question for a user who is away is stored, and it waits for them.

## A question is data

A stored question holds a header, a problem, the question itself and its options. It gets an id, such as `q-7f3a`, and an answer once the user gave one. A question about a plan also holds the path of that plan.

It is data and not prose, so that the questions of a project can be listed, an open one can be told from an answered one, and the user can read and answer them through whatever they build on top.

## Where the questions are kept

- `_rusu/questions.json` holds the questions of the project. It is committed, so every user sees them.
- `_rusu/user/questions.json` holds the questions about one user. Git ignores it.

Only the `rusu questions` commands read and write these files. A file exists only while it holds a question.

## The life of a question

1. An agent raises it while the user is away.
2. The user answers it when it suits them.
3. The agent that acts on the answer resolves it, which removes it.

No question is kept after that. Its answer lives on in what it changed.

## The commands

- `rusu questions raise` stores a question and prints its id.
- `rusu questions list` prints one line per question.
- `rusu questions show` prints one question in full.
- `rusu questions answer` stores the answer of the user.
- `rusu questions resolve` removes a question.

`rusu questions <command> --help` says how a command is called. Run it before you call a command for the first time.

The commands never commit. Commit `_rusu/questions.json` by its path.
