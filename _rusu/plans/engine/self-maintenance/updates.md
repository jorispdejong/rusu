# Updates

## What & why

An agent learns that `_rusu/` needs an update while it works on something else. The update competes with its task for attention, and what the agent knows of the need is gone when the session ends.

How a plan stays true to the code it describes belongs to [recursive planning](../recursive-planning/README.md).

## Approach

Rusu is a context management system that maintains itself. An agent in a project is both the user of `_rusu/` and its maintainer. The entry file, `AGENTS.md`, says so, because every session reads it. [entry-files.md](../entry-files.md) owns that file.

Self-maintenance is about how to work in a project, and never about the project itself. It covers the engine, the project manual and the conventions. The plan folders say what the project is, and the agent that works a plan keeps it true itself, as the manual on recursive planning states.

Maintenance of how to work is always delegated. The agent that becomes aware that it needs an update never makes the update itself. It spawns a subagent the moment it becomes aware, tells the subagent what it saw, and goes on with its own task. The subagent never saw the session. Understanding a problem can mean following what an agent did, so the manual tells its reader that the sessions of an agent are usually recorded on the local machine, and points above all at the session that led to the change. The manual names no path, because where a session is recorded belongs to the agent tool and changes with it. The agent does not diagnose, because it is the one that was corrected. So maintenance never clutters the task at hand, and no agent weighs whether an update is worth its attention.

The subagent follows `SELF_MAINTENANCE.md`, a manual of the engine. The manual splits `_rusu/` into two kinds of knowledge. The plan folders say what the project is. The instructions say how to work in it, and the manual is about keeping those true, whoever reads it and however that reader came to it. It treats the instructions as one designed system, so every edit to them is system design. It sends its reader to the manual on how to write instructions.

An agent becomes aware in these ways.

- **Told directly.** The user says to remember something.
- **Told indirectly.** The user says something a later agent would make the user say again, such as "Don't ask me again" or a correction.
- **Caused.** The agent's own work makes a statement in the folder false.
- **Found.** The agent reads a statement in the folder that is already false.

Remembering has no store of its own. An update is an edit to a file the folder already holds, and the home follows the reader. An agent never saves anything to the memory its own tool keeps, because that memory sits on one machine and the next agent never sees it. The entry file and the manual both state it, so the agent that is told to remember and the subagent that writes each read it. The settings the engine installs also switch that memory off where the tool offers it by default, and [entry-files.md](../entry-files.md) owns them.

- What holds in every session lives in the project manual.
- What holds for one kind of work lives in a convention.
- What holds for one user only lives in the user instructions. [user-instructions.md](../user-instructions.md) owns them.

The manuals of the engine hold how Rusu itself works, and never a fact about one project. An edit to them improves the engine. It is made when a manual is wrong, unclear or silent. A project may rewrite its copy of the engine.

The manual has this order. It opens on why Rusu exists and on what an agent is. Then it states what Rusu is in a project, as a designed system with the engine at its base. Then it states how that system holds together, what a good system looks like, and last how it is changed.

An update starts with understanding the problem. That is where it happens, what causes it and what its place is in the system. The subagent reads the files the problem touches and the files that send an agent to them. Writing nothing is a valid end, and the test is whether the next agent would make the same mistake. In doubt the small change is made, because a small change that is wrong is easy to fix later.

The system never contradicts itself. Two statements contradict when an agent cannot follow both, or cannot tell which one wins.

The change is made without the user's help. A user of a project that runs on Rusu may not know how Rusu works, so a question about Rusu is one the user cannot answer. Where a rule lives and how it is written is decided by whoever makes the change. What the user wants belongs to the user, and is asked only when it cannot be told.

The manual names no subagent and no spawning agent. It speaks to whoever makes the change, and that reader follows the git rules of the manual on recursive planning.

## Steps

- [x] The rule in the entry file
- [x] `SELF_MAINTENANCE.md`
- [ ] A self-maintenance run in a real project

## Open threads

- A fact that holds for one user only has no home in the manual until [user-instructions.md](../user-instructions.md) is designed.
- Where a project's own value for one kind of work lives, such as the command that runs a script, a test account or the tracing settings. The templates of the library send such a value to the project manual, which settles its home before the project has one.
- A no to a convention writes nothing, so the question returns in the next session. How a no holds beyond one session is not stated.
- An agent asks about a convention whose part of the stack is gone only when it comes across one. Nothing sends an agent to look.
- How a convention that holds for one area of a project states its scope.
- What a convention brings beyond its text, such as a staged-file rule, a check or access to an outside tool, and who sets that up.
