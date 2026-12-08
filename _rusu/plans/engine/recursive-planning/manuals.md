# Manuals

Part of [recursive planning](README.md).

## Scope

The manuals that state the plan system to an agent: the agent manual, the manual for a plan that describes code, the formats of the files in a plan folder, and the design document for whoever maintains the system. The manuals of drift belong to [reconciling.md](reconciling.md), those of a cleanup to [cleanup/](cleanup/README.md), and those of a session to [the session](../session/README.md).

## Approach

### One authority

`INSTRUCTIONS.md` is the agent manual, and every session reads it. It carries every rule of the system. A linked manual adds the procedure, the format and the edge cases of one topic, and never introduces a rule the agent manual has not named. So an agent that reads only the agent manual is still safe.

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

### The design document

`DESIGN.md` is written for a person who maintains the system, and no manual sends an agent to it. It holds the reasoning behind the shape of the system and the inner workings of the tooling, including the constraints the code obeys. It states no format and no rule an agent follows. Where it touches one, it links to the manual that owns it, so the two cannot disagree.

### Examples

The manuals name no project. Their examples draw on a web application that stores files, with uploads, folders, a trash and a search.

## Open threads

- Whether one concern per file stays a numbered coverage rule in the agent manual or returns to prose.
