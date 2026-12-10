# Entering and leaving

## What & why

Every session reads the agent manual, and it states the start and the end of a session in full. Two moments need detail that would weigh on every session that never reaches them. One is a request that no plan holds. The other is the commands of a close-out, with the ways they fail.

The steps themselves belong to the agent manual, which [manuals.md](../recursive-planning/manuals.md) owns.

## Approach

Every session passes through its start and its end, so the agent manual holds both in full. A linked manual holds only what a reader needs at the moment it acts.

### Intake

`INTAKE.md` takes a request that says nothing about where it belongs. It does two things in order.

- **Place.** The agent searches coverage and the plan prose for the terms of the request, then confirms a candidate by reading concerns from the top of the tree down. A request with several concerns lands in several places and is never forced under one plan.
- **Frame.** The request becomes a new child plan with its What & why stated and its Approach `TBD`. A small part becomes a plan `.md` file, and a large one becomes a plan folder. A large concern has its design forks raised in its `QUESTIONS.md` at framing. A framed plan carries no step.

Intake states the problem and stops. It proposes no approach unless the user asks for one.

An obvious place is taken and reported. An ambiguous place among known candidates is a question in the `QUESTIONS.md` of the likeliest one. A request with no place at all is asked of the user directly, because no plan exists to hold the question.

### Close-out

`CLOSE_OUT.md` holds the commands and the failure cases of the leaving steps: committing by named path, stamping coverage last, confirming that no drift remains, and pushing the stamp with the commits it covers. It also covers a shell that cannot reach the default `uv` cache.

It states no step the agent manual lacks.
