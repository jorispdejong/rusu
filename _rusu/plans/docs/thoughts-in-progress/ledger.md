# Ledger

## What & why

A status says where a project stands now and not how it got there. The user wants to see what happened in each project over the last days. This plan holds the ledger, the history behind [dashboard.md](dashboard.md).

## Approach

The design is the page at `/thoughts-in-progress/orchestration/the-surface/dashboard/ledger`, from `apps/docs/content/90-thoughts-in-progress/01-orchestration/02-the-surface/02-dashboard/01-ledger.md`. The page says of itself that nothing of it is built.

- **The ledger is append-only, with its entries per project.** The dashboard shows the newest entries by default, and the user can open the whole history. A scheduled agent writes the ledger.
- **The ledger is written in intervals of 24 hours.** It keeps until when it was last checked, apart from its entries. A run starts there and handles each interval of 24 hours since then on its own. So a machine that slept for 3 days gets an entry for each of those days in which something happened.
- **The ledger counts only committed work,** because a commit records when a change was made. A change that is not committed yet stands in the interval of its commit.
- **An interval without changes in a project gets no entry.** The user then sees that nothing happened in that project for a few days.
- **A run takes only full intervals.** The hours that are left over wait for the next run.
- **The agent that writes the ledger also renews the short status of each project,** once at the end of a run. The status says where a project stands now, and the ledger says how it got there.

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
- Whether the dashboard shows until when the ledger was checked, so a quiet project differs from a ledger that did not run.
