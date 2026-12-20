# Asking the user

## What & why

An agent at a crossroad either decides or asks. Asked too little, the user finds decisions made for them. Asked too much, the user answers what the work could have shown. An agent also cannot sense whether the user is there, and the right way to put a question differs between a user who answers within the session and one who reads it later.

The questions that wait, and the commands that hold them, belong to [questions.md](questions.md). What a question means to a plan belongs to [manuals.md](../recursive-planning/manuals.md).

## Approach

### The entry file sends every session to one manual

`AGENTS.md` carries a section "Communication with the user". The user wrote it, and it does one thing: it sends the session to the manual of its case. The user is there by default. The user is away when the agent was spawned by another agent, or when the user sent a prompt and left. The section says "You must read at least one of them."

So every session reads one case manual at its start, and the entry file holds no rule of asking. The user rewrote an earlier section that held those rules, to make it "much shorter and to the point". [entry-files.md](../entry-files.md) covers the file.

### The manual of communication holds what both cases share

`communication/README.md` is the first thing each case manual sends its reader to, so every session reads it. It holds what both cases share, once. The case manuals hold only what differs, which the user asked for with "make the USER_THERE.md and USER_AWAY.md files much leaner".

- **What goes to the user.** The user said "anything that needs to be reported to the user goes either in the plan folders or can be turned into a question." What fits neither is not worth reporting.
- **A question.** The problem comes first in plain words, one sentence asks, and the options are the directions the agent sees. It recommends none, because a recommendation is solutioning nobody asked for.
- **What waits and what goes on.** The work that hangs on a question is not started, the decision is not improvised, and no other part of the same step is taken up as a way around it. The work it does not block goes on, in both cases.
- **The verbs.** "Confirm", "ask" and "raise" in any manual of the engine mean the way of the case. So a manual outside this part never names the chat or the command, except a manual whose work the user is always there for.

### The user is there

The agent finishes the work the question does not block, asks in the chat, and acts on the answer at once. A question the user leaves unanswered is not stored. The user said "Once presence is assumed, the chat questions that were unanswered, were unanswered for a reason." A question that waits from an earlier session is put to the user in the chat, in its own words, and is resolved once its answer is acted on.

### The user is away

The agent raises the question with `rusu questions raise`, goes on with the work the question does not block, and names each question it raised in its final report. The manual names the command and no more. The help of the command shows the object it reads and what each key holds, and the manual of the questions explains what a stored question is.

A subagent is away from the user as well. It puts its question in its final report, and the agent that spawned it brings the question to the user.

### Work the user is always there for

Setting up a project, setting up a user, upgrading a project and merging a family of clones run only because the user started them and waits. Their manuals say to ask in the chat, and name no tool of a harness.

### Who decides is not a matter of this part

This part says how a question reaches the user, and never which decisions are the user's. A rule that "the agent decides by default" stood in its manuals once, taken from the manual on writing instructions. The user said "I don't want that. That's the wrong split of the axes." Which crossroads are the user's is stated by the part whose work has them, as the agent manual of recursive planning does for plan work.

### What stays out

The manuals of this part name no marker, no cursor and no plan folder. The manual of communication links the agent manual of recursive planning for what a question does to a plan. When a session looks at the questions is stated there as well, because drift comes first and only that manual knows about drift.

How a store of questions merges is one rule of the merge manual of recursive planning. Its only reader is an agent in a merge, so it stands where that reader already is. [questions.md](questions.md) decides the rule.

### Where the manuals sit

The two case manuals are `communication/USER_THERE.md` and `communication/USER_AWAY.md` in the manuals of the engine.

### The four forms

The user reasoned from four forms of communication: the agent tells the user something, the agent asks the user something, the user tells the agent something, and the user asks the agent something. The forms are the reasoning and stand in this plan alone. The user said "I only wrote it to you to reason through it", so a manual holds only what an agent has to do: the two cases of asking, and where a report goes.

- **The agent asks.** There are two cases, by whether the user is there. In both the agent updates the plan folders where the question touches them, and the user said "the agent should always continue with the work that is not blocked after the question is raised, whether the user is there or not."
- **The agent tells.** While the user is away, nothing said in the chat is read. What the next agent needs is already written in the plan folders, so the user called the gap "already very small". What only the user needs passes one test, which the user set: it "must be convertible into a question", and "if it cannot be converted into a question, it's probably not worth mentioning to the user." So it is raised as that question, and nothing else is stored. A store of notes beside the questions was weighed and dropped for this.
- **The user tells or asks.** The agent answers in the chat, and a user who has left does not read it. Rusu does not manage this. The user puts "the responsibility of closing that gap on the user managing the agents in the rusu project", for example with an agent that reads what the others reported.

### The manual of communication

`communication/README.md` is titled Communication. It explains the stored question to an agent: that it is data, where it is kept, its life from raised to resolved, and the names of the commands. An agent meets a stored question in either case, so this stands apart from both case manuals. The user said "the agent needs to know also if the user is there, namely to interact with existing questions." 

It is bare on the commands on purpose. The user said "the cli should offer information reactively", so how a command is called stands behind its `--help`, and the manual says to run it. A key of a question, a flag or an example is written in the help text alone.

## Steps

- [x] The two case manuals sit in the folder `communication/` of the engine's manuals. Each stands alone and names no marker.
- [x] `AGENTS.md` holds the section "Communication with the user", which sends a session to the manual of its case.
- [x] Every manual of work the user is always there for says to ask in the chat, and names no tool of a harness.

## Open threads

- The bar for what is worth raising to the user is undecided. One thing is settled: what cannot be turned into a question fails it. That is a floor and not the bar, as the user said "of course that's not the bar". The user also said "defining a clear bar is hard, because I don't know what I don't know." So the manuals state the floor and no bar, and what agents raise in practice is the material to find it from.
