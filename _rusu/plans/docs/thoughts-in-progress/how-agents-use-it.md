# How agents use scheduling

## What & why

The structure in [data-model.md](data-model.md) is of little use to an agent as it is. An agent that fills in its fields works out dates by itself, and a rule it misunderstood goes unnoticed until its date passes. This plan holds how agents use the structure, which is settled before anything is built on it. The user called this "the hard part".

## Approach

Agents reach the structure through MCP. An agent needs it in four moments.

- **The user says something.** The agent turns the words of the user into a rule or a fact.
- **An agent looks first.** It answers a question about the schedule, or it looks at the week of the user before it suggests a day.
- **An agent is woken up.** Its work is due, so it does the work and tells what came of it.
- **An agent comes back later.** It plans its own return, such as to see whether a landlord has answered. An agent cannot wait, so without this every follow-up depends on the user.

It has three actions, one for each part of the structure.

- **Ask** reads what is worked out, such as what is due, what is coming and what was missed.
- **Plan** makes, changes, pauses or ends a rule.
- **Tell** adds a fact, which is that something was done, skipped or moved, or that a signal happened.

These hold for every use.

- **An agent never works out the dates of a repetition.** It passes on the rule, and the structure gives the dates, because a language model is unreliable at counting dates.
- **Every change answers in plain words.** The answer says what the rule now is, when the next date is and what happens when it is missed. The agent reads it back to the user, so a misunderstanding shows at once.
- **An agent asks only when it makes a difference.** The rent is paid with one rent open is clear, and with two open the agent asks which one.
- **A deadline needs a start.** When the user names only a deadline, the agent suggests from when it shows and reads that back. Otherwise it shows on the last day.
- **An agent that picks up work says so first.** Another agent that starts the same work is refused until that claim runs out.
- **Work that fails stays open.** Without a fact that it was done, it is still owed. After three failed tries the question goes to the surface.

Whose idea a change was decides who may make it.

- **What the user says is done right away,** and read back.
- **An idea of an agent about the time of the user is a question on the surface.** So the schedule of the user never changes unseen.
- **An agent plans its own work by itself,** and always with an end, so it never goes on forever. When the user names no end, it looks three times at most and then asks the user.
- **Only the user says that something of the user is done.** An agent that sees proof, such as a receipt, asks whether to tick it off.

Many agents use one schedule at the same time.

- **There is a single schedule, and everything planned stands on it.** The user wants "a single calendar on which every scheduled thing is put". With one per project, no agent sees that a day is already taken.
- **Looking is free, and changes go in one after another.** Any number of agents look at once, and no agent reserves anything while it thinks.
- **A change that rests on an old look is refused.** When the days it touches changed since the agent looked, the agent hears what changed, looks again and chooses again. So two agents never take the same day without knowing it.
- **An agent never pushes the plan of another aside.** When something important finds its day taken, the agent asks the user on the surface.

### What each action takes and answers

- **Ask** takes one of three questions: what is due now, what stands between two dates, or everything about one schedule. The last one gives its rule, what happened and its next dates. Every answer says how far the calendar had come when it was read.
- **Plan** takes the work and its rule, or a schedule and what changes in it. A change counts from a date, and a pause and an end are changes too. It answers with the rule in plain words, the next three dates, what happens when one is missed, what else stands on those dates, and which dates the change takes away.
- **Tell** takes what it is about and what happened: done, skipped, moved to a new date, planned for a moment, started, failed, one more date, or a fact that was wrong. It answers with what that changed, such as the next date.

Plan and Tell also take how far the calendar had come when the agent looked, and which other schedules the change rests on. When one of those, or the time it takes up, changed since then, nothing is written, and the answer is what changed.

### The page

The design is the page at `/thoughts-in-progress/orchestration/scheduling/how-agents-use-it`, from `apps/docs/content/90-thoughts-in-progress/01-orchestration/01-scheduling/03-how-agents-use-it.md`. What the user says stands in ink, and what an agent says has a coral edge. The agent walks between the conversation and the line of time.

- **You say something.** The user wants a haircut every 6 weeks. The agent reads back 12 April, the user says that is too soon, and every 8 weeks gives 26 April.
- **An agent looks first.** The user asks when they can help Sam move. The agent finds Saturday free and plans it only after the user says yes.
- **An agent is woken up.** A backup is planned for every night. Monday is done. Tuesday fails three times and stays open, and the question comes to the surface.
- **An agent comes back later.** An agent waits for a landlord and looks again on Friday, Monday and Thursday at most. The answer is there on Monday, so Thursday falls away.
- **Many agents, one schedule.** Agents in `passport.md`, `shop/` and `move-abroad/` look at one week at once, and two of them want Saturday. The shop gets it. The agent in `move-abroad/` hears that Saturday was just taken, looks again and takes Sunday.
- **Whose idea was it.** Four cases each lead from what is said to who decides.

## Steps

- [x] Settle the moments and who may do what.
- [x] Build the page.
- [x] The user reviews the figures of the moments and of whose idea it was.
- [x] The user reviews the figure of many agents.
- [x] Design what each action takes and answers.

## Open threads

No open threads yet.
