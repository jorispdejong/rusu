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

The `_rusu/` folder is a living system. An agent that becomes aware that the folder needs an update is routed through one manual of the engine from that moment, `SELF_MAINTENANCE.md`. The manual opens by saying that self-maintenance is what keeps Rusu stable and that it is taken seriously.

The rule that sends an agent to the manual lives in the entry file, `AGENTS.md`, because every session reads it. It says in a few sentences that Rusu is a living system, and it names the moments at which an agent reads the manual.

The agent that became aware does not make the update itself. It spawns a subagent that picks up the self-maintenance, and it keeps its own task. It briefs the subagent on what might need updating. The subagent follows the manual on how to write instructions, and its objective is a coherent `_rusu/` system.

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

- The words of the rule in the entry file.
- What the brief holds, since the subagent knows only what the brief says.
- When the subagent is spawned. A statement an agent's own work makes false is only settled when that work is done.
- Who puts a question to the user, such as removing a convention. A subagent has no way to ask.
- What an agent does in a tool that has no subagents.
- Whether the subagent reports what it changed, and whether the agent passes that on to the user.
- Whether an agent that is told to remember writes without asking.
- Whether a remembered thing is always the project's, or one person's preference needs a home that is not committed.
- An agent tool keeps a memory of its own per machine. Whether the manual says that a thing to remember goes into `_rusu/` and never there.
