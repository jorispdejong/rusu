# Questions

## What & why

Agents in every project need input that only the user can give, and each asks in its own chat. The user asks one thing of all of them: what do agents need to hear from me? This plan holds the part of the surface that answers it. The surface as a whole is held by [the-surface.md](the-surface.md).

## Approach

The design is the page at `/ideas/orchestration/the-surface/questions`, from `apps/docs/content/90-ideas/01-orchestration/01-the-surface/04-questions.md`. The page says of itself that nothing of it is built.

Questions is one list, from every project and one-off. A question stands in it only while it is the turn of the user. What the user has to do is an action, held by [actions.md](actions.md), which also says how the two differ. Both go into the [queue](queue.md) once the user answered, and both are stored as [the-surface.md](the-surface.md) says.

- **A question names the project or the one-off it comes from.**
- **A question can be answered without opening anything.** It says in one line why it is asked, and its sources stand below it for when the user wants to know more. What a source is stands in [the-surface.md](the-surface.md).
- **Every difference between questions is what one brings along,** and no kind of its own. It can bring answers to choose from, something to look at, or neither. A permission, such as to send an email, is a question that shows exactly what will happen. One that is too big for one answer goes back and forth.
- **A button gives the usual answer, and a field takes anything else.** There is a button for each answer the question brings, with the recommended one first, and "Looks good" when it brings something to look at. A question without answers has only the field.
- **An agent turns a problem into an action or a question** before it reaches the user. What waits on somebody else is neither.
- **What the user starts does not begin here.** It begins in the [queue](queue.md), and it comes back as a question. A separate box for a thought is no part of the surface, because the user sees it as treating a symptom of a surface that is not clear enough.

These are the figures, in the order of the page.

- **From every project.** The shop, the move abroad and the one-offs each have a question, and the questions come together in one list. The user answers one. The question leaves the list, and an agent brings the answer into the shop.
- **What a question brings.** Three questions stand as cards: one with answers to choose from, one without them, and one that brings a plan to look at.
- **Open what it is based on.** A question says in one line why it is asked, and shows its sources below. The user opens an email as it came in and a plan as it is now.

## Steps

- [x] Work out how the user answers a question.
- [x] Build the page with its figures.
- [ ] The user reviews the figure of the sources.

## Open threads

- What is stored of a question that stands in a project, so the two never disagree.
- How a question reaches the surface when an agent that orchestration did not start raises it.
- Whether finished work asks for the approval of the user only when the user wanted to see it or it cannot be undone, and otherwise only stands in the ledger.
- In which order the questions stand. The proposal is the nearest deadline first, and then the oldest.
