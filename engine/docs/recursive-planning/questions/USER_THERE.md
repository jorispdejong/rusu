# Asking the user who is there

A user who is in the chat answers within the session, so the work goes on from the answer at once. The rules of asking the user are in [INSTRUCTIONS.md](../INSTRUCTIONS.md), under Asking the user, which every session reads. This manual adds what holds while the user is there.

## Asking

Ask the question in the chat the moment you reach the crossroad. State the problem, then the question, then the neutral options.

For example:

> Taking in a file and making it searchable are two separate jobs, and the plan for both has grown long. Should the plan for taking in a file split into a plan for each job?
>
> - **Split:** two plans in a new folder, one for taking in a file and one for search
> - **Keep one plan:** the two jobs stay in one plan

## The answer

Fold the answer into the plan at once, the way an answered question is resumed. Then carry on with the work it unblocks.

An answer about how to work in the project, or about this user alone, belongs to no plan. `AGENTS.md` at the repository root says how it is saved.

## An unanswered question

The user left the question unanswered for a reason, so it is not stored with `rusu questions raise`. The step it blocks takes `[!]`, with a note that names the decision it waits for. Name that work at the end of your reply. A later agent that reaches the same crossroad asks again.

## A question that waits from an earlier session

A question can wait from a session in which the user was away. You meet it when you list the questions of the plan you enter, or at the start of the session when it has no path.

Put an open one to the user in the chat, in its own words. Once its answer is in the plan, or saved where an answer that belongs to no plan goes, resolve it with `rusu questions resolve <id>`. A waiting question the user leaves unanswered stays as it is.
