# The examples of the calendar

## What & why

A user says what they want in their own words, and the calendar knows only reminders and events. This plan holds a list of everything a user may say, and what each becomes. An agent breaks it down in the same way. The structure is held by [data-model.md](data-model.md).

## Approach

**Everything becomes a reminder or an event, for an agent or for the user, once or on a repetition.** "Remind me" is for the user. Everything else is for an agent, unless only the user can do it. When that is not enough, a reminder for an agent makes it so: the agent looks, and puts in the plain entry.

### Once

| What the user says | What stands in the calendar |
|---|---|
| Remind me to book the dentist on Tuesday | reminder for the user, Tuesday |
| Renew the passport, by 1 May | reminder for the user, 10 April, "renew the passport, by 1 May". Its action gets the deadline 1 May |
| Dentist on Thursday from 14:00 to 15:00 | event for the user |
| And remind me the day before | a second entry: reminder for the user, Wednesday |
| I will do my taxes on Saturday morning | event for the user, Saturday 10:00 to 12:00 |
| Holiday from 1 to 14 August | event for the user, whole days |
| Flight to Tokyo | event for the user, which starts in Amsterdam time and ends in Tokyo time |
| The shop is closed on Friday | event, the whole day, which blocks nothing |
| Maybe dinner with Sam on Friday | event which blocks nothing, "maybe dinner with Sam", until it is certain |
| Learn Spanish some day | nothing, because it has no time. It is a one-off |

### On a repetition

| What the user says | What stands in the calendar |
|---|---|
| Pay the rent on the 1st | reminder for the user, every month on day 1 |
| Put the bins out every other Tuesday | reminder for the user, every 2 weeks on Tuesday. Each action gets that Tuesday as its deadline |
| Report on the last Friday of the month | reminder for the user, every month on the last Friday |
| Antibiotics at 8:00 and 20:00, for 7 days | reminder for the user, every day at both times, with a last day |
| Yoga on Monday from 19:00 to 20:00 | event for the user, every week |
| Birthday of Sam, and buy a present | event which blocks nothing, every year, and a reminder for the user a week before it, every year |
| Check the orders every morning | reminder for an agent, every day at 8:00 |
| Go to the gym three times a week | reminder for the user, every Monday, "gym, three times this week" |

### With an agent in between

| What the user says | What stands in the calendar |
|---|---|
| A haircut every 6 weeks | reminder for the user. When the user presses "Done", an agent puts in the next one, 6 weeks later |
| Every day for 2 weeks, every 6 months | reminder for an agent, every 6 months. The agent then puts in a reminder for the user, every day, with a last day 2 weeks later |
| Service the car after 12 months or 15,000 km | reminder for the user after 12 months, and a reminder for an agent every month to look at the mileage, which puts the first one earlier |
| Ask the landlord again when there is no answer in 3 days | reminder for an agent in 3 days. Without an answer the agent asks again and puts in the next one |
| Check the database after the upgrade | whoever does the upgrade puts in a reminder for an agent, the next day |
| Return the keys a week after the move | reminder for the user, a week after the date of the move |
| The bins, from the list the city sends in January | reminder for an agent in January to find the list. The agent then puts in the dates |
| Tell me when the tickets are for sale | reminder for an agent, every day. When they are for sale, the agent puts it in Actions and ends its own reminder |

### When something changes

| What the user says | What changes in the calendar |
|---|---|
| The dentist is on Friday instead | the event and its reminder both move |
| No yoga this Monday | that one time is cancelled |
| From June the rent is due on the 5th | the old reminder ends in May, and a new one starts on 5 June |
| No gym in July | the old reminder ends in June, and a new one starts in August |
| Not now, remind me on Friday | a new reminder on Friday, and the action leaves the list |
| Stop reminding me of this | the reminder ends |

### What the list shows

- **No example needs another field.**
- **Entries that belong together share their `about`.** When the dentist moves, the agent looks for the other entries with the same `about` and moves the reminder too.
- **A rule that no field holds stands where `about` points.** There an agent reads that the next haircut comes 6 weeks after the last.

### The page

The design is the page at `/ideas/orchestration/the-surface/calendar/examples`, from `apps/docs/content/90-ideas/01-orchestration/01-the-surface/01-calendar/01-examples.md`. It is the first page under Calendar. It has one figure for each table above, with a choice of its examples.

In every figure the sentence of the user stands on the left, and the entries it becomes stand on the right. The user or an agent on a card says who the entry is for, and a card without either is an event that blocks nothing. A line in coral between two cards says that an agent makes the second out of the first. A dashed card is something that is not in the calendar, or no longer.

## Steps

- [x] Break down the list.
- [x] The user checks the list.
- [x] Draw the examples on a page.
- [x] The user reviews the page.

## Open threads

No open threads yet.
