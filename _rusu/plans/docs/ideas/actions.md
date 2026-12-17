# Actions

## What & why

Some things an agent cannot do, such as signing a contract, and some it should not do, such as paying. They wait in as many places as there are projects. The user asks one question of all of them: what do I have to do? This plan holds the part of the surface that answers it. The surface as a whole is held by [the-surface.md](the-surface.md).

## Approach

The design is the page at `/ideas/orchestration/the-surface/actions`, from `apps/docs/content/90-ideas/01-orchestration/01-the-surface/03-actions.md`. The page says of itself that nothing of it is built.

Actions is one list, from every project and one-off. What needs only the input of the user is a question, held by [questions.md](questions.md). The two differ in who acts next: the user does an action, and an agent goes on with the answer to a question. The user said that everything else is "just versions of them". Both go into the [queue](queue.md) once the user answered, and both are stored as [the-surface.md](the-surface.md) says.

- **An action is what an agent cannot or should not do.**
- **An action names the project or the one-off it comes from.** Any project has actions, from software as much as from a move abroad.
- **An action has three slots,** for its background, files and attachments, as [the-surface.md](the-surface.md) says.
- **An action can come from a reminder in the calendar.** It then stays here until the user has done it, as [calendar.md](calendar.md) says.
- **An action can have a deadline.** It is optional. The calendar has no field for it: an agent reads it from the reminder, such as "by 1 May", and puts it on the action. Of a reminder that repeats, each action gets its own.
- **An action stays after its deadline.** Nothing removes it on its own. What stands here is the responsibility of the user, and so is a deadline that is missed.
- **The user presses "Done" and can write what came of it,** such as the time of an appointment. The action then goes into the queue, where an agent works out what was written.
- **Later, dropping and handing back have no button.** The user says it in the field and an agent works it out. "Ask me again on Monday" becomes a reminder in the calendar, so an action needs no date of its own to come back. A button is added once the user finds they write the same thing again and again.

These are the figures, in the order of the page.

- **Only you can do it.** Three actions stand as cards, each with "Done" and a field: one an agent cannot do, one it should not do and one that needs the user to go somewhere.
- **In your own words.** The user says four things of one action, and each becomes something else: it ends and an event is planned, it comes back on Monday, an agent works first, or it is dropped.

## Steps

- [x] Work out how the user answers an action.
- [x] Build the page with its figures.
- [x] The user reviews the page.

## Open threads

- In which order the actions stand. The proposal is the nearest deadline first, and then the oldest.
