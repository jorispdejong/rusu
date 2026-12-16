# The data model of scheduling

## What & why

A calendar, the surface and the agents of the user all ask when something has to happen. If each kept its own answer, the answers would disagree. This plan holds the one structure they all read, for the forms that [intuition.md](intuition.md) holds.

## Approach

Two things are stored: rules, which say what has to happen and when, and facts, which say what happened. Everything else is worked out from them and never stored. So no date can disagree with its rule.

Both are only ever added, never edited or removed. Every one holds `id`, `written`, which is its place in the order of writing and the instant, and `by`, which is the user or the name of an agent: whose word it is. The calendar as it was at an earlier moment is everything written up to then.

The calendar is for the user and for the agents alike, so every item says who it is for. The user gave "Check database health after upgrade" as an item that agents pick up.

### Rule

A rule belongs to a `schedule` and is whole: it holds every field that applies and takes nothing from the rule before it. It holds `from`, the date or instant it takes over. It is in force from then until the `from` of the next rule of that schedule. Of two rules with the same `from`, only the one written last counts. A schedule stays an event or a to-do: the two are never mixed in one schedule.

What it is:

- `what`: a short name.
- `for`: who has to act or is taken up by it: `user`, `agents`, or the name of somebody else, whose items are listed under their name. Only an event may leave it out. It is then only good to know, such as a birthday or a holiday, and takes up nobody.
- `work`: optional, a reference to where the details stand. The details do not repeat what stands here.
- `maybe`: it is not certain. It is shown, takes up nobody and is never due.
- `off`: nothing is given while this rule is in force. Such a rule holds only its `from` and this. A pause is an `off` rule with a later rule after it, and an end is one without.

When it is, in `when`, which is one of these:

- `on`: a list of dates, and whether `more` are expected. A list without dates is refused unless more are.
- `every`: a recurrence in the syntax of iCalendar (RRULE without COUNT and UNTIL) and the `start` it counts from. A month without the day gives its last day.
- `since`: a delay after the last time this schedule itself was over. When it never was, the date is the rule's `from`.
- `follows`: another schedule, an offset that may be negative, and whether it counts from the `start` or the `end` of its occurrences. Each of its occurrences gives one. The start of a to-do is its date, and its end is when it is done. The end of an event is when it ends. Nothing comes of one that is skipped, missed or `maybe`.
- `first`: several of `every`, `since` and `follows`. The date is the earliest that any of them gives after the last time this schedule was over, or from the rule's `from` on when it never was.
- `once`: one to-do without a date. It is open from the rule's `from` until it is done or skipped, and never late.
- `anytime`: it can be done at any moment, any number of times, and is never due. Other schedules use it as a signal, such as a list that arrives.

Further:

- `lasts`: how long it takes, or `unknown`. With it, it is an **event**. Without it, it is a **to-do**.
- `except`: schedules of events, of which the ones that are skipped or `maybe` do not count, and what happens to a date that falls on a day one of them covers: `drop`, `before` or `after`, which is the nearest earlier or later day that none covers. With `since` and `first`, `drop` is refused. A date that is moved by a fact stays where it is put.
- `inside`: only with `every`, a schedule of events, of which the ones that are skipped or `maybe` do not count. The pattern runs afresh in each of its occurrences, counted from that occurrence's start instead of from `start`, and gives nothing outside it. `until` then counts within each.
- `until`: one or more ends, of which the first counts: a date (the last day included), a number of occurrences, a number of times done, or a schedule, the first time it is done after this schedule's first `from`. In a number of times done, events still to come count as long as they are not skipped. The numbers count over the whole schedule, through every rule it has had, and with `inside` over each occurrence anew. An added date is always given and is no part of a number of occurrences. A date that `except` drops does not.
- `zone`: a fixed time zone. Left out, it is the zone the user is in at that date.

Only for a to-do:

- `opens`: an offset from its date, or `previous`, which is when the one before it closes. Without one before it, also after an `off` rule, it opens at the rule's `from`. The default is its date.
- `closes`: an offset from its date, `next`, which is when the next date of its pattern opens, also when that one is not given any more, or `never`. The default is `never`.
- `missed`: `each`, it stays owed until it is done; `latest`, it stays owed until the next one opens, which then stands for it; `skip`, it is over when it closes. The default is `each`.
- `times`: how often it has to be done. The default is 1.
- `needs`: schedules that have to be done first. A time that such a schedule is done serves one occurrence: the earliest that is not over, not served yet, and for which it lies after the previous date of the pattern. A pattern runs back before its first occurrence too. Without a pattern, any earlier time serves it.

A reminder ("from 1 March, book the dentist") is a to-do on 1 March. A deadline ("the tax return by 1 May") is a to-do on 1 May that closes at offset 0 and opens earlier.

Refused when written: a to-do that closes no later than it opens; a to-do without `for`; `skip` with `closes` on `never`; `latest` with `closes` on `next`; `previous` with anything but `on` and `every`; `next` with anything but `every`; `latest` with `since`, `first` or `once`; `lasts`, `opens`, `closes`, `missed` or `times` with `once` or `anytime`; `previous` together with `next` or `never`; to-do fields on an event; a circle of schedules; a fact that would break one of these for its occurrence.

### Dates

A date may have a time or not. Without a time it is the whole day: `opens` counts from its start and `closes` from its end. Offsets are in minutes, hours or calendar units. A calendar unit keeps the local time, and one that lands on a day that does not exist falls on the last day of that month. A local time that a clock change skips falls at the first moment after it, and one that happens twice at the first. A `from` without a time is the start of that day. Where the user is at a date follows from the last `zone` fact that counts by then, and for a whole day by its start. The calendar starts with one.

### Occurrences

- A date is worked out in this order: the pattern gives it, it falls while its rule is in force, `except` drops or shifts it, and `until` counts it.
- `on` and `every` give all their dates, whatever is done or not. A rule gives the dates of its own pattern that fall while it is in force. An occurrence is named by the schedule and the date the pattern gave, in the zone of its rule, without its time unless the pattern gives several that day, also after it is moved. So a rule that only changes the time keeps what was said about each date.
- `follows` does the same. Its occurrence is named by the occurrence it follows, or by the `done` when that has no name of its own.
- `since`, `first` and `once` give one occurrence at a time. A fact about the schedule is about the one that is current. The next date is worked out with the rule in force when the last one was over. When that date falls in the time of a later rule, it is worked out again with that one. When it then falls before that rule's `from`, or the earlier rule was `off`, it is that `from`. An `off` rule is passed over to the next rule that is not.
- The facts of such a schedule are gone through in the order of their `at`, also those from a time when it was `off`. A delay in days or longer gives a date without a time, and one in hours or minutes gives an instant.
- An occurrence that is already open when another rule takes over stays as it is, with the rule it came from, and the new rule does not give it again.
- An event is over at its end, by itself. One that lasts `unknown` is over at the end of its day. Wherever this text speaks of a schedule being done, an event counts once it is over and was not skipped.
- A to-do is over when it is done as often as `times` says, when it is skipped, or when `missed` says so.

### Fact

A fact holds `at`, the date or instant it happened (by default when it is written, and never later, except for `zone`), `about`, which is a schedule and the name of the occurrence where it has one, and `what`. Of several `moved` or `planned` about one occurrence, the one written last counts.
- `done`: for a to-do. For an event it confirms that it took place, and ends it when its `at` is before its end. It is refused before the event starts.
- `skipped`: the whole occurrence is off. For an event this is a cancellation.
- `moved`: to a new date, and for an event optionally a new length. Everything counted from its date moves along, also its deadline.
- `planned`: for a to-do, a moment and optionally a length at which somebody intends to do it. Its window stays as it is.
- `added`: one more date, only with `every`, and not one that the schedule already gives.
- `started`: somebody took it up, and how long nobody else may, by default an hour. It is refused while the occurrence is under way by somebody else. When that time passes without `done` or `failed`, it counts as failed. A new `started` by the same one extends it.
- `failed`: a try did not work.
- `corrected`: another fact has a different `at`, or did not happen. It keeps its identity.
- `zone`: its `about` is the user, who is this time zone from `at` on.

A fact may hold a `note`, such as a reason. A `done` may be about a time before the schedule existed. A fact about a date that the rules no longer give is kept and changes nothing, and whoever changes the rule is told about it. Whoever writes a rule is also told which dates it takes away, such as a deadline that falls in a pause.

### Worked out

- A to-do is not open yet, open, or over (done, skipped or missed). While it is open, it can also be waiting (a need is unmet), under way, and late (it closed and is still owed). Waiting says for what and for whom, and when it closes.
- An event is coming, going on, over or cancelled. Over says whether anything confirms that it took place.
- Due is every open to-do that is not waiting or under way, and that whoever it is for has not planned for later. `anytime` and `maybe` are never due. It is due for whom it is `for`. After three failures of one occurrence since the user last planned it, it is due for the user and no longer for agents. The user plans it again to let agents retry.
- Who is taken up, and when: by every event that is for them, and by every to-do planned with a length. An event that lasts `unknown` says so.
- How often an occurrence was done, out of how often it has to be.
- A schedule whose list ran out while `more` are expected says that it waits for dates.
- The occurrences between two dates, the next one that is not cancelled, and when anything changes next.
- What happened between two moments, who wrote it, and what the calendar said at an earlier moment.

### Writing at the same time

Every answer says the last `written` it knows, and a write says the last one its writer had seen and which other schedules it rests on. The ones its rule names count by themselves, and the writer names any others, such as the lunch that a journey leads to. The write is refused when anything written since then is about the same schedule or one it rests on, or put, moved or removed something that takes up somebody during the time this write would take up. The answer is then what changed.

### Outside the model

The steps and size of the work, how much of it is done, importance, places and people, travel time, messages to the user, whether a moment is good to interrupt or to do something (such as opening hours), how long a job should take, whether two things may overlap, whether two schedules mean the same thing, counting in working days, what to do when something was not done (which whoever reads the calendar decides), a change that somebody only proposes (which is a question on the surface), an age or another number that belongs in the name, a date that no calendar pattern gives (such as Easter, which is written as a list), a length that is a range, a least time between two events, pausing a whole project at once (whoever pauses it pauses its schedules), and measures other than time.

### How it is tested

The structure is written as throwaway code, and situations are run on it, each with the answer a person expects. Agents who had not seen the structure wrote the situations. A fault in the structure is repaired and everything runs again.

| Situations | Right | Wrong | Cannot be expressed | Outside the model |
|---|---|---|---|---|
| 95, used while the structure was made | 81 | 1 | 0 | 13 |
| 43, used while the structure was made | 41 | 0 | 0 | 2 |
| 60, the first time, on the version before the last repairs | 44 | 6 | 3 | 7 |
| The same 60, on the structure as it is | 49 | 1 | 1 | 9 |

- **The first run of the 60 is the honest measure,** because the structure had not been fitted to them. Two of its six wrong answers are crashes of the code. The last run only shows that the repairs work.
- **Some right answers depend on how the situation is written down.** So the program that agents reach the calendar through has to lead them to the right way of writing it.
- **A test shows faults and never that nothing is missing.** The length of an event was missing while the first 43 situations passed, because they only asked for dates and never whether somebody is free.

### The page

The design is the page at `/thoughts-in-progress/orchestration/scheduling/the-data-model`, from `apps/docs/content/90-thoughts-in-progress/01-orchestration/01-scheduling/02-the-data-model.md`. It looks as the page of [intuition.md](intuition.md) does, and its figures use the same lines of time.

- **Two things are stored.** A card holds the rule of a haircut. Under it stand a line with what happened and a line with what comes next. Each haircut that is done gives the next date. The last one is moved, and only the move is written down.
- **A to-do or an event.** Booking the dentist stays open from Monday until it is done. The appointment fills its hour and is over by itself.
- **Who it is for.** Booking the dentist is for the user and goes to the part that needs them. Checking the database is for the agents, and one picks it up. A birthday is for nobody and only good to know.
- **Three building blocks.** On dates, by a pattern and after something each hold two of the six ways to know when. Then the service of a car combines two of them, and whichever comes first counts.
- **A rule grows part by part.** The rule of the rent gains a part at each step, and the line of time above it changes along. The parts are when, open, missed and a change from June.
- **Before a deadline.** The tax return has to be in by 1 May and shows from 10 April. Four lines show it in time, planned on a Saturday, waiting for a bank statement, and late.
- **The whole model.** Three cards hold the fields of a rule: what it is, when it is, and what only a to-do has. A fourth holds a fact. What is worked out from them stands in a dashed card, because it is not stored. The `id` and `written` fields are left out.
- **What hooks onto it.** A calendar, an agent that plans, the part of the surface that needs the user, and the agents that look for work each ask their own question of the same schedules. What the user and the agents do comes back as a fact.

## Steps

- [x] Design the structure and test it.
- [x] Build the page.
- [ ] The user reviews the structure with its events, deadlines and who an item is for.

## Open threads

- Whether the calendar says so when a yearly date does not exist that year, such as 29 February. It gives the last day of the month and says nothing.
- Whether a pattern in odd weeks of the year is refused, because a year with 53 weeks gives two odd weeks in a row.
- Whether something can be put back later without its end being planned from the start, such as a setting that is turned off for a while.
