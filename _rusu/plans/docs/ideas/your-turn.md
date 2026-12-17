# Your Turn

## What & why

What needs the user waits in as many places as there are projects. The user asks one question of all of it: what needs me? This plan holds the part of the surface that answers it. The surface as a whole is held by [the-surface.md](the-surface.md).

## Approach

The design is the page at `/ideas/orchestration/the-surface/your-turn`, from `apps/docs/content/90-ideas/01-orchestration/02-the-surface/02-your-turn.md`. The page says of itself that nothing of it is built.

Your turn is one list with every item on which it is the turn of the user, from every project and one-off. An item leaves the list when it is no longer the turn of the user, and returns when it is again.

- **An item is a representation of what happens inside orchestration.** It is handled inside the app, in `surface/`. The user expects items to get a data model, stand in a database and be managed through an MCP server or something like it.
- **An item asks the user to decide, to do or to look.** A decision is a question with a recommended answer. Something to do is what only the user can do. Something to look at is a design, research or finished work.
- **Only what the user has to act on stands here.** What the user should only know stands in the briefing, held by [briefing.md](briefing.md).
- **An item names the project or the one-off it comes from.**
- **Items are stored in a database and kept after they are done,** so the user can look back. An item links to the calendar entry it came from. What is stored is proposed in [briefing.md](briefing.md).
- **An item can come from a reminder or an event in the calendar.** It then stays here until the user has acted on it, as [calendar.md](calendar.md) says.
- **An item can have a deadline.** It is optional. The calendar has no field for it: an agent reads it from the reminder, such as "by 1 May", and puts it on the item. Of a reminder that repeats, each item gets its own.
- **An item stays after its deadline.** Nothing removes it on its own. What stands in Your turn is the responsibility of the user, and so is a deadline that is missed.
- **The user presses "Done" and can write what came of it,** such as the time of an appointment. The item is then no longer the turn of the user, and an agent works out what was written.
- **The user starts something new with a "New" button.** It makes an item with the first turn by the user, and orchestration takes the next turn. A separate box for a thought is no part of the surface, because the user sees it as treating a symptom of a surface that is not clear enough.

These are the figures, in the order of the page.

- **One list, from everywhere.** The shop, the move abroad and the one-offs each have an item for the user, and the items come together in one list. The user decides on one. The answer goes into the shop and the item leaves the list.
- **You start something new.** The user presses "New" and asks whether to switch databases. The item goes to orchestration, and an agent works it out in the shop. It comes back with a recommended answer, and the answer of the user settles the plan.

## Steps

- [x] Build the page with its figures.
- [ ] The user reviews the figures.
- [ ] Design the data model of an item.

## Open threads

- What an item holds of a question that stands in a project, so the item and the question never disagree.
- How a question reaches the surface when an agent that orchestration did not start raises it.
- What the user can do with an item beside answering it, such as postponing it, asking for more, handing it back or dropping it.
- Whether finished work asks for the approval of the user only when the user wanted to see it or it cannot be undone, and otherwise only stands in the ledger.
- In which order the items stand.
