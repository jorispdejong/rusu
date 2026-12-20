# Intent

## What & why

Some decisions are the user's, and an agent that makes one silently has answered a question nobody put to it. An agent cannot sense whether the user is reading along. A question asked in a chat nobody reads is gone when the session ends, and a question stored for later holds up a user who sits waiting for it.

Asking the user is not a matter of plans. An agent asks while it sets up a user, while it upgrades a project and while it takes a convention, and none of these touches a plan. When the rules of asking live inside recursive planning, a session that leaves the plans aside never reads them.

## Approach

Communication is the part of the engine that says how an agent reaches the user. It stands beside recursive planning and knows nothing of plans. The user said communication with the user should become "almost a part of rusu on its own", with "only a clear bridge" to recursive planning.

- **Asking** is when a decision is the user's and how the question reaches them. Whether the user is there is declared by the prompt of the session. Each of the two cases has a manual of its own. The entry file holds the few rules that must hold before an agent knows it is asking.
- **The question store** holds the questions that wait for a user who is away. The `rusu questions` commands are the only way to it.

The bridge belongs to recursive planning. It says what a question means to a plan: its path, its marker, how a plan is resumed from an answer, and when a session looks at the questions. [manuals.md](../recursive-planning/manuals.md) holds it. Communication offers the question and its commands, and names no marker and no plan folder.

The manuals of this part are the folder `communication/` of the engine's manuals.

# Plans

- [~] [asking.md](asking.md) -> when a decision is the user's, the two cases of presence, and the manuals and entry rules that state them
- [~] [questions.md](questions.md) -> the questions that wait for the user, their stores and the commands that manage them

# Cursor

Both plans carry open steps that move this part out of recursive planning. The manuals of [asking.md](asking.md) come first, then the code of [questions.md](questions.md).

# Open threads

No open threads yet.
