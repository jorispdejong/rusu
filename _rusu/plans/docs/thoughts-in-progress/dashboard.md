# Dashboard

## What & why

The user runs several projects and one-offs at once, and each is known only where it stands. The user asks one question of all of them: how does everything stand? This plan holds the part of the surface that answers it. What happened over time is held by [ledger.md](ledger.md), and the surface as a whole by [the-surface.md](the-surface.md).

## Approach

The design is the page at `/thoughts-in-progress/orchestration/the-surface/dashboard`, from `apps/docs/content/90-thoughts-in-progress/01-orchestration/02-the-surface/02-dashboard.md`. The page says of itself that nothing of it is built.

- **Every project and every one-off has a short status.** It says where the project or the one-off stands now. The agent that writes the ledger renews the status of the projects.
- **Under the status stand the newest entries of the ledger,** the newest on top.
- **A board shows anything else the user asks for.** A board is fully free. It can be about anything in a project, and no fixed set of building blocks limits it.

The figure is **Everything at a glance.** The shop and the move abroad each show a status and their newest entries, beside a board with the savings for the move. Then an agent adds a day to the shop. Its entry comes on top, the oldest leaves the view and the status follows.

## Steps

- [x] Build the page with its figures.
- [ ] The user reviews the figures.

## Open threads

- How many entries show by default, and over how many days.
- How a free board is made and shown, so a broken one leaves the rest of the surface working.
- Where the numbers behind a board are kept, so it shows progress over time.
- Whether the dashboard shows what is coming up, from [scheduling.md](scheduling.md).
- How a one-off shows that it waits for a yes of the user.
