# Manuals

## What & why

An agent arrives cold and knows nothing of the plan system. It follows a rule it has read, and it skips a manual it judges irrelevant. So a rule that sits only in a linked manual is a rule some agents never see. One manual that held every procedure and every format would weigh on each session with detail it does not need.

The manuals of drift belong to [reconciling.md](reconciling.md), those of a cleanup to [cleanup/](cleanup/README.md), those of a session to [entering-and-leaving.md](entering-and-leaving.md), and those of git to [git/](git/README.md).

## Approach

### One authority

`INSTRUCTIONS.md` is the agent manual, and every session reads it. It carries every rule of the system. A linked manual adds the procedure, the format and the edge cases of one topic, and never introduces a rule the agent manual has not named. An agent follows a rule it has read, and it skips a linked manual whenever it judges that manual irrelevant. So an agent that reads only the agent manual is still safe.

Where two manuals differ, the agent manual holds and the other is rewritten to match.

### How much of a topic the agent manual holds

Each topic sits at one of these levels.

- **In full,** when every plan needs it. These are what a plan is, the timeless present, the writing style, the README, the plan `.md` file, the comparison of open threads, memory and questions, the lifecycle, navigation, restructuring, and the start and the end of a session.
- **A rule with a link,** when missing it causes silent or irreversible damage, or when its moment is a judgement the agent can fail to make. These are the memory file, the question channel, coverage, the split between code and plan, the drift report, git, and a plan that is the work itself.
- **A link alone,** when the situation is rare and its moment is visible in the folder. These are a very large drift report, markers that disagree, a cleanup pass and the setup of a clone.

### The linked manuals

- `CODE_BINDING.md` holds why coverage exists, the split between code and plan, where a fact lives, one concern per file, stamping, and the finished bar of a plan that describes code.
- `files/` holds the format of each file of a plan folder. `TEMPLATES.md` holds the empty files, `MEMORY.md` the entry format and what stays out, and `QUESTIONS.md` the file format and how a question is raised and resumed.

A plan that is the work itself has no manual of its own. Its section in the agent manual holds what differs for it. A plan is of that kind when it has no entry in a `coverage.json`.

### What the manuals leave open

The manuals describe the system an agent works in and leave the way of working to the agent. The lifecycle states what a plan is at each state and names no move between them. A freshly framed plan carries no step. Its `TBD` Approach says it is not designed, and its Open threads hold what to research.

A clear, mechanical reshape is the agent's to make. A reshape that is a real decision is raised as a question. Intake, drift and cleanup follow this one rule.

"Confirm", "ask" and "raise" have one meaning in every manual, which is to write the question in `QUESTIONS.md`.

### Examples

The manuals name no project. Their examples draw on a web application that stores files, with uploads, folders, a trash and a search.

## Open threads

- Whether one concern per file stays a numbered coverage rule in the agent manual or returns to prose.
