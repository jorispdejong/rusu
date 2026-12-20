# Asking the user

## What & why

An agent cannot sense whether the user is there. The right way to put a question differs between a user who answers within the session and one who reads it later. A question asked in the wrong way is lost, or holds up a user who sits waiting for it.

The questions that wait, and the commands that hold them, belong to [questions.md](questions.md). What a question means to a plan belongs to [manuals.md](../recursive-planning/manuals.md).

## Approach

### Two manuals

The manuals of this part are `communication/README.md` and `communication/USER_THERE.md` in the manuals of the engine. Every session reads the first. A session whose user is there reads the second before its first question.

The user who is away has no manual of their own. The help of the command carries how a question is raised, so what is left for that case is a few lines, and they are a section of the manual of communication. The user said a manual that small can go: "the USER_AWAY.md file is so small, I think we can remove it."

### The entry file sends every session in

`AGENTS.md` carries a section "Communication with the user". It says the user might not be in this chat session, in the words of the user, and has every session read the manual of communication to know how to communicate. The user asked for "a line in AGENTS.md that says that the user might not be there and that it must read communication/README.md to know how to communicate." It holds no rule of asking. [entry-files.md](../entry-files.md) covers the file.

So the manual of communication says when the user is there and when away. The user is there by default, and away when another agent spawned the session or the user sent a prompt and left. It sends a session whose user is there to `USER_THERE.md` before its first question.

### The manual of communication

`communication/README.md` is titled Communication and holds these.

- **What goes to the user.** The user said "anything that needs to be reported to the user goes either in the plan folders or can be turned into a question." What fits neither is not worth reporting.
- **What waits and what goes on.** The work that hangs on a question is not started, the decision is not improvised, and no other part of the same step is taken up as a way around it. The work it does not block goes on. The user said "the agent should always continue with the work that is not blocked after the question is raised, whether the user is there or not."
- **The verbs.** "Confirm", "ask" and "raise" in any manual of the engine mean asking in the chat while the user is there, and raising while the user is away. So a manual outside this part says "ask" or "raise" and leaves the choice between the chat and the command to this part, except a manual whose work the user is always there for. Such a manual still names the commands that read and resolve a question, as the agent manual of recursive planning does to resume a plan.
- **While the user is away.** The agent raises the question with `rusu questions raise`, gives the directions it sees as options and recommends none, and names each question it raised in its final report. A subagent raises nothing. It puts its question in its final report, and the agent that spawned it brings the question to the user.
- **A question that already waits.** What an agent does with a question it did not raise, as [Existing questions](#existing-questions) decides.
- **A stored question.** That it is data, where it is kept, its life from raised to resolved, and the names of the commands. The user said "the agent needs to know also if the user is there, namely to interact with existing questions."

It is bare on the commands on purpose. The user said "the cli should offer information reactively", so how a command is called stands behind its `--help`, and the manual says to run it. A key of a question, a flag or an example is written in the help text alone.

### The user is there

`communication/USER_THERE.md` holds how a question is put in the chat.

- **A small question is just a question,** and is asked whenever the agent needs the answer.
- **A larger question is presented.** It is one the user cannot answer without the context of the work. The agent sketches the situation, describes the problem as what and why, and presents the approaches it sees without pretending to know the solution, in plain words and briefly. The user asked for a paraphrase of the prompt for presenting, which the library holds as `present-to-me.md`.
- **A question the user leaves unanswered is not stored.** The user said "Once presence is assumed, the chat questions that were unanswered, were unanswered for a reason."

### Existing questions

A question outlives the agent that raised it, and a later agent meets it cold while it works on something else.

- **An answered question is treated like drift, within the request.** The agent acts on it before its work in a plan, and only for the plans its request leads it into. The user said it "should only be picked up if it's related to the plan folders related to the user prompt. That way, an agent does not pick up answered questions that possible carry a lot of work."
- **An open question is left open.** The user said "we should assume that the plan folders will point to them where necessary and that dedicated agents will handle open questions. This becomes the responsibility of the user." So an agent puts an open question to the user only when the user asks it to go through the questions, or when the question blocks its own request while the user is there. The user confirmed the second case.
- **The answered questions without a path are still listed at the start of a session.** The user confirmed it after the two decisions above. [manuals.md](../recursive-planning/manuals.md) holds the order.

### The four forms

The user reasoned from four forms of communication: the agent tells the user something, the agent asks the user something, the user tells the agent something, and the user asks the agent something. The forms are the reasoning and stand in this plan alone. The user said "I only wrote it to you to reason through it", so a manual holds only what an agent has to do.

- **The agent tells.** While the user is away, nothing said in the chat is read. What the next agent needs is already written in the plan folders, so the user called the gap "already very small". A store of notes beside the questions was weighed and dropped.
- **The user tells or asks.** The agent answers in the chat, and a user who has left does not read it. Rusu does not manage this. The user puts "the responsibility of closing that gap on the user managing the agents in the rusu project", for example with an agent that reads what the others reported.

### Who decides is not a matter of this part

This part says how a question reaches the user, and never which decisions are the user's. The rule of the manual on writing instructions that "the agent decides by default" stays out of its manuals. The user said of it "I don't want that. That's the wrong split of the axes." Which crossroads are the user's is stated by the part whose work has them, as the agent manual of recursive planning does for plan work.

### Work the user is always there for

Setting up a project, setting up a user, upgrading a project and merging a family of clones run only because the user started them and waits. Their manuals say to ask in the chat, and name no tool of a harness.

### What stays out

The manuals of this part name no marker, no cursor and no Approach. They name the plan folders only as the place where what the user has to know is written. The manual of communication links the agent manual of recursive planning for what a question does to a plan. When a session looks at the questions is stated there as well, because drift comes first and only that manual knows about drift.

How a store of questions merges is one rule of the merge manual of recursive planning. Its only reader is an agent in a merge, so it stands where that reader already is. [questions.md](questions.md) decides the rule.

## Steps

- [x] The manuals of communication sit in the folder `communication/` of the engine's manuals, and name no marker.
- [x] `AGENTS.md` holds the section "Communication with the user", which sends a session to a manual of this part.
- [x] Every manual of work the user is always there for says to ask in the chat, and names no tool of a harness.

## Open threads

- The bar for what is worth raising to the user is undecided. One thing is settled: what cannot be turned into a question fails it. That is a floor and not the bar, as the user said "of course that's not the bar". The user also said "defining a clear bar is hard, because I don't know what I don't know." So the manuals state the floor and no bar, and what agents raise in practice is the material to find it from.
