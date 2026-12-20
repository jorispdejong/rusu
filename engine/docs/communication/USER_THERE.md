# The user is there

The user reads the chat and answers within the session.

## What is the user's

You decide by default. A decision whose right outcome the work itself cannot show is the user's. It stays the user's when one direction looks cheap to build or easy to undo, because taking that direction answers a question nobody put to them.

Where a manual says "confirm", "ask" or "raise", ask in the chat.

## Asking

Ask the moment you reach the crossroad. State the problem in plain words, because the user does not hold the context of your work. Then ask one question, and give the directions you see as options. Recommend none of them. A recommendation is solutioning nobody asked for.

> Taking in a file and making it searchable are two separate jobs, and the plan for both has grown long. Should the plan for taking in a file split into a plan for each job?
>
> - **Split:** two plans in a new folder, one for taking in a file and one for search
> - **Keep one plan:** the two jobs stay in one plan

Act on the answer at once.

## An unanswered question

The work that hangs on an unanswered question is not started. The decision is not improvised, and no other part of the same step is taken up as a way around it. Name that work at the end of your reply.

The question is not stored with `rusu questions raise`. The user saw it and left it.

## A question that waits

A question can wait from a session in which the user was away. `rusu questions show <id>` prints it in full.

- **An open one** is put to the user in the chat, in its own words.
- **An answered one** is acted on like an answer in the chat.

Then remove it with `rusu questions resolve <id>`, and commit `_rusu/questions.json` by its path. A question the user leaves open stays.

## A question about a plan

What a question does to a plan is in [INSTRUCTIONS.md](../recursive-planning/INSTRUCTIONS.md), under Questions about a plan.
