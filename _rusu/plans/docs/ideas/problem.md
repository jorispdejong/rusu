# The problem the calendar solves

## What & why

A data model fits only when the problem it solves is defined. This plan holds what the calendar is for and the complete set of what it has to capture. The data model follows from it. The calendar as a whole is held by [calendar.md](calendar.md).

## Approach

The calendar makes sure that nothing that depends on time is forgotten, by the user or by agents, without anyone having to remember it. The user called it "merely a place in which we capture date times and schedules".

It answers four questions, and what helps to answer none of them does not belong in it.

1. What has to be done now, and by whom?
2. When is the user busy?
3. What is coming up?
4. What happened to what was planned?

**The calendar knows plain dates and simple repetition, and an agent handles what is unusual.** The agent looks at the unusual case, and puts a plain date in the calendar. That look is a to-do in the calendar too, so it is not forgotten.

### What stands in it

What something is and who it is for give four kinds.

- **A to-do for the user.**
- **A to-do for an agent.**
- **Something that takes time of the user.** An agent is never busy, because many run at the same time.
- **Something to know.** It asks nothing of anyone, and everyone sees it. Something that is for nobody is always of this kind.

### How its date is known

| | One date | Repeating | After something else | Not known yet |
|---|---|---|---|---|
| To-do for the user | renew the passport by 1 May | pay the rent on each 1st | return the keys a week after the move | put the bins out, once the list of dates is there |
| To-do for an agent | check the database on the day after the upgrade | make a backup each night | ask again 3 days after the mail to the landlord | compare energy contracts, once the new prices are out |
| Takes time of the user | dentist, 14:00 to 15:00 | yoga on Monday, 19:00 to 20:00 | physiotherapy, 2 weeks after the operation | parents' evening, once the school picks a day |
| To know | the shop is closed on Friday | the birthday of Sam | the guarantee ends 2 years after the purchase | the new passport arrives |

The last two columns need nothing of their own.

- **After something else** is a plain date as soon as the something has happened. Whoever handles that puts the date in.
- **Not known yet** is a to-do for an agent to look for the date. Something that has no date and needs none does not depend on time, so it stands in its project and not in the calendar.

### What can happen to it

| | Done or over | Missed | Moved | Cancelled | Changed from now on |
|---|---|---|---|---|---|
| To-do for the user | the user ticks off the rent | the rent is still owed, and the bins are too late | the passport is done on Saturday | the subscription is gone, so it need not be ended | the rent is due on the 5th |
| To-do for an agent | the backup is made | the machine slept, or the try failed | the check waits for a later upgrade | the upgrade is off | the backup is made each week |
| Takes time of the user | it is over by itself | the user did not go, which may give a new to-do | the dentist is on Thursday | the dentist is ill | yoga starts at 20:00 |
| To know | it is over by itself | cannot happen, because nothing is asked | the shop is closed on Monday instead | the shop is open after all | the shop is closed each Monday |

### What follows from the set

- **Only what takes time has a length.** It is the only kind that answers when the user is busy.
- **A to-do has a day from which it shows, and it can have a last day.** The passport shows before 1 May.
- **Doing a to-do at a set time is a second item.** The passport stays a to-do with its last day, and Saturday from 10:00 to 11:00 takes time.
- **A missed to-do is still owed or is too late.** The rent of March and that of April are both owed. The bins of last week are gone. A backup that was missed three nights is made once.
- **One time of a repetition can be moved or cancelled without the rest,** and the repetition itself can change from a day on.

### What the calendar holds of it

The set is everything that depends on time. The calendar holds a part of it, as [calendar.md](calendar.md) says.

- **A to-do, for the user or for an agent, stands in the calendar as a reminder.** Whether it is done, missed or late is known where it goes when the reminder comes due. So a missed rent is an item that is still open, and the calendar does not know it.
- **What takes time, and what is to know, stands in the calendar as an event.** Something to know blocks no time.
- **What has to come back some time after it was done gets a new reminder then.** An agent sets it when it works out what the user wrote with "Done", such as the next haircut in 6 weeks.

## Steps

- [x] Define what the calendar is for.
- [x] Fill in the set.
- [ ] The user checks the set.

## Open threads

No open threads yet.
