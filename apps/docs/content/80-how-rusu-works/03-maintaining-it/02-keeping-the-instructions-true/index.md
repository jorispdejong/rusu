# Keeping the instructions true

The way of working in a project changes, and the instructions in `_rusu/` go stale with it. Self-maintenance keeps everything in `_rusu/` true except the plan folders. An agent hands that upkeep to a subagent that follows `_rusu/docs/SELF_MAINTENANCE.md`, and goes on with its task.

## Handed to a subagent

An agent spawns a subagent the moment the user says something about how to work that holds beyond the session. It does the same when its work changes how work is done, and when it reads something false about how to work. It tells the subagent what it saw and goes on with its task. The subagent follows the manual of self-maintenance and makes the change. The plan folders are not part of it, because the agent that works a plan keeps it true itself.

## Where a change lands

Where a statement lives decides who reads it. `PROJECT.md` is read by every agent in every session. A convention is read by an agent doing that kind of work. `USER.md` is read by the agents of one user. The engine is read by agents in every project. A statement is put where the agent who needs it already reads, and it is put there once.

## Changing it

The subagent first understands the problem. It reads the files the problem touches and the files that send an agent to them. When a new rule meets an old one, it rewrites the old one, so one rule remains. What is written down becomes permanent, and much of what a user says is meant for now. A no to a question is often a not right now, so in doubt the subagent writes nothing. It makes the change without the user's help, and asks only when it cannot tell what the user wants.

## In depth

- [How to write instructions](/how-rusu-works/maintaining-it/keeping-the-instructions-true/how-to-write-instructions): what makes an instruction one that an agent follows.
