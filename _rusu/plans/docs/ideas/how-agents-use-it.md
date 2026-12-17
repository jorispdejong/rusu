# How agents use the calendar

## What & why

The structure in [data-model.md](data-model.md) is of little use to an agent as it is. An agent that fills in its fields works out dates by itself, and a repetition it misunderstood goes unnoticed until its date passes. This plan holds how agents use the structure, which is settled before anything is built on it. The user called this "the hard part".

## Approach

Agents reach the structure through MCP, with three calls.

- **Ask** reads, and changes nothing. It takes one of three questions: what is due now, what stands between two dates, or everything about one project or one-off.
- **Plan** changes what is in the calendar. It puts in a new entry, moves or cancels one time, changes an entry from a day on, or ends it. It answers with the next three dates and with what else stands on them.
- **Done** marks a reminder or an event whose work the agent did by itself. It takes the entry and the moment at which the agent read it. What the agent passes on to the user needs no mark, because the action or the question links to the entry.

These hold for every use.

- **An agent never works out a date.** It passes on the repetition, or a time from now such as "in 6 weeks", and the calendar gives the date, because a language model is unreliable at counting dates.
- **The agent reads the next date back to the user,** so a misunderstanding shows at once.
- **Done is always the last step.** What stopped halfway is still due, as [calendar.md](calendar.md) says.
- **An agent tries everything that is not for the user.** A reminder for the user it puts in Actions at once.
- **An agent sets an entry to the user only when it is certain that no agent can do it,** or when the user asks to be reminded. An event that takes time of the user is always for the user, and the agent reads back that it blocks the time.
- **An agent that cannot do its work puts that in Actions, or in Questions when input helps it.** It links to the reminder, so the reminder does not come back while the user decides.
- **An agent plans one reminder at a time when the next one depends on the last.** When a landlord has not answered, the agent that looks plans the next look. After three looks it asks the user, and how often it looked stands in the project.

Whose idea a change was decides who may make it.

- **What the user says is done right away,** and read back.
- **An idea of an agent about the time of the user is a question.** So the calendar of the user never changes unseen.
- **An agent plans its own work by itself.**

Many agents use one calendar at the same time.

- **There is a single calendar, and everything planned stands on it.** The user wants "a single calendar on which every scheduled thing is put". With one per project, no agent sees that a day is already taken.
- **Looking is free, and changes go in one after another.** Any number of agents look at once, and no agent reserves anything while it thinks.
- **The calendar refuses a time of the user that is taken,** and says by what. The agent looks again and chooses again. It need not know what changed since it looked, because only a taken time matters.
- **An agent never pushes the plan of another aside.** When something important finds its time taken, the agent asks the user.

### The page

The design is the page at `/ideas/orchestration/the-surface/calendar/how-agents-use-it`, from `apps/docs/content/90-ideas/01-orchestration/01-the-surface/01-calendar/03-how-agents-use-it.md`. What the user says stands in ink, and what an agent says has a coral edge. The agent walks between what it works on and the line of time.

- **Ask, plan, done.** Ask, Plan and Done stand as cards with what each can take.
- **You say something.** The user wants a haircut every 6 weeks. The agent plans one reminder and reads back 12 April. The user says that is too soon, and every 8 weeks gives 26 April.
- **An agent looks first.** The user asks when they can help Sam move. The agent finds Saturday free and plans it only after the user says yes.
- **Two agents want the same time.** Agents in `passport.md`, `shop/` and `move-abroad/` look at one week at once, and two of them want Saturday at 10:00. The shop gets it. The agent in `move-abroad/` is refused, looks again and takes Sunday.
- **A reminder is due.** A backup is due every night. On Monday an agent makes it and marks Monday as done. On Tuesday it stops halfway, so Tuesday is still due. Another agent finds the disk full, asks the user, so Tuesday is no longer due.
- **An agent comes back later.** An agent waits for a landlord and plans a reminder for Friday. Without an answer on Friday it plans Monday. The answer is there on Monday, so it plans nothing more.
- **Whose idea was it.** Three cases each lead from what is said to who decides.

## Steps

- [x] Settle the moments and who may do what.
- [x] Bring the calls and the page in line with the data model.
- [x] The user reviews the page.

## Open threads

No open threads yet.
