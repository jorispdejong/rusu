# Your Turn

## What & why

What needs the user waits in as many places as there are projects. The user asks one question of all of it: what needs me? This plan holds the part of the surface that answers it. The surface as a whole is held by [the-surface.md](the-surface.md).

## Approach

The design is the page at `/ideas/orchestration/the-surface/your-turn`, from `apps/docs/content/90-ideas/01-orchestration/02-the-surface/02-your-turn.md`. The page says of itself that nothing of it is built.

Your turn is one list with every item on which it is the turn of the user, from every project and one-off. An item leaves the list when it is no longer the turn of the user, and returns when it is again.

- **An item is a representation of what happens inside orchestration.** It is handled inside the app, in `surface/`. The user expects items to get a data model, stand in a database and be managed through an MCP server or something like it.
- **An item is of one of two kinds, do or ask.** Do is something the agent cannot or should not do, such as booking an advisor. Ask is for the input of the user. They differ in who acts next: the user does the first, and an agent goes on with the answer to the second.
- **Every other difference is what an ask brings along,** and no kind of its own. It can bring answers to choose from, something to look at, or neither. A permission, such as to send an email, is an ask that shows exactly what will happen. A question too big for one answer is an ask that goes back and forth.
- **Both kinds come from any project,** from software as much as from a move abroad.
- **An agent turns a problem into something to do or to ask** before it becomes an item. What waits on somebody else is no item.
- **Only what the user has to act on stands here.** What the user should only know stands in the briefing, held by [briefing.md](briefing.md).
- **An item names the project or the one-off it comes from.**
- **Items are stored in a database and kept after they are done,** so the user can look back. An item links to the calendar entry it came from. The tables stand under [What is stored](#what-is-stored).
- **An item can come from a reminder in the calendar.** It then stays here until the user has acted on it, as [calendar.md](calendar.md) says.
- **An item can have a deadline.** It is optional. The calendar has no field for it: an agent reads it from the reminder, such as "by 1 May", and puts it on the item. Of a reminder that repeats, each item gets its own.
- **An item stays after its deadline.** Nothing removes it on its own. What stands in Your turn is the responsibility of the user, and so is a deadline that is missed.
- **A button gives the usual answer, and a field takes anything else.** Something to do has "Done". An ask has a button for each answer it brings, with the recommended one first, and "Looks good" when it brings something to look at. An ask without answers has only the field. The item is then no longer the turn of the user, and an agent works out what was written, such as the time of an appointment.
- **Later, dropping an item and handing it back have no button.** The user says it in the field and an agent works it out. "Ask me again on Monday" becomes a reminder in the calendar, so an item needs no date of its own to come back. A button is added once the user finds they write the same thing again and again.
- **An item is kept as a conversation.** It goes back and forth, and each time the user or an agent says something is one turn of it.
- **The user starts something new with a "New" button.** It makes an item with the first turn by the user, and orchestration takes the next turn. A separate box for a thought is no part of the surface, because the user sees it as treating a symptom of a surface that is not clear enough.

### What is stored

This is a proposal. The tables stand in the database of the calendar and the briefing.

- **An item** holds what it is, whether it is do or ask, its project or one-off, the time of a calendar entry it came from if there is one, its deadline if it has one, and when it ended.
- **One turn of an item** holds which item, whether an agent or the user spoke, when, what was said, the answers to choose from if there are any, and what there is to look at if anything.
- **Whose turn it is follows from the last turn** and is not stored. An agent spoke last, so it is the turn of the user.
- **An item ends only once an agent has worked out the answer.** Until then it is the turn of orchestration, so an answer that is unclear comes back as a question.

### The page

These are the figures, in the order of the page.

- **One list, from everywhere.** The shop, the move abroad and the one-offs each have an item for the user, and the items come together in one list. The user answers one. The answer goes into the shop and the item leaves the list.
- **Do or ask.** Four items stand as cards: one to do, one that asks with answers to choose from, one that asks without them, and one that brings a plan to look at.
- **In your own words.** The user says four things of one item, and each becomes something else: the item ends and an event is planned, it comes back on Monday, an agent works first, or it is dropped.
- **You start something new.** The user presses "New" and asks whether to switch databases. The item goes to orchestration, and an agent works it out in the shop. It comes back with a recommended answer, and the answer of the user settles the plan.
- **What an item is made of.** The two tables stand as cards. What follows from them stands in a dashed card.

## Steps

- [x] Build the page with its figures.
- [ ] The user reviews the figures.
- [x] Work out an item, how the user answers it and what is stored.
- [ ] The user reviews how an item is answered and what is stored.

## Open threads

- What an item holds of a question that stands in a project, so the item and the question never disagree.
- How a question reaches the surface when an agent that orchestration did not start raises it.
- Whether finished work asks for the approval of the user only when the user wanted to see it or it cannot be undone, and otherwise only stands in the ledger.
- In which order the items stand. The proposal is the nearest deadline first, and then the oldest.
