# Raising and resuming a question

[INSTRUCTIONS.md](../INSTRUCTIONS.md) states the rules of the question channel. This manual holds the file format and the procedure.

## The file

`QUESTIONS.md` sits beside the plan `.md` files it concerns. One file covers every plan beside it, so it can hold several questions. It exists only while a question is open, and its presence means work there waits for the user.

The file is a whiteboard, not a log. A resolved question is removed and never archived.

## The format

```md
# Q<N>

<problem statement>

<question>

<options>

**Answer:**
```

For example:

```md
# Q1

`readonly.md` describes how a file is taken in and how it is made searchable. These are two separate jobs, and the file has grown long.

Should `readonly.md` split into a plan for each job?

- **Option 1:** split into two plan `.md` files under a new `readonly/` folder
- **Option 2:** keep it as one plan `.md` file

**Answer:**
```

An empty `**Answer:**` is an open question. Prose under it is an answered one.

## The problem statement

The reader of a question often does not know the details of the concern. So the question opens with a very short statement of the problem in plain words. It uses no terminology, because the reader lacks the context that gives a term its meaning.

## The options

The options are the plausible directions, stated neutrally. "How should chat history persist: on the server per user, in the browser only, or not at all?" states a crossroad. "I'll store it in the database keyed by user" answers one, and that is solutioning nobody asked for. A question carries no recommendation.

## Raising a question

1. Write the question into the `QUESTIONS.md` beside the plan, with an empty `**Answer:**`.
2. Set the blocked step to `[!]` with the note `awaiting answer in QUESTIONS.md`.
3. Propagate the marker to the parent, and keep walking up while the change is visible.
4. Point the cursor of the plan folder at `QUESTIONS.md`.
5. Continue on any work the question does not block.
6. Name the question at the end of your reply, in the same neutral words, so a user who is there can answer in the chat.

## Resuming a blocked step

Read `QUESTIONS.md` and handle each question. An answer the user gives in the chat is handled like one written in the file.

- **Answered.** Act on it. Remove the question from the file and leave any open ones. Fold what it settled into the plan: the decision into the Approach, and its reasoning into `MEMORY.md` only when it clears the memory bar. When this unblocks the step, flip `[!]` to `[~]` and propagate.
- **Unanswered.** The work it blocks stays closed. Do not start it, do not improvise the decision, and do not route around it to another part of the same step. Report that the plan hinges on the answer.

Delete `QUESTIONS.md` once it is empty.
