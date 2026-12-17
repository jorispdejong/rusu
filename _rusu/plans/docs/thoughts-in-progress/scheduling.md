# Scheduling

## What & why

Much of what a user does happens at some time, once or again and again. The user called this "a core part of the orchestrator", which "requires some care, because it comes in so many different flavours". Something is done before a deadline or after a reminder. It repeats daily, weekly, monthly, yearly or in a combination, such as every day for 2 weeks every 6 months. Its dates can also be unknown beforehand. An event that happens once, at a moment in the future, is scheduled too.

This plan holds scheduling in full. It is a part of Orchestration, which is held by [orchestration.md](orchestration.md).

## Approach

The design is the page at `/thoughts-in-progress/orchestration/scheduling`, from `apps/docs/content/90-thoughts-in-progress/01-orchestration/01-scheduling.md`. The page says of itself that nothing of it is built. The user wants the design visualized and not written as text, so its figures carry it and its prose is at most a line under a heading. The page shows the idea as a whole. The forms that scheduling takes are held by [intuition.md](intuition.md).

This holds for the design.

- **Scheduling of something in a one-off or a project differs from scheduling of the agents that work in orchestration.** The second needs something that starts an agent, and the first might not.
- **Scheduling is one underlying data structure, and everything else hooks onto it.** It is modular, and it is exposed to the user and to agents alike. It holds nothing more and nothing less than scheduling needs, with no redundancy and a single source of truth for each fact. It is held by [data-model.md](data-model.md). A UI or anything else is connected once the structure is complete. The user called it "partly" a calendar, "but different".
- **Agents reach it through MCP, and how they use it is designed before anything is built on it.** It is held by [how-agents-use-it.md](how-agents-use-it.md). A calendar comes after that.

- **There is one calendar for everything,** for the user and for every agent in every project and one-off. Agents and the user share the understanding that everything goes in it, so nobody keeps a list of their own.
- **The calendar stands on the data model, which is kept in a database.** The database is Supabase, and it runs on the machine of the user "for now". So the calendar of the user stays on that machine, and nothing reads it while the machine sleeps. A database also makes changes go in one after another, as [how-agents-use-it.md](how-agents-use-it.md) asks.
- **An item is for the user or for the agents.** The user said that the calendar "is not only for me, but also for my agents". An example for agents is "Check database health after upgrade". Agents go through the calendar and pick those up.
- **The user sees and changes it on the surface.** The surface shows the same calendar, and what the user changes goes into it. The surface is held by [the-surface.md](the-surface.md).
- **Separate agents remind the user.** They run at set times, such as every morning or every few hours, read the calendar and bring what matters to the surface. The surface does not bring a due to-do to the user by itself.
- **A to-do that is due stands in the part of the surface that says what needs the user.** An example is "book dentist appointment". The user said "That is notification enough".
- **Nothing sends a notification to the phone of the user.** It would have to come from the machine of the user, and the phone would likely block it.
- **An event takes time, and every agent sees it.** An example is "Dentist appointment 14:00-15:00". Agents of every project see it in full, because the user said "No need to cut them off from the information".
- **No other calendar is connected.** The user has none.
- **One small program on the machine of the user starts the agents whose work is due.** It is no agent. It gives each job to one agent, so two never do the same one. That a job is under way or failed stands in the calendar as a fact. A job that never comes back counts as failed after a while, so another agent can take it.
- **The calendar only points to the work, and whoever finishes or removes the work tells the calendar.** A regular check finds what was forgotten, such as a to-do that is ticked off in its project and still open in the calendar.

The figures of the page are these, in its order.

- **One calendar.** The calendar stands on the data model in a database. Agents in `passport.md`, `shop/` and `move-abroad/` write in it and read from it. The surface shows it to the user. The user wants the flat on Wednesday, and the agent reads Wednesday too.
- **Who reminds you.** It is Thursday. One agent runs every morning and says that the passport is tomorrow. Another runs every few hours and says that the rent of Monday is still open. The user answers that it is paid, and that goes into the calendar.

## Steps

- [x] Settle the forms of scheduling, held by [intuition.md](intuition.md).
- [x] Design the data structure, held by [data-model.md](data-model.md).
- [~] Design how agents use it, held by [how-agents-use-it.md](how-agents-use-it.md).
- [x] Draw the idea as a whole on the page.
- [x] The user reviews the figures.
- [x] Choose the database and where it runs.
- [ ] Define the problem: what the calendar is asked, and the complete set of what it has to capture. The user doubts that the structure in [data-model.md](data-model.md) is lean, because it grew by repairing failed situations.
- [ ] Derive a lean data model from that definition.
- [ ] Build it.

## Open threads

No open threads yet.
