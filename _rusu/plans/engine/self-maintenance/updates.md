# Updates

## What & why

An agent learns that `_rusu/` needs an update while it works on something else. The update competes with its task for attention, and what the agent knows of the need is gone when the session ends.

How a plan stays true to the code it describes belongs to [recursive planning](../recursive-planning/README.md).

## Approach

Rusu is a context management system that maintains itself. An agent in a project is both the user of `_rusu/` and its maintainer. The entry file, `AGENTS.md`, says so, because every session reads it. [entry-files.md](../entry-files.md) owns that file.

Maintenance of `_rusu/` is always delegated. The agent that becomes aware that the folder needs an update never makes the update itself. It spawns a subagent the moment it becomes aware, tells the subagent what it saw, and goes on with its own task. So maintenance never clutters the task at hand, and no agent weighs whether an update is worth its attention.

The subagent follows `SELF_MAINTENANCE.md`, a manual of the engine. The subagent is its only reader. The manual opens by saying that self-maintenance is what keeps Rusu stable and that it is taken seriously. It says that the subagent makes the update itself, so the rule on delegating does not send it on to a further subagent. It sends the subagent to the manual on how to write instructions, and its objective is a coherent `_rusu/` system.

An agent becomes aware in these ways.

- **Told directly.** The user says to remember something.
- **Told indirectly.** The user says something a later agent would make the user say again, such as "Don't ask me again" or a correction.
- **Caused.** The agent's own work makes a statement in the folder false.
- **Found.** The agent reads a statement in the folder that is already false.

Remembering has no store of its own. An update is an edit to a file the folder already holds, and the home follows the reader. An agent never saves anything to the memory its own tool keeps, because that memory sits on one machine and the next agent never sees it.

- What holds in every session lives in the project manual.
- What holds for one kind of work lives in a convention.
- What is about one part of the project lives in the plan of that part.
- A value a script reads lives in `_rusu/project.toml`.

## Steps

- [x] The rule in the entry file
- [x] `SELF_MAINTENANCE.md`
- [ ] A self-maintenance run in a real project

## Open threads

- Who puts a question to the user, such as removing a convention. A subagent has no way to ask.
- The agent that works a plan updates that plan itself, as the manual on recursive planning states. Where that ends and delegated maintenance begins is not stated.
- Whether the subagent reports what it changed, and whether the agent passes that on to the user.
- Whether an agent that is told to remember writes without asking.
- Whether a remembered thing is always the project's, or one person's preference needs a home that is not committed.
- The rule against an agent tool's own memory is stated in the manual, which only the subagent reads. The agent that is told to remember reads the entry file, and that file does not state it.
- Where a project's own value for one kind of work lives, such as the command that runs a script, a test account or the tracing settings. The templates of the library send such a value to the project manual, which settles its home before the project has one.
- A no to a convention writes nothing, so the question returns in the next session. How a no holds beyond one session is not stated.
- An agent asks about a convention whose part of the stack is gone only when it comes across one. Nothing sends an agent to look.
- How a convention that holds for one area of a project states its scope.
- What a convention brings beyond its text, such as a staged-file rule, a check or access to an outside tool, and who sets that up.
