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

### The bridge to communication

How an agent asks the user is a part of the engine of its own, and [asking.md](../communication/asking.md) holds it. The agent manual holds only what a question means to a plan. The user wants "only a clear bridge" between the two, so the agent manual states no rule of asking and the manuals of communication name no marker.

The bridge is one section of the agent manual, "Questions about a plan". It links the entry file for the rules of asking, and holds these.

- **Which crossroads of plan work are the user's.** They are examples behind the one boundary of communication: a reshape whose right shape is not obvious, an ambiguous placement, directions that truly diverge, drift whose correct side is unclear, and the forks a large concern has the moment it is framed.
- **The path.** A question about a plan carries the plan folder or plan file it is about. It usually blocks that plan. A cleanup run also raises a suspicion about a slice that blocks nothing, and a reshape across several plans takes their nearest common parent.
- **The marker.** A question that blocks a step sets it to `[!]`. While the user is away the note names the question, as `awaiting answer to q-7f3a`, and the cursor of the folder points at it. While the user is there and leaves the question unanswered, the note names the decision. The marker travels up as any marker does. A question that blocks no open step is named in the Open threads of its plan, with its id.
- **Resuming.** On entering a plan the agent lists its questions with `rusu questions list --under`. It acts on an answered one, moves what it settled into the Approach, resolves the question and flips `[!]` to `[~]`. Resolving removes the answer, so the plan holds it first.
- **The order at the start of a session.** Drift comes first, then the questions without a path, then the request. No plan leads to a question without a path, so an answered one would wait unseen. The user said "Every session should pick them up when it starts, similar to DRIFT.md, asking the user whether or not to pick up the question(s)." So the agent names them and asks, and unlike drift they stay when the user says no. While the user is away nobody can be asked, so they stay as well. The order stands here and not in the entry file, because only this manual knows about drift.
- **The commit.** `_rusu/questions.json` is committed by its path, with the plan whose question was raised or resolved.

The other places of the agent manual that name a question, such as the Cursor, the Open threads and the report of drift, keep their one sentence and say "raise".

A cleanup run reads the answered questions of its area with `rusu questions list --answered --under` when it starts, and acts on each before it cleans.

### Examples

The manuals name no project. Their examples draw on a web application that stores files, with uploads, folders, a trash and a search.

## Steps

- [x] Rewrite the agent manual to the two cases and write the manual of each case. Bring every manual, prompt and template of `engine/`, `library/` and `setup/` that names `QUESTIONS.md` in line, with the plans that hold them.
- [ ] Rewrite the section on asking the user of the agent manual into the bridge, "Questions about a plan", and keep the order at the start of a session in Starting a session. Point the merge manual at communication for how a store merges.
