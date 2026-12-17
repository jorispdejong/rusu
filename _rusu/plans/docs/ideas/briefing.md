# Briefing

## What & why

The surface has two purposes that conflict in one list. One is that the user acts on things, "more like a todo list for me". The other is a warning of what is coming, "more like a personal assistant checking in on me". An example is a dentist appointment, a week before, the day before and on the morning itself. A warning ends by itself once its moment is over, and something to act on ends only when the user acts.

This plan holds the part of the surface for the second purpose. It answers one question: what should I know? What the user has to act on is held by [your-turn.md](your-turn.md), and the surface as a whole by [the-surface.md](the-surface.md).

## Approach

The design is the page at `/ideas/orchestration/the-surface/briefing`, from `apps/docs/content/90-ideas/01-orchestration/02-the-surface/01-briefing.md`. The page says of itself that nothing of it is built. It is the first page under The surface, because the user reads what is coming before they act.

- **An agent writes the briefing anew,** such as every morning. It reads the calendar and Your turn, and says what is coming and what becomes urgent.
- **A briefing needs no click.** The next one replaces it on the surface, so warnings never pile up when the user does not look for some days.
- **The agent decides when it warns.** A week before, the day before and the morning itself is what it does by default. A flight needs more time than a haircut.
- **A briefing warns of a deadline in Your turn too.** The item stays where it is, and the briefing only speaks of it.
- **What needs an answer is an item and no line of a briefing.** "Sam's birthday is on Tuesday" is a line. "Shall I order a present?" is an item.
- **Briefings and items are stored in a database,** so a line links to the calendar entry or the item it is about, and the user can look back at every earlier one.
- **The agent sees what it said before.** The links show which warnings an entry already had.
- **A warning at an exact moment, such as medicine at 20:00, is out of scope for now.** It depends on how the user interacts with the surface, which is not fully designed.

### What is stored

This is a proposal. The database is the one of the calendar, so a link can never point to an entry that does not exist.

- **One line of a briefing** holds when it was written, what it says and what it is about. That is one time of an entry in the calendar, or an item. The lines written at the same moment are one briefing.
- **One item** holds what it is, its project or one-off, the time of an entry it came from if there is one, its deadline if it has one, when it was done and what the user answered.

### The page

- **It tells, and Your turn asks.** The briefing and Your turn stand side by side on three days. The briefing is new each day. The user presses "Done" on the movers, so that item leaves, and the passport stays.
- **Linked to your calendar.** Three lines from three days each link to the one entry of the dentist.
- **What is stored.** A line of a briefing and an item stand as cards with their fields, and both link to the calendar between them.

## Steps

- [x] Separate what the user should know from what the user has to act on.
- [x] Build the page with its figures.
- [ ] The user reviews the page.
- [ ] Settle what is stored, together with the item of [your-turn.md](your-turn.md).

## Open threads

- Whether the briefing is written only in the morning or also during the day.
- Whether the briefing also says what agents did, which the [ledger](ledger.md) holds.
