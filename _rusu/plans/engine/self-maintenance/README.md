# Intent

## What & why

What a user says in a session is gone when the session ends. So the next agent makes the user say it again. What `_rusu/` states goes stale when the project changes. A stale statement reads exactly like a true one. The plans have coverage to flag this. The project manual and the conventions stay true only through the agents that read them.

Self-maintenance decides whether Rusu holds over a long time. A project whose `_rusu/` folder is kept true stays stable. In a project whose folder drifts, the folder steers every agent wrong with full confidence.

## Approach

Rusu is a context management system that maintains itself. An agent in a project is both the user of `_rusu/` and its maintainer.

Self-maintenance is about how to work in a project, and never about the project itself. How to work is written in the instructions. They are the engine, the project manual, the conventions, the runbook of the project and the user instructions. The plan folders say what the project is. The agent that works a plan keeps it true itself, as [recursive planning](../recursive-planning/README.md) states. An agent that becomes aware that the instructions need an update hands the update to a subagent. The subagent makes it. Every instruction is read cold by a later agent. So whoever writes one follows the manual on how to write instructions.

Self-maintenance decides where each kind of fact about a project lives. Each decision is written in the plan of the part it concerns, such as [project-md.md](../project-instructions/project-md.md) for the project manual.

# Plans

- [x] [updates.md](updates.md) -> how an agent becomes aware that the instructions need an update, who makes it and where it lands
- [x] [how-to-write-instructions.md](how-to-write-instructions.md) -> the manual an agent follows when it writes an instruction

# Cursor

No cursor yet.

# Open threads

No open threads yet.
