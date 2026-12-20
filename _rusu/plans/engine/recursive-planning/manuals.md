# Manuals

## What & why

An agent arrives cold and knows nothing of the plan system. It follows a rule it has read, and it skips a manual it judges irrelevant. So a rule that sits only in a linked manual is a rule some agents never see. One manual that held every procedure and every format would weigh on each session with detail it does not need.

The manuals of drift belong to [reconciling.md](reconciling.md), those of a cleanup to [cleanup/](cleanup/README.md), those of a session to [entering-and-leaving.md](entering-and-leaving.md), and those of git to [git/](git/README.md).

## Approach

The manuals of recursive planning sit in `_rusu/docs/recursive-planning/`. The name keeps them apart from `_rusu/plans/`, which holds the plans themselves.

### One authority

`INSTRUCTIONS.md` is the agent manual, and every session reads it. It carries every rule of the system. A linked manual adds the procedure, the format and the edge cases of one topic, and never introduces a rule the agent manual has not named. So an agent that reads only the agent manual is still safe.

Where two manuals differ, the agent manual holds and the other is rewritten to match.

### How much of a topic the agent manual holds

Each topic sits at one of these levels.

- **In full,** when every plan needs it. These are what a plan is, the timeless present, the writing style, the README, the plan `.md` file, the comparison of open threads, memory and questions, the lifecycle, navigation, restructuring, a plan that is the work itself, and the start and the end of a session.
- **A rule with a link,** when missing it causes silent or irreversible damage, or when its moment is a judgement the agent can fail to make. These are the memory file, asking the user, coverage, the split between code and plan, the drift report and git.
- **A link alone,** when the situation is rare and its moment is visible in the folder. These are a very large drift report, markers that disagree, a cleanup pass and the setup of a clone.

### The linked manuals

- `CODE_BINDING.md` holds why coverage exists, the split between code and plan, where a fact lives, one concern per file, stamping, and the finished bar of a plan that describes code.
- `files/` holds the format of each file of a plan folder. `TEMPLATES.md` holds the empty files, and `MEMORY.md` the entry format and what stays out.
- `questions/` holds the manual of each case of asking the user. `USER_THERE.md` holds asking in the chat, folding the answer in, and a question that waits from an earlier session. `USER_AWAY.md` holds raising a question with its keys and a worked example, and the marker it sets.

A plan that is the work itself has no manual of its own. Its section in the agent manual holds what differs for it. A plan is of that kind when it has no entry in a `coverage.json`.

### What the manuals leave open

The manuals describe the system an agent works in and leave the way of working to the agent. The lifecycle states what a plan is at each state and names no move between them. A freshly framed plan carries no step. Its `TBD` Approach says it is not designed, and its Open threads hold what to research.

A clear, mechanical reshape is the agent's to make. A reshape that is a real decision is raised as a question. Intake, drift and cleanup follow this one rule.

### How an agent asks the user

Some decisions are the user's. An agent reaches the user in the chat, or through a question that waits, as [questions.md](questions.md) holds. Which of the two it takes follows from whether the user is there. What the question is about does not decide it.

**Presence is declared.** An agent cannot sense whether the user is there. The user is there unless the prompt of the session says they are away. The user said "The default can be that a user is there and other it is mentioned in the prompt that the user is not there." A prompt for unattended work, such as the one that starts a cleanup run, says the user is away. A subagent is never with the user. It reports its question to the agent that started it, and that agent asks or raises.

**Each case has a manual of its own.** The user said "those should probably be two separate instruction files as to not give unnecessary information when in one of the two scenarios." The agent manual says which of the two to read, and an agent reads only that one.

- **The user is there.** The agent asks in the chat, in the shape of a question: the problem, the question and the neutral options. It folds the answer into the plan at once. A question the user leaves unanswered is not stored. The step it blocks takes `[!]` with a note that names the decision, as any blocked step does, and a later agent that reaches the crossroad asks again. The user said "Once presence is assumed, the chat questions that were unanswered, were unanswered for a reason." A question that waits from an earlier session is put to the user in the chat, and is resolved once its answer is in the plan.
- **The user is away.** The agent raises the question with `rusu questions raise`. When the question blocks a plan, the agent sets the `[!]` marker with the note that names the question, propagates it, and points the cursor at it. It goes on with the work the question does not block, and names each question it raised in its final report.

**The agent manual holds what both cases share.**

- What counts as the user's decision. The agent decides by default, and one boundary marks what goes to the user: a decision whose right outcome the work itself cannot show. The manual names the common ones as examples, such as reshaping a tree whose right shape is not obvious and choosing between directions that truly diverge.
- Ease is no permission to answer. A crossroad stays the user's when one direction looks cheap or easy to undo.
- How a question is written. It is neutral and recommends no option. Its problem is in plain words, for a reader who lacks the context. A question without a path stands alone, so its problem says what each answer leads to. The header belongs to a question that waits, because it names the question in a list, so the manual of the user who is away holds it.
- A question about one user is raised as the user's own, so it stays out of git.
- An unanswered question closes the work it blocks.
- How an agent resumes. It reads the questions of the plan it enters with `rusu questions list --under`. It acts on an answered one, moves what it settled into the Approach, resolves the question and flips `[!]` to `[~]`.
- How a question without a path is met. No plan leads to it, so an answered one would wait unseen. Every session lists them at its start with `rusu questions list --no-path`. The user said "Every session should pick them up when it starts, similar to DRIFT.md, asking the user whether or not to pick up the question(s)." So the agent names them and asks, and unlike drift they stay when the user says no. While the user is away nobody can be asked, so they stay as well.

"Confirm", "ask" and "raise" have one meaning in every manual, which is to put the question to the user the way the case of the session says. So a manual never names the chat or the command itself.

A question that a manual sends to the user directly follows the same two cases. Such a question is about a request with no place in the tree, about how to work in the project, such as taking a convention, or about one user. When the user is away it is raised without a path.

The setup of a project is the one exception. The user is present throughout, so its prompt has the agent ask everything directly, as [project-setup.md](../project-instructions/project-setup.md) holds.

A cleanup run reads the answered questions of its area with `rusu questions list --answered --under` when it starts, and acts on each before it cleans.

### Examples

The manuals name no project. Their examples draw on a web application that stores files, with uploads, folders, a trash and a search.

## Steps

- [x] Rewrite the agent manual to the two cases and write the manual of each case. Bring every manual, prompt and template of `engine/`, `library/` and `setup/` that names `QUESTIONS.md` in line, with the plans that hold them.
