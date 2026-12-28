# Entering and leaving

## What & why

Every session enters the plan tree and leaves it. Some moments of it need detail that would weigh on every session that never reaches them. These are a request that no plan holds, and the commands of a close-out with the ways they fail.

The steps themselves belong to the agent manual, which [manuals.md](manuals.md) owns.

## Approach

### Intake

`INTAKE.md` takes a request that says nothing about where it belongs. It does two things in order.

- **Place.** The agent searches coverage and the plan prose for the terms of the request, then confirms a candidate by reading concerns from the top of the tree down. A request with several concerns lands in several places and is never forced under one plan.
- **Frame.** The request becomes a new child plan with its What & why stated and its Approach `TBD`. A small part becomes a plan `.md` file, and a large one becomes a plan folder. A large concern has its design forks raised at framing, as questions about its folder.

Intake states the problem and stops. It proposes no approach unless the user asks for one.

An idea is a request that only asks whether a thing is worth doing. It is placed and framed like any other, with its plan stating the idea as a question, and the research lives in that plan. Whether it is pursued is a question to the user, and nothing is built before the answer. An idea that is turned down is removed from the tree, and only a reason the next agent would trip over stays, in the `MEMORY.md` of the parent. This holds for an idea from any source, an issue tracker included.

An obvious place is taken and reported. An ambiguous place among known candidates is a question about the likeliest one. A request with no place at all is a question without a path, because no plan exists to hold it.

### Close-out

`CLOSE_OUT.md` holds the commands and the failure cases of the leaving steps. These are committing by named path, stamping coverage last, confirming that no drift remains, and pushing the stamp with the commits it covers. A pre-commit hook of the project can abort the commit.
