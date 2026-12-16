# Updates

## What & why

An agent learns that the instructions of a project need an update while it works on something else. The update competes with its task for attention. What the agent knows of the need is gone when the session ends.

How a plan stays true to the project it describes belongs to [recursive planning](../recursive-planning/README.md).

## Approach

The entry file, `AGENTS.md`, states that an agent in a project is both the user of `_rusu/` and its maintainer. The statement sits there because every session reads that file. [entry-files.md](../entry-files.md) owns it.

An agent becomes aware of a needed update in these ways.

- **Told directly.** The user says to remember something.
- **Told indirectly.** The user says something a later agent would make the user say again, such as "Don't ask me again" or a correction.
- **Caused.** The agent's own work makes a statement in the instructions false.
- **Found.** The agent reads a statement in the instructions that is already false.

Maintenance of the instructions is always delegated. The agent that becomes aware of a needed update never makes the update itself. It spawns a subagent the moment it becomes aware, tells the subagent what it saw, and goes on with its own task. So maintenance never clutters the task at hand. No agent weighs whether an update is worth its attention. The diagnosis belongs to the subagent, because the agent is the one that was corrected.

The subagent never saw the session. Understanding a problem can mean following what an agent did. So the manual tells its reader that the sessions of an agent are usually recorded on the local machine, and to read one when it helps. Where a session is recorded belongs to the agent tool and changes with it. So the manual names no path.

The subagent follows `SELF_MAINTENANCE.md`, a manual of the engine. The manual splits `_rusu/` into two kinds of knowledge. The plan folders say what the project is. The instructions say how to work in it. The manual is about keeping the instructions true, whoever reads it and however that reader came to it. It treats the instructions as one designed system, so every edit to them is system design. It sends its reader to the manual on how to write instructions.

The manual states that the runbook of the project is the project's own, although it stands beside the manuals of the engine. Where the runbook stands belongs to [project-md.md](../project-instructions/project-md.md).

Remembering is an update like any other. An update is an edit to an instruction the project already holds. Its home follows its reader.

- What holds in every session lives in the project manual.
- What holds for one kind of work lives in a convention.
- What holds for one user only lives in the user instructions. [user-instructions/](../user-instructions/README.md) owns them.
- What holds in every project lives in the engine, because agents in every project read it.

A statement is put where the agent who needs it is already reading, and it is put there once.

What an agent remembers lives in `_rusu/`, never in the memory its own tool keeps. That memory sits on one machine, and the next agent never sees it. The entry file and the manual both state this. So the agent that is told to remember reads it, and so does the subagent that writes the update. Where the tool turns that memory on by default, the settings the engine installs switch it off. [entry-files.md](../entry-files.md) owns those settings.

The manual has this order. It opens on why Rusu exists and on what an agent is. Then it states what Rusu is in a project, as two kinds of knowledge with the engine at the base of the instructions. Then it states what always holds between the project instructions and the user instructions. It gives the test for a statement that could belong to either. From that test the reader works out by its own judgement which side a statement belongs to. Then it states how the instructions lead an agent from file to file, and what a good system looks like. Last it states how the system is changed, and how a change is written and committed.

An update starts with understanding the problem. That means knowing where the problem happens, what causes it and where it sits in the system. The subagent reads the files the problem touches and the files that send an agent to them. Writing nothing is a valid end. The test is whether the next agent would make the same mistake. In doubt the small change is made, because a small change that is wrong is easy to fix later.

What is written down becomes permanent. Much of what a user says is meant for now. A no to a question often means not right now, so by default a no is written nowhere. A user who says no again and is tired of being asked means it to last. The subagent judges which of the two a statement is. In doubt it writes nothing.

An agent believes what it reads and goes only where it is led. So a good system has these properties.

- **It flows.** Each file leads an agent to the next at the moment it needs it.
- **It is true.** What the system says holds in the project.
- **It never contradicts itself.** Two statements contradict when an agent cannot follow both, or cannot tell which one wins.

A new rule that meets an old one rewrites the old one, so one rule remains. A note at the bottom of a file or a new notes file is read by nobody. The subagent writes what the user said, never a guess at what the user meant. A guess reads like a rule the user gave.

An edit to the project manual also follows the manual on writing it. A change to the project manual or to a convention updates the runbook of the project where the runbook depends on it.

The change is made without the user's help. A user of a project that runs on Rusu may not know how Rusu works. So a question about Rusu is one the user cannot answer. Whoever makes the change decides where a rule lives and how it is written. What the user wants belongs to the user. It is asked only when it cannot be worked out.

The manual speaks to whoever makes the change, and names neither a subagent nor a spawning agent. That reader follows the git rules of the manual on recursive planning.

## Steps

- [x] The rule in the entry file
- [x] `SELF_MAINTENANCE.md`

## Open threads

No open threads yet.
