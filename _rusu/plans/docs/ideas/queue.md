# Queue

## What & why

An answer of the user is worth nothing until an agent goes on with it. Without a place for it, nobody sees what waits for an agent, what an agent works on and what was forgotten. This plan holds the part of the surface that answers what waits for an agent. The surface as a whole is held by [the-surface.md](the-surface.md).

## Approach

The design is the page at `/ideas/orchestration/the-surface/queue`, from `apps/docs/content/90-ideas/01-orchestration/01-the-surface/05-queue.md`. The page says of itself that nothing of it is built.

The user described the queue as "the queue in which both answered questions and actions are pushed for an agent to pick up". Actions and Questions hold what waits for the user, and the queue holds what waits for an agent. So everything that goes back and forth stands in one of the three, and never in two. How that follows from what is stored is held by [the-surface.md](the-surface.md).

- **Every answer goes into the queue,** from [actions.md](actions.md) and from [questions.md](questions.md), also one that only says "Done" or asks for the background. An agent works out what it means for the project.
- **The user starts something new with a "New" button in the queue.** The user said that it is "a thought that should be picked up by an agent to go back into the system". The user never has to say which project it belongs to, because orchestration finds the place.
- **A new thought is neither an action nor a question.** It becomes one only when an agent comes back with something for the user.
- **What an agent picked up stays in the queue while the agent works on it,** and shows which agent that is. So two agents never take the same thing, and work that never came back stays visible.
- **What stands in the queue carries everything a cold agent needs to go on.** What that is stands in [the-surface.md](the-surface.md).
- **It leaves the queue in one of two ways.** It is settled, and what came of it stands in its project. Or it comes back to the user as an action or a question, which can differ from what it was before.
- **The queue holds only what the user said.** Work that is due by itself stands in the calendar, as [calendar.md](calendar.md) says, so nothing is kept in two places.

These are the figures, in the order of the page.

- **Back and forth.** The user answers an action and a question, and both go into the queue. Two agents pick them up there. The question is settled and gone, and the action comes back to the user with three offers.
- **An agent starts cold.** The answer of the user stands in the queue with the conversation, a plan and an attachment. A new agent reads all of it and then the Rusu of the project, and it writes the outcome into the plan.
- **You start something new.** The user presses "New" and asks whether to switch databases. An agent picks it up and works it out in the shop. It comes back as a question with a recommended answer, the answer goes into the queue, and the agent settles the plan.

## Steps

- [x] Build the page with its figures.
- [x] The user reviews the page.
- [ ] The user reviews the figure of an agent that starts cold.

## Open threads

- In which order agents pick up what waits. The proposal is the oldest first, and several at once when they belong to different projects.
- When something an agent picked up counts as left behind, so another agent can take it.
- Whether the user can still change or take back what stands in the queue.
