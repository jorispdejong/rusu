# Intent

## What & why

What a user says in a session is gone when the session ends, so the next agent makes the user say it again. What `_rusu/` states goes stale when the project changes, and a stale statement reads exactly like a true one. The plans have coverage to flag this. The project manual and the conventions have nothing.

Self-maintenance decides whether Rusu holds over a long time. A project whose `_rusu/` folder is kept true stays stable. A project whose folder drifts is steered wrong by it with full confidence.

## Approach

Rusu maintains itself. An agent in a project is both the user of `_rusu/` and its maintainer.

An agent that becomes aware that the folder needs an update hands the update to a subagent, and the subagent makes it. Every file in the folder is an instruction to a later agent. So whoever writes into the folder follows the manual on how to write instructions.

Self-maintenance decides where each kind of fact about a project lives. What it decides is written in the plan of the part it concerns, such as [project-md.md](../project-instructions/project-md.md) for the project manual.

# Plans

- [~] [updates.md](updates.md) -> how an agent becomes aware that `_rusu/` needs an update, who makes it and where it lands
- [~] [how-to-write-instructions.md](how-to-write-instructions.md) -> the manual an agent follows when it writes an instruction

# Cursor

[updates.md](updates.md) is next, with its open threads on where each kind of fact about a project lives and who decides it. It also waits for a run in a real project. [how-to-write-instructions.md](how-to-write-instructions.md) waits on a moment at which an agent is sent to the manual.

# Open threads

No open threads yet.

# Supporting docs

- To see how an agent becomes aware that `_rusu/` needs an update and where it is routed, open [self-maintenance.html](_docs/self-maintenance.html) in a browser.
- To see a manual drawn as a box with walls, open [how-to-write-instructions.html](_docs/how-to-write-instructions.html) in a browser.
