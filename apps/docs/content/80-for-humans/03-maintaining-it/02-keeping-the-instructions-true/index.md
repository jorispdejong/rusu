# Keeping the instructions true

In a project that runs on Rusu, the project explains itself to every agent, and every agent keeps that explanation true. What a user says in a session is gone when the session ends. What `_rusu/` states goes stale when the project changes, and a stale statement reads exactly like a true one. So the agents keep the folder true themselves. This upkeep is self-maintenance. It covers everything in `_rusu/` except the plan folders, which the agent that works a plan keeps true itself.

## Why we need Rusu

Every file is written next to existing files, and copies them: their shape, their naming and their level of care. So the files already in a project are the precedent that every next change is measured against.

A careless line is copied into the next file, and that copy is copied again. Mess is not a cost paid once. It compounds, because it authors the next mess. Care compounds in the same way, which is why the precedent is kept true.

## What good looks like

An agent is led to what it reads. `AGENTS.md` sends it to `PROJECT.md`, to the manual of the plan folders and to `USER.md`, and from there each file says when to open the next. A file that nothing points to is never read. So where a statement lives decides who reads it.

An agent believes what it reads, and copies it. It cannot tell a stale statement from a true one, and it cannot ask which of two instructions was meant. So three things hold. The system flows, and each file leads an agent to the next at the moment it needs it. What the system says is true. The system never contradicts itself, so one question has one rule.

## Self-maintenance at work

An agent learns that an instruction needs a change while it works on something else. `AGENTS.md` names three moments. The user says something about how to work here that holds beyond the session. The agent's work changes how work is done here. The agent reads something false about how to work here.

At that moment the agent spawns a subagent and goes on with its own task. It tells the subagent what it saw, in a few neutral sentences. The brief adds only what no file holds, and points to the rest. The subagent follows `SELF_MAINTENANCE.md`, a manual of the engine.

The subagent first understands the problem. It reads the files the problem touches, and the files that send an agent to them. Then it judges whether the change is worth making, by asking whether the next agent would make the same mistake.

A new rule that meets an old one rewrites the old one, so one rule remains. When the user says "Use bun, never npm.", the rule that says `npm install` is rewritten to say `bun install`, and no second rule is added beside it. A note added at the bottom of a file is read by nobody. A change to `PROJECT.md` or a convention can change what a fresh clone needs. Then the subagent also updates `SET_UP_THIS_PROJECT.md`, [the runbook](/for-humans/what-a-project-holds/project-instructions#what-projectmd-holds) of the project. A fresh clone installs with bun too, so the install step there is rewritten the same way. In doubt, the subagent makes the small change, because a small change that is wrong is easy to fix later. How `_rusu/` is organized is the subagent's call, and it never asks the user where a rule should live. What the user wants is the user's call.

## In depth

- [How to write instructions](/for-humans/maintaining-it/keeping-the-instructions-true/how-to-write-instructions): every change is an instruction that a later agent follows, and this is how one is written.
