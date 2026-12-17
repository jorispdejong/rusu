# Calendar

## What & why

Much of what a user does happens at some time, once or again and again. The user called this "a core part of the orchestrator", which "requires some care, because it comes in so many different flavours". Something is done before a deadline or after a reminder. It repeats daily, weekly, monthly, yearly or in a combination, such as every day for 2 weeks every 6 months. Its dates can also be unknown beforehand. An event that happens once, at a moment in the future, is scheduled too.

This plan holds the calendar in full. The user renamed it from "Scheduling" to "Calendar". It is a part of Orchestration, which is held by [orchestration.md](orchestration.md).

## Approach

The design is the page at `/ideas/orchestration/calendar`, from `apps/docs/content/90-ideas/01-orchestration/01-calendar.md`. The page says of itself that nothing of it is built. The user wants the design visualized and not written as text, so its figures carry it and its prose is at most a line under a heading. The page shows the idea as a whole.

This holds for the design.

- **Planning something in a one-off or a project differs from planning the agents that work in orchestration.** The second needs something that starts an agent, and the first might not.
- **The calendar is one underlying data structure, and everything else hooks onto it.** It is modular, and it is exposed to the user and to agents alike. It holds nothing more and nothing less than it needs, with no redundancy and a single source of truth for each fact. It is held by [data-model.md](data-model.md). A UI or anything else is connected once the structure is complete. The user called it "a kind of Google Calendar, but with some variations".
- **Agents reach it through MCP, and how they use it is designed before anything is built on it.** It is held by [how-agents-use-it.md](how-agents-use-it.md).
- **There is one calendar for everything,** for the user and for every agent in every project and one-off. Agents and the user share the understanding that everything goes in it, so nobody keeps a list of their own.
- **The calendar stands on the data model, which is kept in a database.** The database is Supabase, and it runs on the machine of the user "for now". So the calendar of the user stays on that machine, and nothing reads it while the machine sleeps. A database also makes changes go in one after another, as [how-agents-use-it.md](how-agents-use-it.md) asks.
- **The calendar holds only reminders and events.** A reminder is a moment, and an event blocks time. Both come once or on a schedule.
- **The calendar knows when, and nothing after that moment.** A reminder for the user that comes due becomes an item in [your-turn.md](your-turn.md), which holds it until it is done. Any other reminder is done by an agent, which puts it in Your turn when it cannot. The to-do itself and its details stand in its project or one-off.
- **"Picked up" moves the responsibility from the calendar to Your turn.** It tells other agents that the user has been notified. It holds for a reminder and for an event alike. From then on the item stays in Your turn until the user has acted on it, and the calendar has nothing more to do with it.
- **An entry is marked as picked up at the very end.** An agent first puts the item in Your turn, and then marks the entry. When it stops in between, the entry is still due and another agent puts the same item there again. The user sees that as "not bad", and the odds of it as very small, so nothing is built against it.
- **Work of an agent goes the same way.** The agent does the work first and then marks the reminder, so work that stopped halfway is still due. It needs no item of its own. The program that starts the agents gives each job to one agent at a time.
- **Of an entry on a schedule, only the time that came due is picked up.** The next time comes due by itself, also when the item of the last one is still open.
- **An entry always arrives.** One that came due while the machine slept is picked up when the machine wakes.
- **What the user writes with "Done" is worked out by an agent.** "Thursday 14:00" becomes an event in the calendar, and the outcome goes into the project. The item leaves Your turn the moment the user presses "Done", because it is no longer the turn of the user. It comes back with a question when the agent cannot work it out.
- **Everything is for an agent, unless only the user can do it.** The user said that the calendar "is not only for me, but also for my agents". An agent picks up every entry and works it if it can, such as "Check database health after upgrade". What is marked as for the user goes straight to Your turn, so no agent spends work on it.
- **The user sees and changes it on the surface.** The surface shows the same calendar, and what the user changes goes into it. The surface is held by [the-surface.md](the-surface.md).
- **Separate agents remind the user.** They run at set times, such as every morning or every few hours, read the calendar and bring what matters to the surface. The surface does not bring a due to-do to the user by itself.
- **A to-do that is due stands in the part of the surface that says what needs the user.** An example is "book dentist appointment". The user said "That is notification enough".
- **Nothing sends a notification to the phone of the user.** It would have to come from the machine of the user, and the phone would likely block it.
- **An event takes time, and every agent sees it.** An example is "Dentist appointment 14:00-15:00". Agents of every project see it in full, because the user said "No need to cut them off from the information".
- **The calendar is our own and not Google Calendar.** It takes the shape of events and repetition from Google Calendar. The official way in for agents refuses no change that rests on an old look and cannot change a repetition from a day on. Google has no to-do for an agent. No other calendar is connected, because the user has none.
- **One small program on the machine of the user starts the agents whose work is due.** It is no agent. It gives each job to one agent, so two never do the same one.
- **The calendar only points to the work.** Whoever drops the work also ends its reminder. A reminder that comes due for work that is gone does no harm, because the agent that picks it up sees that in the project.

The figures of the page are these, in its order.

- **One calendar.** The calendar is first the data model in a database, and then the same data as the year 2027. March opens up into a month, and the week of 8 to 14 March opens up out of that. A row at the top keeps the way that was taken. In the week stands a reminder that comes once, then one that comes every day and is for an agent, and then two events. A reminder is a dot at one moment, in ink for the user and in coral for an agent. An event is a block that fills its time.
- **From reminder to done.** The reminder to book the dentist comes due on Tuesday. An agent puts it in Your turn and the calendar marks it as picked up, so another agent finds nothing due. The user presses "Done" and writes "Thu 14:00". An agent puts the appointment in the calendar as an event, and nothing needs the user any more.

## Steps

- [x] Design how agents use it, held by [how-agents-use-it.md](how-agents-use-it.md).
- [x] Draw the idea as a whole on the page.
- [~] The user reviews the figures. The figure of one calendar is redrawn.
- [x] Choose the database and where it runs.
- [x] Define the problem, held by [problem.md](problem.md).
- [x] Settle the boundary between the calendar and the to-dos on the surface.
- [x] The user reviews the figure from reminder to done.
- [x] Derive a lean data model from that definition, held by [data-model.md](data-model.md).
- [x] Break down everything a user may say, held by [examples.md](examples.md).
- [ ] Build it.

## Open threads

- Whether "picked up" is the right idea. The user is "not really sure" about it and keeps it as it is for now. An event needs no handover, because [briefing.md](briefing.md) only reads the calendar. A reminder that became an item has an item that links to it, so that link says the same as the mark. Only work that an agent did itself would still need one.
- Whether the calendar stands beside the surface or is one of its parts.
