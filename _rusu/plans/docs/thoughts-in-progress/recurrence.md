# Recurrence

## What & why

Much of what a user does comes back, and it does so in many forms. The user called recurrence "a core part of the orchestrator", which "requires some care, because it comes in so many different flavours". Something is done before a deadline or after a reminder. It repeats daily, weekly, monthly, yearly or in a combination, such as every day for 2 weeks every 6 months. Its dates can also be unknown beforehand.

This plan holds recurrence in full. It is a part of Orchestration, which is held by [orchestration.md](orchestration.md).

## Approach

The design is the page at `/thoughts-in-progress/orchestration/recurrence`, from `apps/docs/content/90-thoughts-in-progress/01-orchestration/01-recurrence.md`. The page proposes what kinds of recurrence exist, and the user has not settled them. The kinds are defined before anything else of recurrence is designed.

This holds for the design.

- **Recurrence in a one-off or a project differs from recurrence of the agents that work in orchestration.** The second needs something that starts an agent, and the first might not.

## Steps

- [x] Build the page with a proposal for the kinds of recurrence.
- [ ] The user settles the kinds of recurrence.
- [ ] Design how a recurring thing is written down, where it stands and what keeps its schedule.

## Open threads

- Whether a recurring thing is written as a sentence with one next date beside it, which an agent works out each time, or as a fixed pattern.
- Whether the rule of a recurring thing stands with its work, in its project or its one-off.
- Whether one alarm on the machine of the user reads all the dates, or something like OpenClaw starts the agents.
- What catches a next date that is missing or wrong.
- Whether the page gets figures.
