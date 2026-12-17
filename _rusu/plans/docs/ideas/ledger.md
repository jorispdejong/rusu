# Ledger

## What & why

The user wants to see what happened in each project over the last days. This plan holds the ledger, the part of the surface that answers what happened. The surface as a whole is held by [the-surface.md](the-surface.md).

## Approach

The design is the page at `/ideas/orchestration/the-surface/ledger`, from `apps/docs/content/90-ideas/01-orchestration/01-the-surface/06-ledger.md`. The page says of itself that nothing of it is built.

- **The ledger is append-only, with its entries per project.** The newest entries show by default, and the user can open the whole history. A scheduled agent writes the ledger.
- **The ledger is written in intervals of 24 hours.** It keeps until when it was last checked, apart from its entries. A run starts there and handles each interval of 24 hours since then on its own. So a machine that slept for 3 days gets an entry for each of those days in which something happened.
- **The ledger counts only committed work,** because a commit records when a change was made. A change that is not committed yet stands in the interval of its commit.
- **An interval without changes in a project gets no entry.** The user then sees that nothing happened in that project for a few days.
- **A run takes only full intervals.** The hours that are left over wait for the next run.
- **The agent that writes the ledger also renews how each project stands,** in its small file in `projects/`, once at the end of a run. Orchestration reads it there, and the surface does not show it.

These are the figures, in the order of the page. Both set two projects against the days from Monday to Friday, with a mint line for until when the ledger was checked.

- **One entry for each day.** An agent goes from day to day. The move abroad has no entry on Wednesday and Thursday, which shows as a gap.
- **Catching up.** The machine sleeps from Tuesday to Thursday. The next run starts at Tuesday and takes each day on its own.

## Steps

- [x] Build the page with its figures.
- [ ] The user reviews the figures.

## Open threads

- Whether a run fetches the remote of each project first. While the machine sleeps, the agents on it sleep too, so a commit made in that time comes from elsewhere.
- What the agent reads beside the commits.
- Whether one-offs are in the ledger too.
- How many entries show by default, and over how many days.
- Whether the ledger shows until when it was checked, so a quiet project differs from a ledger that did not run.
