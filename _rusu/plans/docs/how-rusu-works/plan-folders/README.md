# Intent

## What & why

The first page shows the plan folders as a tree beside the project, and names them only. A reader who wants to know what a plan is, how agents work from the plans and how the plans stay true has no page to go to. The engine explains this in a long manual, `engine/docs/plans/INSTRUCTIONS.md`, with a manual for each topic beside it. This plan holds the page Plan folders and the pages below it. The first page is held by [overview.md](../overview.md), and what every page of the section holds to by the [README](../README.md) of the section.

## Approach

The page Plan folders is at `/how-rusu-works/plan-folders`, from `content/80-how-rusu-works/01-plan-folders/index.md`. It has three pages below it, in this order: Recursive planning, A session and Git. Like the first page, it shows one figure at the highest level of the plan folders and then a contents list of its three pages.

The plan folders are kept true by the agent that works them, as `INSTRUCTIONS.md` holds. Self-maintenance never touches them, because the user said "Self-maintenance only pertains to everything aside from the plan folders within _rusu/". So no page below Plan folders shows self-maintenance at work on a plan.

The pages carry on the example of the first page. The plan tree is the one the first figure draws, for `website/` with sign-in and account and `payments/` with refunds, under the same names.

# Plans

- [x] [overview.md](overview.md) -> the page Plan folders, which shows the plan folders at their highest level and lists the three pages below it
- [~] [recursive-planning.md](recursive-planning.md) -> the tree of plans, what a plan holds, and how a plan stays bound to its code
- [~] [session.md](session.md) -> how one agent enters, finds its plans, works and leaves the tree true
- [~] [git.md](git.md) -> how several agents share one working tree and one history without losing each other's work

# Cursor

The figures of [recursive-planning.md](recursive-planning.md), [session.md](session.md) and [git.md](git.md) are next, and can be built beside each other.

# Open threads

No open threads yet.
