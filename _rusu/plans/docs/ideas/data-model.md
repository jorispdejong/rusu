# The data model of the calendar

## What & why

The surface and the agents read and write one calendar. This plan holds the structure it is kept in. It follows from the set in [problem.md](problem.md) and holds nothing that the set does not ask for.

## Approach

Two things are stored: an entry, and one time of an entry when something happened with it. Everything else is worked out. The shape of an entry and of its repetition is that of an event in Google Calendar.

### Entry

- `what`: its name. A last day stands in it, such as "renew the passport, by 1 May". The agent that picks up the reminder makes it the deadline of the item, as [your-turn.md](your-turn.md) says.
- `for`: the user, the agents or nobody. What is for nobody is only good to know and blocks no time. A reminder is never for nobody.
- `starts`: a date, or a date with a time and its time zone. A reminder without a time is due from the start of that day.
- `ends`: only an event has it. It has a time zone of its own, because a flight ends in another one. With it, the entry is an event and blocks time when it is for the user. Without it, it is a reminder.
- `repeats`: a repetition in the syntax of iCalendar (RRULE), with its last day when it has one.
- `about`: the project or the one-off in which the to-do and its details stand. What no field holds stands there too, such as that the next haircut comes 6 weeks after the last.

### One time of an entry

It is written only when something happened with that time. Every other time follows from the entry.

- `entry` and `time`: which entry, and the time the entry gave. An entry that does not repeat has one time.
- `moved`: the new time, and the new end of an event.
- `cancelled`: this time does not happen.
- `picked up`: the moment at which a reminder was dealt with: it stands in Your turn, or an agent has done the work. Only a reminder has it.

### What holds for both

- **A change from a day on ends the entry and starts a new one.** The old one gets a last day, so what it gave before stays as it was.
- **A reminder is due when its time has come and it is neither picked up nor cancelled.** So one that came due while the machine slept is still found.
- **The times of one entry that are due together are picked up together,** as one. So three nights without a check of the orders give one check.
- **A last day, a delay or a wait is no field.** An agent handles those and puts in a plain reminder, as [problem.md](problem.md) says.
- **The calendar never knows whether something is done.** That is known where the item is, as [calendar.md](calendar.md) says.

### The four questions

- **What is due, and for whom?** The reminders that are due, by `for`.
- **When is the user busy?** The events for the user, without the times that are cancelled.
- **What is coming up?** The times of every entry between two dates.
- **What happened?** The times that are written down, and the events that are over.

### How it is checked

Every cell of both tables in [problem.md](problem.md) and every example in [examples.md](examples.md) is reasoned through against the two structures, and each can be written. No code has run on it.

### The page

The design is the page at `/ideas/orchestration/calendar/the-data-model`, from `apps/docs/content/90-ideas/01-orchestration/01-calendar/02-the-data-model.md`.

- **One entry.** Three cards hold the same six fields: a reminder for the dentist, the appointment as an event, and a check of the orders every day.
- **Who it is for.** Booking the dentist goes to Your turn. Checking the database is picked up by one agent. A birthday is only good to know.
- **One time of it.** The orders are checked every day. Two days are picked up, one is moved and one is cancelled, and only those four are written down.
- **The whole model.** An entry and one time of it stand as cards with their fields. The four questions stand in a dashed card, because their answers are not stored.

## Steps

- [x] Derive the structure from the set.
- [x] Build the page.
- [x] The user reviews the structure.

## Open threads

No open threads yet.
