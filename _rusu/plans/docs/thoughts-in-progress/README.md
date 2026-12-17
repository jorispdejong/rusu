# Intent

## What & why

The user designs a system by seeing it drawn. A system that is in progress or only an idea has no place in an explanation of Rusu, and the public face of the docs is cluttered by it. Drawn outside the docs, it lacks everything the docs have for drawing clearly. This plan holds the part of the docs where the user designs such a system. A system that is part of Rusu is held by [for-humans/](../for-humans/README.md).

## Approach

Thoughts in progress is at `/thoughts-in-progress`, from `apps/docs/content/90-thoughts-in-progress/`. Each design is a page of its own under it, or a folder of pages. The first page says what the part is and links to each design with a short line. This README holds that page, because it only leads to the pages below it.

- **The part has no visible section in the header, and a link that shows on hover.** The user said "This will hide the page from the public well enough. We're not hiding the work-in-progress contents anyway. It's just not to clutter the docs public-facing website." Later the user said "I want to make it easier for me to go to that part of the docs without having to go to a specific path". So from the width `lg` up the header holds a link to Thoughts in progress that is invisible until it is hovered or focused, and shows while a page of the part is open. Its pages have a row of tabs, as the pages of For humans do. Both are held by [shell.md](../site/shell.md).
- **A design uses the machinery of For humans.** Each page is a visual page, as [visual-page.md](../site/visual-page.md) holds. Its figures are built from [figure-kit/](../site/figure-kit/README.md) and live in `src/visual/pages/thoughts-in-progress/`, in the folder of the design.
- **A design can move to For humans.** The user said "maybe it will later be easy to copy it directly into for-humans". So the figures of a design stand together in one folder, and its content in one file or folder. They move together, and the entry in `src/visual/registry.ts` takes the new address.
- **A page says how far its design is.** A reader who reaches it by its address never takes it for a part of Rusu.
- **A figure is designed directly in its code and never in Paper,** as a figure of For humans is.

# Plans

- [~] [orchestration.md](orchestration.md) -> Orchestration, one layer on top of several projects, through which the user reaches all of them
- [~] [the-surface.md](the-surface.md) -> the surface, the part of Orchestration through which it and the user reach each other
- [~] [your-turn.md](your-turn.md) -> the list of the surface with everything that needs the user
- [~] [dashboard.md](dashboard.md) -> the part of the surface that shows how every project and one-off stands
- [~] [ledger.md](ledger.md) -> the history behind the dashboard, with what happened in each project day by day
- [~] [calendar.md](calendar.md) -> the one calendar of Orchestration, for everything that happens at some time, which agents and the user share
- [~] [problem.md](problem.md) -> the problem the calendar solves: what the calendar is for and everything it has to capture
- [x] [intuition.md](intuition.md) -> the forms of what the calendar holds, such as by the calendar or since last time
- [~] [data-model.md](data-model.md) -> the data model of the calendar, the one structure the surface and the agents read
- [~] [how-agents-use-it.md](how-agents-use-it.md) -> how agents use the calendar: the moments they need it, what they can do and what they ask the user first

# Cursor

The figures of [orchestration.md](orchestration.md), [the-surface.md](the-surface.md), [your-turn.md](your-turn.md), [dashboard.md](dashboard.md) and [ledger.md](ledger.md) wait for the user's review.

The boundary between the calendar and the to-dos on the surface is next, as [calendar.md](calendar.md) says. The set in [problem.md](problem.md) waits for the user's check. A lean data model follows from it and replaces the one in [data-model.md](data-model.md), which is not built.

# Open threads

No open threads yet.
