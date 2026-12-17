# Orchestration

## What & why

Orchestration is one layer on top of several projects, through which a user reaches all of them. It is no part of Rusu. The user designs it by seeing it drawn, and the docs of Rusu hold the kit that draws. This plan holds what the drawings show.

The design itself is held by a project of its own, `headquarters`, on the machine of the maintainer. Orchestration is one layer of that project. The drawings call its folder `orchestration/`.

## Approach

The pages are under `/ideas/orchestration`, from `apps/docs/content/90-ideas/01-orchestration.md` and the folder beside it. A page says of itself that nothing of the design is built. The figures hide their narrated line. What holds for every design is held by the [README](README.md) of this folder.

**The project `headquarters` decides what the design is, and a figure follows it.** So a change to what a figure means starts there. A contributor without that project leaves the meaning of a figure as it is.

The figures share one cast: the projects `shop/` and `move-abroad/`, and one-offs such as a passport and an idea for a booking app. The figures of each page are listed in its order.

### Orchestration

The page tells one story, from many things in a life to one place where the user looks.

- **One assistant for everything in your life.** Small tasks, bigger plans and big projects stand side by side, with orchestration on top of all of them. The user asks for a shop and a new project is set up, and orchestration reminds the user of the dentist. Projects are only a part of what the assistant does, so this figure never shows projects alone. The user sees it as the place "through which I communicate to all my agents that handle small tasks and big projects".
- **One folder holds it all.** `orchestration/` stands in `Development/` beside the projects. An agent walks through `_rusu/`, `projects/`, `one-offs/` and `surface/`, and each small file in `projects/` leads to its project.
- **Every thought finds its place.** The user has three thoughts. One goes to the shop, one becomes a decided one-off, and one an undecided one-off.
- **Agents do the work.** Orchestration starts an agent in the shop. Its question goes to the surface with a recommendation, and the answer of the user goes into the plan.
- **Only what needs you reaches you.** The to-dos only the user can do rise to the surface. The outcome of one goes back into its project.
- **A one-off becomes a project.** The user presses one button. The idea gets a project beside the others, and its file goes along as the first plan.

### The surface

The page at `/the-surface` shows how the user reaches the surface away from the machine, and leads to the pages of its parts. What the surface does within orchestration is drawn on the page above it.

- **Your machine, within reach.** The surface runs on the machine, inside `orchestration/`. Tailscale puts the machine and the phone in one network, and the phone opens the surface. The way of anyone else ends at a wall.
- **You answer from anywhere.** An agent in `move-abroad/` has a question. It goes onto the surface and shows on the phone. The user answers there, the answer goes into the plan, and the question leaves the surface and the phone.
- **One conversation, three lists.** The two tables stand as cards. In which list a conversation stands follows from them, in a dashed card.

### Calendar

The user wants the design of the calendar visualized and not written as text. So the figures carry its pages, and the prose is at most a line under a heading. The page at `/the-surface/calendar` shows the idea as a whole.

- **One calendar.** The calendar is first the data model in a database, and then the same data as the year 2027. March opens up into a month, and the week of 8 to 14 March opens up out of that. A row at the top keeps the way that was taken. In the week stands a reminder that comes once, then one that comes every day and is for an agent, and then two events. A reminder is a dot at one moment, in ink for the user and in coral for an agent. An event is a block that fills its time.
- **From reminder to done.** The reminder to book the dentist comes due on Tuesday. An agent puts it in Actions, so another agent finds nothing due. The user presses "Done" and writes "Thu 14:00". An agent puts the appointment in the calendar as an event, and nothing needs the user any more.

### The examples of the calendar

The page at `/the-surface/calendar/examples` has a figure for what comes once, what repeats, what needs an agent in between, and what changes. Each has a choice of examples.

In every figure the sentence of the user stands on the left, and the entries it becomes stand on the right. The user or an agent on a card says who the entry is for, and a card without either is an event that blocks nothing. A line in coral between two cards says that an agent makes the second out of the first. A dashed card is something that is not in the calendar, or no longer.

### The data model of the calendar

- **Four kinds of entry.** Four cards hold the same fields: a reminder, a reminder for the user, an event to know about and an event for the user.
- **Who it is for.** An agent checks the orders. An agent cannot cancel the gym, because that needs a signature, so it passes it on to Actions. The passport is for the user and goes straight there.
- **How it repeats.** Four repetitions each stand on a line with their next three dates: every 2 weeks, the last Friday of the month, the last day of the month, and one that ends.
- **One time of it.** The orders are checked every day. Two days are done, one is moved and one is cancelled, and only those four are written down.
- **A change from a day on.** The rent is due on the 1st, and from June on the 5th. The old entry ends in May and a new one starts in June.
- **The whole model.** The two tables stand as cards with their fields. The four questions stand in a dashed card, because their answers are not stored.

### How agents use the calendar

What the user says stands in ink, and what an agent says has a coral edge. The agent walks between what it works on and the line of time.

- **Ask, plan, done.** Ask, Plan and Done stand as cards with what each can take.
- **You say something.** The user wants a haircut every 6 weeks. The agent plans one reminder and reads back 12 April. The user says that is too soon, and every 8 weeks gives 26 April.
- **An agent looks first.** The user asks when they can help Sam move. The agent finds Saturday free and plans it only after the user says yes.
- **Two agents want the same time.** Agents in `passport.md`, `shop/` and `move-abroad/` look at one week at once, and two of them want Saturday at 10:00. The shop gets it. The agent in `move-abroad/` is refused, looks again and takes Sunday.
- **A reminder is due.** A backup is due every night. On Monday an agent makes it and marks Monday as done. On Tuesday it stops halfway, so Tuesday is still due. Another agent finds the disk full, asks the user, so Tuesday is no longer due.
- **An agent comes back later.** An agent waits for a landlord and plans a reminder for Friday. Without an answer on Friday it plans Monday. The answer is there on Monday, so it plans nothing more.
- **Whose idea was it.** Three cases each lead from what is said to who decides.

### Briefing

The page stands between the calendar a briefing reads and the actions it warns of.

- **A briefing tells, an action stays.** The briefing and Actions stand side by side on three days. The briefing is new each day. The user presses "Done" on the movers, so that action leaves, and the passport stays.
- **Linked to your calendar.** Three lines from three days each link to the one entry of the dentist.
- **What is stored.** A line of a briefing, and an action or a question, stand as cards with their fields, and both link to the calendar between them.

### Actions

- **Only you can do it.** Three actions stand as cards, each with "Done" and a field: one an agent cannot do, one it should not do and one that needs the user to go somewhere.
- **In your own words.** The user says four things of one action, and each becomes something else: it ends and an event is planned, it comes back on Monday, an agent works first, or it is dropped.

### Questions

- **From every project.** The shop, the move abroad and the one-offs each have a question, and the questions come together in one list. The user answers one. The question leaves the list, and an agent brings the answer into the shop.
- **What a question brings.** Three questions stand as cards: one with answers to choose from, one without them, and one that brings a plan to look at.
- **Background, files and attachments.** A question shows its three slots: a plan, a screenshot of an email, and an empty background with a button. The user presses it, and an agent writes the background.

### Queue

- **Back and forth.** The user answers an action and a question, and both go into the queue. Two agents pick them up there. The question is settled and gone, and the action comes back to the user with three offers.
- **An agent starts cold.** The answer of the user stands in the queue with the conversation, a plan and an attachment. A new agent reads all of it and then the Rusu of the project, and it writes the outcome into the plan.
- **You start something new.** The user presses "New" and asks whether to switch databases. An agent picks it up and works it out in the shop. It comes back as a question with a recommended answer, the answer goes into the queue, and the agent settles the plan.

### Ledger

Both figures set two projects against the days from Monday to Friday, with a mint line for until when the ledger was checked.

- **One entry for each day.** An agent goes from day to day. The move abroad has no entry on Wednesday and Thursday, which shows as a gap.
- **Catching up.** The machine sleeps from Tuesday to Thursday. The next run starts at Tuesday and takes each day on its own.

## Steps

- [x] Build the pages with their figures.
- [ ] The user reviews the figures of Orchestration, The surface and Ledger.
- [ ] The user reviews the redrawn figure of one calendar.
- [ ] The user reviews the figure of an agent that starts cold, in Queue.

## Open threads

No open threads yet.
