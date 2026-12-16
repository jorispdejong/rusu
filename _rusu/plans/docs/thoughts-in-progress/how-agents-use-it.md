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

- **An agent never works out a date.** It passes on the rule, and the structure gives the dates, because a language model is unreliable at counting dates.
- **Every change answers in plain words.** The answer says what the rule now is, when the next date is and what happens when it is missed. The agent reads it back to the user, so a misunderstanding shows at once.
- **An agent asks only when it makes a difference.** The rent is paid with one rent open is clear, and with two open the agent asks which one.
- **Work that fails stays open.** Without a fact that it was done, it is still owed. After a few failed tries the question goes to the surface.

Whose idea a change was decides who may make it.

- **What the user says is done right away,** and read back.
- **An idea of an agent about the time of the user is a question on the surface.** So the schedule of the user never changes unseen.
- **An agent plans its own work by itself,** and always with an end, so it never goes on forever.
- **Only the user says that something of the user is done.** An agent that sees proof, such as a receipt, asks whether to tick it off.

### The page

The design is the page at `/thoughts-in-progress/orchestration/scheduling/how-agents-use-it`, from `apps/docs/content/90-thoughts-in-progress/01-orchestration/01-scheduling/02-how-agents-use-it.md`. What the user says stands in ink, and what an agent says has a coral edge. The agent walks between the conversation and the line of time.

- **You say something.** The user wants a haircut every 6 weeks. The agent reads back 12 April, the user says that is too soon, and every 8 weeks gives 26 April.
- **An agent looks first.** The user asks when they can help Sam move. The agent finds Saturday free and plans it only after the user says yes.
- **An agent is woken up.** A backup is planned for every night. Monday is done. Tuesday fails three times and stays open, and the question comes to the surface.
- **An agent comes back later.** An agent waits for a landlord and looks again on Friday, Monday and Thursday at most. The answer is there on Monday, so Thursday falls away.
- **Whose idea was it.** Four cases each lead from what is said to who decides.

## Steps

- [x] Settle the moments and who may do what.
- [x] Build the page.
- [ ] The user reviews the figures.
- [ ] Design what each action takes and answers.

## Open threads

- How many tries an agent gets before the question goes to the surface.
- What keeps two agents from doing the same due work at once, and how work that never comes back is noticed. The structure holds no fact for work that has started.
- Which end an agent gives its own follow-ups when the user names none.
- Whether an agent in a project sees the whole schedule of the user or only what belongs to its project.
