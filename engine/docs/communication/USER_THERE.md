# Asking the user who is there

A user who is in the chat answers within the session, so the work goes on from the answer at once. The rules that hold for every question are in [AGENTS.md](../../../AGENTS.md) at the root of the project, under Asking the user. This manual adds what holds while the user is there.

Work about a plan has rules of its own for a question, such as what the plan shows while the question is open and where the answer goes. They are in the agent manual of recursive planning, [INSTRUCTIONS.md](../recursive-planning/INSTRUCTIONS.md), under Questions about a plan.

## Asking

Ask the question in the chat the moment you reach the crossroad. State the problem, then the question, then the options.

For example:

> Taking in a file and making it searchable are two separate jobs, and the plan for both has grown long. Should the plan for taking in a file split into a plan for each job?
>
> - **Split:** two plans in a new folder, one for taking in a file and one for search
> - **Keep one plan:** the two jobs stay in one plan

## How a question is written

- **A question stays neutral.** It states the crossroad and its plausible directions, and stops. It picks none of them and recommends none, because a recommendation is solutioning nobody asked for.
- **A question has one shape.** The problem states the situation in plain words, for a reader who lacks the context of the work. One sentence asks the question. The options are the plausible directions, each with a label and a description. A question has no option, or two or more.
- **A question about no single piece of work stands alone.** It is about a request that has no place yet, about how to work in the project, or about one user. Nothing else gives its reader the context, so its problem also says what each answer leads to.
- **A question about one user is the user's own, and stays out of git.**

## The answer

Act on the answer at once. Then carry on with the work it unblocks.

An answer about how to work in the project, or about one user, is saved the way [AGENTS.md](../../../AGENTS.md) says.

## An unanswered question

The user left the question unanswered for a reason, so it is not stored with `rusu questions raise`. The work that hangs on it stays undone, as [AGENTS.md](../../../AGENTS.md) says. Name that work at the end of your reply. A later agent that reaches the same crossroad asks again.

## A question that waits from an earlier session

A question can wait from a session in which the user was away. `rusu questions show <id>` prints it in full.

Put an open one to the user in the chat, in its own words. Act on its answer, and on the answer a waiting question already holds, as on any answer in the chat. Then resolve the question with `rusu questions resolve <id>`, and commit `_rusu/questions.json` by its path with the work the answer changed. A waiting question the user leaves unanswered stays as it is.
