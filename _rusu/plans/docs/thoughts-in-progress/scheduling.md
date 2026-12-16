# Scheduling

## What & why

Much of what a user does happens at some time, once or again and again. The user called this "a core part of the orchestrator", which "requires some care, because it comes in so many different flavours". Something is done before a deadline or after a reminder. It repeats daily, weekly, monthly, yearly or in a combination, such as every day for 2 weeks every 6 months. Its dates can also be unknown beforehand. An event that happens once, at a moment in the future, is scheduled too.

This plan holds scheduling in full. It is a part of Orchestration, which is held by [orchestration.md](orchestration.md).

## Approach

The design is the page at `/thoughts-in-progress/orchestration/scheduling`, from `apps/docs/content/90-thoughts-in-progress/01-orchestration/01-scheduling.md`. The page says of itself that nothing of it is built. The user wants the design visualized and not written as text, so its figures carry it and its prose is at most a line under a heading. Its figures show the forms of scheduling, which the user has settled.

This holds for the design.

- **Scheduling of something in a one-off or a project differs from scheduling of the agents that work in orchestration.** The second needs something that starts an agent, and the first might not.
- **Scheduling is one underlying data structure, and everything else hooks onto it.** It is modular, and it is exposed to the user and to agents alike. It holds nothing more and nothing less than scheduling needs, with no redundancy and a single source of truth for each fact. It is held by [data-model.md](data-model.md). Alarms, a UI or anything else is connected once the structure is complete. The user called it "partly" a calendar, "but different".
- **Agents reach it through MCP, and how they use it is designed before anything is built on it.** The user said "The hard part is to think through HOW we want the agents to use it". A calendar comes after that.

Every figure draws time as a line from left to right. What is scheduled is a dot on its line, in ink for the user and in coral for an agent. Each example has a line of its own, with its form as the title and the example under it. At rest a line marked "now" moves over all of them again and again, and a dot lights up in mint as it passes. The narrated line of every figure is hidden.

- **Six ways to know when.** The figure adds one form per step. Once is one dot at a set moment. By the calendar is a row of fixed dates. Since last time has an arc of 6 weeks from each time it was done. When something happens follows the moisture of soil, with a dot each time it is dry. When somebody says so has no dots until a list arrives. A number of times has three dots anywhere in each week.
- **When you are late.** The rent and a haircut are both done late. The next rent stays on its date, and the next haircut moves along.
- **One schedule inside another.** A round of medicated shampoo in March opens up into a second line of time, with a dot for each of 14 days. Then the whole round comes back after 6 months.
- **When it can be done.** A moment is a dot. A stretch of time that is open is a mint bar with a post at a set date. A reminder opens the time, a deadline closes it, and two dates do both.
- **When it is missed.** Three things each pass three times while nobody is there. The vitamins are skipped, the backup of an agent is made once, and every rent still counts.

## Steps

- [x] Build the page with figures that propose the forms of scheduling.
- [x] The user settles the forms of scheduling.
- [x] Design the data structure, held by [data-model.md](data-model.md).
- [~] Design how agents use it.
- [ ] Design where it stands and what keeps the schedule.

## Open threads

- Whether something that needs two conditions at once is drawn, such as a tax return that needs both its season and a statement.
- Whether the page shows when something that comes back ends, such as never, after a number of times or once something is reached.
- What an agent may change by itself, and what it has to ask the user first.
- How a rule an agent misunderstood is noticed before its date passes.
- Whether an agent schedules its own follow-ups, and what ends them.
- What happens when the work of an agent fails or never comes back.
- Whether the rule of something that comes back stands with its work, in its project or its one-off.
- Whether one alarm on the machine of the user reads all the dates, or something like OpenClaw starts the agents.
