# Updates

## What & why

An agent learns that `_rusu/` needs an update while it works on something else. The update competes with its task for attention, and what the agent knows of the need is gone when the session ends.

How a plan stays true to the code it describes belongs to [recursive planning](../recursive-planning/README.md).

## Approach

Rusu is a context management system that maintains itself. An agent in a project is both the user of `_rusu/` and its maintainer. The entry file, `AGENTS.md`, says so, because every session reads it. [entry-files.md](../entry-files.md) owns that file.

Maintenance of `_rusu/` is always delegated. The agent that becomes aware that the folder needs an update never makes the update itself. It spawns a subagent the moment it becomes aware, tells the subagent what it saw, and goes on with its own task. The subagent never saw the session, so the brief carries its evidence. That is the user's words, what the agent did and what it had read. The agent does not diagnose, because it is the one that was corrected. So maintenance never clutters the task at hand, and no agent weighs whether an update is worth its attention.

The subagent follows `SELF_MAINTENANCE.md`, a manual of the engine. The manual states how `_rusu/` is maintained, whoever reads it and however that reader came to it. It treats `_rusu/` as a designed system, so every edit to it is system design. It sends its reader to the manual on how to write instructions, and its objective is a coherent `_rusu/` system.

An agent becomes aware in these ways.

- **Told directly.** The user says to remember something.
- **Told indirectly.** The user says something a later agent would make the user say again, such as "Don't ask me again" or a correction.
- **Caused.** The agent's own work makes a statement in the folder false.
- **Found.** The agent reads a statement in the folder that is already false.

Remembering has no store of its own. An update is an edit to a file the folder already holds, and the home follows the reader. An agent never saves anything to the memory its own tool keeps, because that memory sits on one machine and the next agent never sees it.

- What holds in every session lives in the project manual.
- What holds for one kind of work lives in a convention.
- What is about one part of the project lives in the plan of that part.
- A value a command of `rusu` reads lives in `_rusu/project.toml`.
- What holds for one user only lives in the user instructions. [user-instructions.md](../user-instructions.md) owns them.

The manuals of the engine hold how Rusu itself works, and never a fact about one project. An edit to them improves the engine. It is made when a manual is wrong, unclear or silent. A project may rewrite its copy of the engine. The parts of the engine fit into one another, and that fit silently rules out many cases. An edit to one part can bring back a case that another part relied on never meeting. So before an edit to the engine, the subagent finds everything that rests on the part it changes.

The manual has this order. It opens on why Rusu exists and on what an agent is. Then it states what Rusu is in a project, as a designed system with the engine at its base. Then it states how that system holds together, what a good system looks like, and last how it is changed.

One update has these parts.

- **Understanding.** The subagent places the brief in the whole of `_rusu/`. It finds where the update sits and which flows it touches. A brief that adds or removes a convention is understood once those flows are known.
- **Whether it is worth fixing.** The test is whether a cold agent in a similar session makes the same mistake. Writing nothing is a valid end.
- **The change, by its reach.** A change is measured by how far it reaches through the system, and never by the size of the edit. A sharpened sentence can reach further than an added one. In doubt the conservative change is made. A bold change is made only when it serves the system. A later agent treats what is written as true, so a small change that is wrong is corrected more easily than a large one.

An update never adds tension. Tension is two statements that a cold reader cannot both obey, or cannot rank. A bold change serves the system when the conservative one leaves tension standing.

How `_rusu/` is organized is decided by the subagent and is never put to the user, who very likely does not know how Rusu works inside. What the user wants belongs to the user, when neither the brief nor the repository shows it. The subagent makes no edit on it.

The subagent leaves its edits uncommitted, and the agent that spawned it commits them by named path. Its last message is a report to that agent. The report names each file it edited, what was not written and why, and each decision that waits on the user.

## Steps

- [x] The rule in the entry file
- [x] `SELF_MAINTENANCE.md`
- [ ] A self-maintenance run in a real project

## Open threads

- A subagent that maintains reads the rule on delegating in the entry file. No file tells it that it makes the update itself.
- That the subagent leaves its edits uncommitted and ends on a report is stated in no manual.
- The agent that works a plan updates that plan itself, as the manual on recursive planning states. Where that ends and delegated maintenance begins is not stated.
- Whether the agent passes the report on to the user. The entry file does not say.
- The entry file does not tell the agent to commit what the subagent edited, or to stamp coverage after it.
- The entry file tells the agent to say what it saw and keeps a brief to a few sentences. The evidence of a session can be longer than that.
- A fact that holds for one user only has no home in the manual until [user-instructions.md](../user-instructions.md) is designed.
- Whether an agent that is told to remember writes without asking.
- The rule against an agent tool's own memory is stated in the manual, which only the subagent reads. The agent that is told to remember reads the entry file, and that file does not state it.
- Where a project's own value for one kind of work lives, such as the command that runs a script, a test account or the tracing settings. The templates of the library send such a value to the project manual, which settles its home before the project has one.
- A no to a convention writes nothing, so the question returns in the next session. How a no holds beyond one session is not stated.
- An agent asks about a convention whose part of the stack is gone only when it comes across one. Nothing sends an agent to look.
- How a convention that holds for one area of a project states its scope.
- What a convention brings beyond its text, such as a staged-file rule, a check or access to an outside tool, and who sets that up.
