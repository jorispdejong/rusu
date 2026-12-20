# How to write instructions

## What & why

An instruction is any text an agent reads cold to know how to act, such as a manual, a convention, a skill or a prompt. The instructions of a project are written and rewritten by agents. An agent that writes one holds the whole context of its task. The agent that reads it holds none. A list of steps ends at the first case its writer did not foresee. An agent with no limits cannot be trusted. A wrong instruction reads exactly like a right one.

## Approach

The manual is `HOW_TO_WRITE_INSTRUCTIONS.md` in the manuals of the engine. It treats writing an instruction as designing a box. The rules are the walls. Inside them the agent moves freely. The wording is the small part.

The manual has one section per part of that design. Each section ends with a check the writer runs alone.

- **The reader** is an agent that arrives cold and reads only the file it was pointed at.
- **The world** is the objects, their states and what always holds. A sentence is a wall and never a step.
- **The home of a fact** is one file, the one its readers open first. What holds in every project is kept apart from what one project chooses.
- **Who decides** is the agent by default, with one boundary that marks what goes to the user. A manual that parks a decision is written after the rules of asking in the entry file and the manual of the user who is away. A manual of work the user started says "ask the user directly" and names no tool of a harness.
- **The rule** is a property with its reason, the wrong action quoted, a test, and the likely excuse closed.
- **Staying true** means the manual holds only what its writer knows, does not age, and is checked by tooling where tooling can. Whoever finds a wrong sentence fixes it. The manual obeys its own rules.
- **The prose** states facts, opens a section on its problem and holds its terms fixed.

An agent reaches the manual at the moment it writes an instruction. Every manual of the engine that has its reader write one sends that reader here first. Those are the manual on self-maintenance, the manuals on writing the project manual and on creating a convention, and the manual on upgrading the engine.

## Steps

- [x] `HOW_TO_WRITE_INSTRUCTIONS.md`
- [x] The manuals of the engine that send an agent to it
- [+] A way to test whether the manual works

## Open threads

No open threads yet.
