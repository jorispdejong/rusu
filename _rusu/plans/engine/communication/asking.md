# Asking the user

## What & why

An agent at a crossroad either decides or asks. Asked too little, the user finds decisions made for them. Asked too much, the user answers what the work could have shown. An agent also cannot sense whether the user is there, and the right way to put a question differs between a user who answers within the session and one who reads it later.

The questions that wait, and the commands that hold them, belong to [questions.md](questions.md). What a question means to a plan belongs to [manuals.md](../recursive-planning/manuals.md).

## Approach

### What is the user's

The agent decides by default. One boundary marks what goes to the user: a decision whose right outcome the work itself cannot show. Ease is no permission to answer. A crossroad stays the user's when one direction looks cheap to build, locally compatible or easy to undo.

A manual of another part names the crossroads of its own work that fall behind this boundary, as examples. It never states a second boundary.

### Presence is declared

An agent cannot sense whether the user is there. The user is there unless the prompt of the session says they are away. The user said "The default can be that a user is there and other it is mentioned in the prompt that the user is not there." A prompt for unattended work, such as the one that starts a cleanup run, says the user is away. A subagent is never with the user. It reports its question to the agent that started it, and that agent puts it to the user.

### Two cases, a manual each

The user said "those should probably be two separate instruction files as to not give unnecessary information when in one of the two scenarios." An agent reads only the manual of its case, right before it puts a question.

- **The user is there.** The agent asks in the chat, in the shape of a question. It acts on the answer at once. A question the user leaves unanswered is not stored. The user said "Once presence is assumed, the chat questions that were unanswered, were unanswered for a reason." A later agent that reaches the same crossroad asks again. A question that waits from an earlier session is put to the user in the chat, in its own words, and is resolved once its answer is acted on.
- **The user is away.** The agent raises the question with `rusu questions raise`. It goes on with the work the question does not block, and names each question it raised in its final report, with its id and its header.

"Confirm", "ask" and "raise" have one meaning in every manual of the engine, which is to put the question to the user the way the case of the session says. So a manual outside this part never names the chat or the command itself.

### An operation the user started is asked directly

Some work exists only because the user started it and waits on it: setting up a project, setting up a user, upgrading a project, and merging a family of clones. The user is present throughout, by what the work is. Its manual has the agent ask directly, and the two cases do not apply. A manual of this kind says "ask the user directly", and names no tool of a harness. The entry file says in one sentence that such a manual exists, so the words mean something to an agent that meets them.

### How a question is written

Each case manual holds this in full, because it is read right before a question is put. The two manuals state it in the same words, and this plan is where the words are decided.

- A question is neutral. It states the crossroad and its plausible directions, and picks and recommends none, because a recommendation is solutioning nobody asked for.
- A question has one shape: the problem in plain words for a reader who lacks the context, one sentence that asks, and the options, each a label and a description. It has no option, or two or more.
- A question that is about no single piece of work stands alone. It is about a request with no place yet, about how to work in the project, or about one user. Nothing else gives its reader the context, so its problem also says what each answer leads to.
- Two rules belong to a question that waits, so only the manual of the user who is away holds them. The header names the question in a list. A question about one user goes to the user's own store, which the manual states once, at the key that sets it.

An answer about how to work in the project, or about one user, is saved the way the entry file says.

### What the entry file holds

`AGENTS.md` carries a section "Asking the user". It holds only the rules that must hold before an agent knows it is asking, in full: the boundary with ease, presence and the subagent, which case manual to read with the one meaning of the three verbs, and that an unanswered question blocks the work that hangs on it. That work is not started, the decision is not improvised, and no other part of the same step is taken up as a way around it.

The rule on what the project needs per user stays in Using it, and points at this section for how the user is asked. [entry-files.md](../entry-files.md) covers the file.

### What stays out

The manuals of this part name no marker, no cursor and no plan folder. A case manual says that work about a plan has rules of its own for a question, and links the agent manual of recursive planning for them. The link is the only thing this part knows of plans.

When a session looks at the questions is not stated here either. Recursive planning states it, because drift comes first and only its manual knows about drift.

### Where the manuals sit

The two case manuals are `communication/USER_THERE.md` and `communication/USER_AWAY.md` in the manuals of the engine. The manual of the user who is away also holds the call of `rusu questions raise` with its keys. How a store merges has a manual of its own, `communication/STORE_AFTER_MERGE.md`, because a merge happens in either case and an agent reads only the manual of its case. The merge manual of recursive planning links it. The keys and the merge are decided by [questions.md](questions.md).

## Steps

- [x] The two case manuals sit in the folder `communication/` of the engine's manuals. Each holds the rules of how a question is written and names no marker.
- [x] `AGENTS.md` holds the section "Asking the user".
- [x] Every manual of work the user started says "ask the user directly" and names no tool of a harness. `HOW_TO_WRITE_INSTRUCTIONS.md` sends a writer who parks a decision to the entry file and the manual of the user who is away.

## Open threads

No open threads yet.
