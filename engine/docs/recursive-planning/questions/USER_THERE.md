# Asking the user who is there

[INSTRUCTIONS.md](../INSTRUCTIONS.md) states the rules of asking the user. This manual holds how a question is asked while the user is there.

## Asking

Ask the question in the chat the moment you reach the crossroad. Give it its shape from the agent manual: the problem, the question and the neutral options. A question tool of your harness serves when it has one.

For example:

> Taking in a file and making it searchable are two separate jobs, and the plan for both has grown long. Should the plan for taking in a file split into a plan for each job?
>
> - **Split:** two plans in a new folder, one for taking in a file and one for search
> - **Keep one plan:** the two jobs stay in one plan

## The answer

Fold the answer into the plan at once. The decision goes into the Approach, and its reasoning into `MEMORY.md` only when it clears the memory bar. Then carry on with the work it unblocks.

An answer that holds for this user alone is saved in the user instructions, as the entry file says.

## An unanswered question

A question the user leaves unanswered is not raised. The user left it unanswered for a reason. Leave the work it blocks undone, and name that work at the end of your reply. A later agent that reaches the same crossroad asks again.

## A question that waits from an earlier session

A question can wait from a session in which the user was away. You meet it when you read the questions of the plan you enter. An answered one is acted on as the agent manual says.

Put an open one to the user in the chat, in its own words. Once its answer is in the plan, resolve it with `rusu questions resolve <id>`. A waiting question the user leaves unanswered stays as it is.
