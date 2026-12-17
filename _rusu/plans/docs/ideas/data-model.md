# The data model of the calendar

## What & why

The surface and the agents read and write one calendar. This plan holds the structure it is kept in. It follows from the set in [problem.md](problem.md) and holds nothing that the set does not ask for.

## Approach

Two tables hold everything: an entry, and one time of an entry when something happened with it. Everything else is worked out. The shape of an entry and of its repetition is that of an event in Google Calendar.

### Entry

- `what`: its name. A last day stands in it, such as "renew the passport, by 1 May". The agent that brings the reminder to Actions makes it the deadline of the action, as [actions.md](actions.md) says.
- `for`: an agent, unless it is set to the user. An agent takes every entry and does it if it can. The user is set when it is certain that only the user can do it, so the agent does not try and passes it on to Actions.
- `starts`: a date and a time, as a clock in its time zone shows them. So a reminder at 8:00 stays at 8:00 when summer time begins.
- `ends`: the same, and only an event has it.
- `whole day`: the entry has no time. Such a reminder is due from the start of that day.
- `zone`: the time zone of `starts`. An `ends` in another zone has a zone of its own, because a flight ends elsewhere.
- `repeats`: a repetition in the syntax of iCalendar (RRULE), with its last day when it has one.
- `about`: the project or the one-off in which the to-do and its details stand. What no field holds stands there too, such as that the next haircut comes 6 weeks after the last.

`for` and `ends` make four kinds.

| | For an agent, the default | For the user |
|---|---|---|
| Without an end, a reminder | an agent does it, and passes it on to Actions or Questions when it cannot | goes straight to Actions |
| With an end, an event | blocks nothing, and an agent works it when there is something to do | blocks the time of the user, and the [briefing](briefing.md) tells of it |

What has to be done well before an event is a reminder of its own, such as the present for a birthday.

### One time of an entry

It is written only when something happened with that time. Every other time follows from the entry.

- `entry` and `time`: which entry, and the time the entry gave.
- `starts` and `ends`: the new ones, when this time is moved or lasts longer or shorter. A moved event keeps its length when only `starts` is given.
- `cancelled`: this time does not happen.
- `done`: the moment at which an agent had done the work by itself. What went to Actions or Questions has no mark here, because it links to this time of the entry.

### What holds for both

- **An entry that comes once is changed itself.** Only a time of a repetition is moved in the second table.
- **A change from a day on ends the entry and starts a new one.** The old one gets a last day, so what it gave before stays as it was, and what was still due stays due.
- **A time that is moved is due again.** It loses its `done`, and an action or a question counts only for the moment it was made for.
- **An entry is due when its time has come, and it is not done, not cancelled and has no action or question.** One that ended still counts. An event for the user is never due. One that came due while the machine slept is still found.
- **The times of one entry that are due together are handled together,** as one. So three nights without a check of the orders give one check, and an action stands for its own time and every earlier one that was due. Only the times that were due when the agent read them are marked, so one that came due during the work stays due.
- **Time of the user that is taken is refused.** The calendar checks this while it writes an event for the user, and writes go in one after another. So two agents that choose the same time at once never both get it. An agent that means to plan over something says so. An event that is not for the user is never refused.
- **A last day, a delay or a wait is no field.** An agent handles those and puts in a plain reminder, as [problem.md](problem.md) says.
- **The calendar never knows whether the user has done something.** That is known where the action is, as [calendar.md](calendar.md) says.

### The four questions

- **What is due, and for whom?** The entries that are due, by `for`.
- **When is the user busy?** The events for the user, without the times that are cancelled.
- **What is coming up?** The times of every entry between two dates.
- **What happened?** The times that are written down, and the events that are over.

### How it is checked

The two tables ran in Postgres, the database under Supabase, with a trial of the rules above. All 45 checks came out right. The trial marked what was passed on to the user in the calendar itself, and had no actions or questions that link to an entry, so that rule is not tried yet. The checks cover the examples of [examples.md](examples.md), summer time, a flight across time zones, a machine that slept for three nights, work that stopped halfway, and two agents that want the same time at once, 50 times in a row. Four faults that were put in on purpose were each caught. The trial is not kept, because it is no part of what is built.

The trial showed that a repetition on the 31st skips every month without one. "The last day of the month" is a repetition of its own. An agent sees the difference in the next dates that the calendar answers with.

### The page

The design is the page at `/ideas/orchestration/the-surface/calendar/the-data-model`, from `apps/docs/content/90-ideas/01-orchestration/01-the-surface/01-calendar/02-the-data-model.md`.

- **Four kinds of entry.** Four cards hold the same fields: a reminder, a reminder for the user, an event to know about and an event for the user.
- **Who it is for.** An agent checks the orders. An agent cannot cancel the gym, because that needs a signature, so it passes it on to Actions. The passport is for the user and goes straight there.
- **How it repeats.** Four repetitions each stand on a line with their next three dates: every 2 weeks, the last Friday of the month, the last day of the month, and one that ends.
- **One time of it.** The orders are checked every day. Two days are done, one is moved and one is cancelled, and only those four are written down.
- **A change from a day on.** The rent is due on the 1st, and from June on the 5th. The old entry ends in May and a new one starts in June.
- **The whole model.** The two tables stand as cards with their fields. The four questions stand in a dashed card, because their answers are not stored.

## Steps

- [x] Derive the structure from the set.
- [x] The user reviews the structure.
- [x] Work it out in full and run it on the examples.
- [x] Build the page.
- [x] The user reviews the page.
- [ ] Try the rule that an action or a question makes an entry no longer due, once the surface has its database.

## Open threads

No open threads yet.
