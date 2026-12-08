# How to write instructions

Part of [the engine](README.md).

## Scope

The manual that tells an agent how to write any text another agent reads cold to know how to act, such as a manual, a convention, a skill or a prompt.

The instructions of a project are written and rewritten by agents. An agent that writes one holds the whole context of its task, and the agent that reads it holds none. A list of steps ends at the first case its writer did not foresee. An agent with no limits cannot be trusted. A wrong instruction reads exactly like a right one.

## What exists

The manual is `HOW_TO_WRITE_INSTRUCTIONS.md` in the manuals of the engine. It treats writing an instruction as designing a box. The rules are the walls, and inside them the agent moves freely. The wording is the small part.

The manual has one section per part of that design, and each section ends with a check the writer runs alone.

- **The reader** is an agent that arrives cold and reads only the file it was pointed at.
- **The world** is the objects, their states and what always holds. A sentence is a wall and never a step.
- **The home of a fact** is one file, the one its readers open first.
- **Who decides** is the agent by default, with one boundary that marks what goes to the user.
- **The rule** is a property with its reason, the wrong action quoted, a test, and the likely excuse closed.
- **Staying true** means the manual holds only what its writer knows, does not age, and is checked by tooling where tooling can.
- **The prose** states facts, opens a section on its problem and holds its terms fixed.

## What is missing

A moment at which an agent is sent to the manual. A tie from the manual to the other parts of `_rusu/` that write instructions, such as the setup of a new project and the writing of a convention. A way to test whether the manual works.

## Approach

TBD.

## Steps

No steps yet.

## Open threads

- Whether the entry file or the agent manual names the manual, and at which moment.
- What else belongs to self-improvement beyond this manual.
