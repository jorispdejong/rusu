# Intent

## What & why

The first page shows the plan folders as a tree beside the project, and names them only. A reader who wants to know what a plan is, how agents work from the plans and how the plans stay true has no page to go to. The engine explains this in a long manual, `engine/docs/plans/INSTRUCTIONS.md`, with a manual for each topic beside it. This plan holds the page Plan folders and the pages below it. The first page is held by [overview.md](../overview.md), and what every page of the section holds to by the [README](../README.md) of the section.

## Approach

The page Plan folders is recursive planning seen whole. The user said the page Plan folders "will be regarded as the recursive planning and its subpages will be all the parts of recursive planning, which now is at the same level as a session and Git." So no page below it is named Recursive planning.

### The storyline

The whole storyline tells one message. Every piece of work is a plan. A plan splits into the plans of its parts, down to pieces small enough to build. The plans say what is true now, so an agent that knows nothing reads down the tree to what it needs and leaves it true for the next one.

The message has three layers, each a level of detail.

- **Shape.** Plans split. The split is the rule. That the plans end up looking like the project follows from it, and is never shown as a rule, because the user said "currently, it is written as if that is a rule whereas really it is a consequence."
- **Content.** What one plan holds and how it says it.
- **Kept true.** A wrong plan reads exactly like a right one. So plans are bound to their code, and every session starts and ends in a fixed way.

The page Plan folders tells its story in four steps.

1. **Why plan folders exist.** The needs: a place to plan, a cold agent continues, several agents need structure, and kept in sync with the code.
2. **What the plan folders are.** The thing: the plan folders whole, inside one project, each part the answer to one need.
3. **One path down.** What they give an agent: it reads down one path to the code it needs, and leaves the rest unread.
4. **The code and the split shape each other.** What follows from them: the plans make the code modular, and the code pushes the plans to split.

The pages below it unpack the content and the keeping true, each under the need it answers. These are the pages, in reading order, each held by its own plan.

- `/how-rusu-works/plan-folders`, from `content/80-how-rusu-works/01-plan-folders/index.md`, held by [overview.md](overview.md).
- `/how-rusu-works/plan-folders/a-plan`, from `01-a-plan.md`, held by [a-plan.md](a-plan.md).
- `/how-rusu-works/plan-folders/what-is-true-now`, from `02-what-is-true-now.md`, held by [what-is-true-now.md](what-is-true-now.md).
- `/how-rusu-works/plan-folders/memory-and-questions`, from `03-memory-and-questions.md`, held by [memory-and-questions.md](memory-and-questions.md).
- `/how-rusu-works/plan-folders/plans-bound-to-code`, from `04-plans-bound-to-code.md`, held by [plans-bound-to-code.md](plans-bound-to-code.md).
- `/how-rusu-works/plan-folders/session`, from `05-session.md`, held by [session.md](session.md).
- `/how-rusu-works/plan-folders/git`, from `06-git.md`, held by [git.md](git.md).

The figures of each page live in `src/visual/pages/how-rusu-works/plan-folders/<name>/`, named by the last part of its address, and those of the page Plan folders at the top of `plan-folders/`.

A page uses only the terms the pages before it introduced. Each plan names the terms its reader already has, and the terms its own figures bring in. A page has several figures, each under a heading of its own and each one step deeper into the page's own subject, as the [README](../README.md) of the section holds.

### What every page shares

The pages carry on the example of the first page. The project holds `website/` with sign-in and account, and `payments/` with refunds, under the same names. The plan tree is the root `README.md`, the plan folder `website/` with `sign-in.md` and `account.md`, and the plan folder `payments/` with `refunds.md`. The working agent is `a7f2`, and a second agent at the same time is `3c9e`.

The history of the project is a rail of commits under the project. It first appears on the page Plans bound to code, and the pages after it start from it.

The plan folders are kept true by the agent that works them, as `INSTRUCTIONS.md` holds. Self-maintenance never touches them, because the user said "Self-maintenance only pertains to everything aside from the plan folders within _rusu/". So no page below Plan folders shows self-maintenance at work on a plan.

# Plans

- [x] [overview.md](overview.md) -> the page Plan folders: why the plan folders exist, what they are, one path down, how the code and the split shape each other, and the pages below it
- [x] [a-plan.md](a-plan.md) -> what a plan folder holds, its README, how a status travels up and the life of a plan
- [x] [what-is-true-now.md](what-is-true-now.md) -> the timeless present and the writing rules that follow from it
- [x] [memory-and-questions.md](memory-and-questions.md) -> open threads, memory and questions for the user
- [~] [plans-bound-to-code.md](plans-bound-to-code.md) -> coverage, the stamp, drift and reconciling
- [x] [session.md](session.md) -> how one agent enters, finds its plans, works and leaves the tree true, told as one story beside a timeline
- [x] [git.md](git.md) -> how several agents share one project and one history without losing each other's work

# Cursor

Every page is built anew from its plan, each beside the others.
# Open threads

- The user said "the plan folders live inside the project". The figures of the pages below Plan folders, except A session, draw them as a box beside the project, outside it.
