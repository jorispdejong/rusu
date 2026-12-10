# Self-maintenance

Part of [the engine](README.md).

## Scope

How the `_rusu/` folder of a project stays true while the project changes, and how what a user tells an agent outlives the session. How a plan stays true to the code it describes belongs to [recursive-planning/](recursive-planning/README.md).

What a user says in a session is gone when the session ends, so the next agent makes the user say it again. What `_rusu/` states goes stale when the project changes, and a stale statement reads exactly like a true one. The plans have coverage to flag this. The project manual and the conventions have nothing.

Self-maintenance decides whether Rusu holds over a long time. A project whose `_rusu/` folder is kept true stays stable. A project whose folder drifts is steered wrong by it with full confidence.

## What exists

To be filled in.

## What is missing

The manual, and the rule that sends an agent to it.

## Approach

The `_rusu/` folder is a living system. An agent that becomes aware that the folder needs an update is routed through one manual of the engine from that moment. The manual opens by saying that self-maintenance is what keeps Rusu stable and that it is taken seriously. It then says what to do.

An agent becomes aware in these ways.

- **Told directly.** The user says to remember something.
- **Told indirectly.** The user says something a later agent would make the user say again, such as "Don't ask me again" or a correction.
- **Caused.** The agent's own work makes a statement in the folder false.
- **Found.** The agent reads a statement in the folder that is already false.

Remembering has no store of its own. An update is an edit to a file the folder already holds, and the home follows the reader.

- What holds in every session lives in the project manual.
- What holds for one kind of work lives in a convention.
- What is about one part of the project lives in the plan of that part.
- A value a script reads lives in `_rusu/project.toml`.

## Steps

No steps yet.

## Open threads

- The name of the manual. The drawing calls it `SELF_MAINTENANCE.md`.
- Where the rule lives that sends an agent to the manual, since every session has to read it.
- Whether an agent that is told to remember writes without asking and reports what it wrote.
- Whether a remembered thing is always the project's, or one person's preference needs a home that is not committed.
- An agent tool keeps a memory of its own per machine. Whether the manual says that a thing to remember goes into `_rusu/` and never there.
