# Intent

## What & why

What a project knows has no fixed place. Some of it is in the code, some in documents, some in nobody's reach. An agent that arrives cold cannot tell where to look, and it cannot tell a true document from a stale one.

Code is the final truth about what a project does, and it never states intent. A document can state intent, and nothing ties it to the code it describes. When the code changes, the document stays as it was.

## Approach

Work is organized into plans, arranged as a tree. A plan is one concern. It splits into smaller child plans, down to the ones that hold the actual work. An agent holds one concern well, so it reads down the tree and stops at the concern it needs. The tree mirrors the repository, so a concern and its code are found at the same place in both. A well-carved plan pushes the code towards the same joints.

A plan folder is entered through its `README.md`. The README states the problem and the solution of its concern, lists its children with a status marker each, and points at what is next. An agent reaches any plan by reading only READMEs on the way down.

A plan is written in the timeless present. It states what the concern is, never what happened to it. Its markers are its only status, and its history lives in git. A reader then trusts it on a cold read, with nothing to separate from what once was.

A plan either describes code or is the work itself, such as research or a design. Both kinds follow every rule except how they are verified, so a concern moves from research to code without changing place. A plan that describes code is bound to its files in a `coverage.json`, with the commit at which the two last agreed. A later commit to one of those files puts the plan in the drift report, and an agent reconciles it. Code holds no comments and no docstrings, because the plan carries the intent.

A plan folder also holds `MEMORY.md` and `QUESTIONS.md`. `MEMORY.md` holds what the next agent gets wrong without being told. `QUESTIONS.md` holds the decisions that are the user's. An agent parks a question there, and the user answers when it suits them. Such a decision then waits for the user without holding up the work it does not block.

The shape of the tree changes as the work reveals itself. Reshaping it is part of the work.

A cleanup run goes over the tree and its code slice by slice and marks what it settles in a ledger.

Every session enters and leaves the tree the same way. It reconciles any drift first, whoever caused it. It finds the plans of its request, and places a request that no plan holds. It leaves the tree true, with the plan folders updated, the work committed by named path and coverage stamped last. Several agents share one working tree, so a few rules on git hold in every project.

`INSTRUCTIONS.md`, the agent manual of the engine, carries every rule of the system. Each linked manual adds the detail of one topic.

# Plans

- [x] [shared-code.md](shared-code.md) -> the code the commands of the plan system share, as modules of the binary
- [x] [coverage.md](coverage.md) -> the record that ties a plan to its code files, the boundary, and the commands that write both
- [x] [drift.md](drift.md) -> the detector, the drift report and the hook that runs it after every commit
- [x] [plan-search.md](plan-search.md) -> the command that maps a request's terms to the plans that cover matching files
- [x] [manuals.md](manuals.md) -> the agent manual and its linked manuals
- [x] [reconciling.md](reconciling.md) -> the manuals for bringing plans, code and markers back into agreement
- [x] [entering-and-leaving.md](entering-and-leaving.md) -> the manuals for placing a request and for closing out
- [x] [git/](git/README.md) -> what recursive planning needs from git, and the git hook of the engine
- [x] [cleanup/](cleanup/README.md) -> the cleanup passes, their ledger and the lint

# Cursor

[QUESTIONS.md](QUESTIONS.md) waits for answers on [coverage.md](coverage.md). The open thread on when an agent asks the user directly is next.

# Open threads

- When an agent asks the user directly, and when it asks through `QUESTIONS.md`. Each of these places settles part of it.
    - The manuals send every plan question to `QUESTIONS.md`, as [manuals.md](manuals.md) holds. Intake asks directly about a request with no place in the tree, as [entering-and-leaving.md](entering-and-leaving.md) holds.
    - The Conventions section of the project manual, `UPGRADE.md` and `cleanup/CODE.md` each ask the user directly, the first two through the question tool.
    - A need without an answer in the [user instructions](../user-instructions.md) is asked directly. Such an answer belongs to one user, while `QUESTIONS.md` is committed for all of them.
    - A user is not always there to answer a direct question, such as in an unattended run or for a subagent. `SET_UP_USER.md` has a subagent report a missing user setup to the agent that started it. What an agent does in the other cases is part of this thread.
