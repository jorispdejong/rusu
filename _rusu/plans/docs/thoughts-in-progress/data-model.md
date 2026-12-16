# The data model of scheduling

## What & why

A calendar, an alarm, the surface and the agents of the user all ask when something has to happen. If each kept its own answer, the answers would disagree. This plan holds the one structure they all read, for the forms that [intuition.md](intuition.md) holds.

## Approach

Two things are stored: schedules, which say when something has to happen, and facts, which say what happened. Everything else is worked out from them and never stored. So no date can disagree with its rule.

### Schedule

- `id`
- `work`: a reference to what has to be done, such as a to-do in a project, a one-off or the job of an agent. Its name, its steps, who does it, how long it takes and how much of it is done stand with the work and not here. A schedule that only frames others has no work.
- `rules`: a list of rules in the order they take over.

### Rule

A rule holds `from`, the date it takes over, and only the fields it changes. Every other field carries over from the rule before it.

- `when`: one or more sources of anchors.
  - `on`: a list of dates, and whether more are expected. Dates are only added. A single date is changed by a fact.
  - `every`: a calendar pattern, such as each month on day 1, or each week on Tuesday at 19:00. It counts from `from`. In a month without the day, it falls on the last day of that month.
  - `after`: a delay after the last time this schedule was settled, after an occurrence of another schedule was settled, or after a signal.
- `needs`: signals that must have happened before an occurrence can be done. The window keeps its dates while it waits.
- `opens`: an offset from the anchor, or `previous`, which is when the occurrence before it closes. The first occurrence then opens on the date the rule takes over. The default is the anchor.
- `closes`: an offset from the anchor, `next`, which is when the next occurrence opens, or `never`. The last occurrence closes when a next one would have opened. With `after` no next one is known, so `next` is the same as `never`. A rule with `opens` on `previous` cannot have `closes` on `next`. The default is the anchor.
- `times`: how often it has to be done within one occurrence. The default is 1.
- `missed`: `skip`, `once` or `each`. The default is `each`.
- `until`: a number of occurrences, counted from the rule that sets it, or a signal later than that rule, after which nothing follows.
- `inside`: another schedule. The rule then runs afresh within each occurrence of that schedule, counted from its anchor, also when that is moved.
- `zone`: a fixed time zone, or the zone the user is in. Whoever asks says where the user is.
- `off`: nothing is scheduled while it is set. A pause sets it and later clears it, and an end sets it for good.

These hold for every rule.

- An occurrence follows the rule in force at its anchor. An anchor from `after` that falls before its rule takes over, and that no earlier rule gave, falls on the date the rule takes over.
- With `after` or with several sources, one occurrence exists at a time. With several, whichever comes first gives the anchor. The next one is looked for once that occurrence is settled.
- A schedule that counts from its own last settlement and was never settled falls due on the date its rule takes over.
- A signal for `when` or `needs` counts only when it is later than the last time the schedule was settled. One that arrives while the schedule is off never counts for `when`.
- Each source gives its first anchor after the last time the schedule was settled.
- Offsets and delays are in calendar units or in hours. A calendar unit keeps the local time of day.
- A local time that a clock change skips falls at the first time after it, and one that happens twice falls at the first.

### Fact

A fact is only ever added. A mistake is corrected by a fact that withdraws it.

- `id`
- `at`: the instant it happened.
- `about`: an occurrence, a signal by name, or a fact.
- `what`: `done`, `skipped` or `moved` with a new anchor for an occurrence, and `withdrawn` for a fact. A signal has none, because it only happens.

An occurrence is named by its schedule and the local date and time its rule gave it, without a zone, also after it is moved. Inside another schedule, its name includes the occurrence it stands in.

An occurrence is settled once it is skipped or done as often as `times` says. One that frames others is also settled once everything inside it is over. When it is settled earlier, whatever is left inside it is dropped. Once it is settled, nothing inside it is owed.

### Worked out and never stored

- The occurrences in a stretch of time, and the next one.
- The state of an occurrence. It is settled, waiting while `needs` is unmet, upcoming before it opens, open, late when it closed and is still owed, or missed when it closed and is no longer owed.
- The state of a schedule without an occurrence, which is waiting for a date, waiting for a signal, off or ended.
- What is owed now, with `missed` applied. Under `once` the latest missed occurrence stands for all.
- When something changes next, which is what an alarm needs.

### What stands outside

- How much of something is done, such as half of a rent, stands with the work. The occurrence is open until it is done.
- How long before its time an alarm rings belongs to the alarm.
- A copy of a date that something else keeps, such as an exported calendar, is not checked by the structure.

### How it is tested

The structure is tested by writing it as throwaway code and running 43 situations on it, each with the answer a person expects. 41 give that answer. The half-paid rent and the next date that is stored wrong are the two that stand outside the structure, because it stores no amount and no next date.

### The page

The design is the page at `/thoughts-in-progress/orchestration/scheduling/the-data-model`, from `apps/docs/content/90-thoughts-in-progress/01-orchestration/01-scheduling/02-the-data-model.md`. It looks as the page of [intuition.md](intuition.md) does, and its figures use the same lines of time.

- **Two things are stored.** A card holds the rule of a haircut. Under it stand a line with what happened and a line with what comes next. Each haircut that is done gives the next date. The last one is moved, and only the move is written down.
- **Three building blocks.** On dates, by a pattern and after something each hold two of the six ways to know when. Then the service of a car combines two of them, and whichever comes first counts.
- **A rule grows part by part.** The rule of the rent gains a part at each step, and the line of time above it changes along. The parts are when, open, missed and a change from June.
- **The whole model.** A schedule, its rule and a fact stand as cards with their fields. What is worked out from them stands in a dashed card, because it is not stored. The `id` fields are left out.
- **What hooks onto it.** A calendar, an alarm, the surface and the agents each ask their own question of the same schedules. What the user and the agents do comes back as a fact.

## Steps

- [x] Design the structure and test it.
- [x] Build the page.
- [x] The user reviews the structure.

## Open threads

- Whether a rule holds `lasts`, how long an occurrence takes. With it the occurrence is an event that fills its time, such as a dentist appointment from 14:00 to 15:00, and it is settled by itself once it is over. Without it the occurrence is a to-do, which stays open until it is done. Now the length stands with the work, so the calendar alone cannot say when the user is busy.
- Whether skipping one day of a round inside another schedule makes the round a day longer, which the structure does not hold. The round ends on its last day as planned.
