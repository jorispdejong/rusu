# Conventions

## What & why

A project has its own rules on how it is built, such as how Python is written, how a screen is designed or how work is tracked. An agent that arrives cold knows none of them. A rule that sits where the agent does not look is broken. The stack of a project changes, so its rules change with it.

The templates a convention can start from belong to [the library](../../library/README.md).

## Approach

A convention says how a part of the repository is built, such as how Python is written, how a screen is designed or how work is tracked. Some conventions reach outside the repository, to a design tool, an issue tracker or the remote.

A convention reaches an agent through [the project manual](project-manual.md), in one of these ways.

- **Stated in full in the project manual.** Every session reads that file, so the rule is in front of the agent with no link to follow. The rule is a section of its own there. This is for a rule an agent on any work can break, such as how the project uses git.
- **Behind a line in the project manual.** The convention is one file in the flat folder `_rusu/conventions/`. Its line names the moment to read it and links to the file. This is for a rule that matters only in some work, such as how one framework is used.

The test is whether an agent that never opens the file does harm. When it does, the rule is stated in full. A rule behind a link is broken by every reader who skips the link.

The lines are prose, and no tooling fires them. The prompt hook of [entry-files.md](../entry-files.md) sends the agent to them before it writes code.

The conventions are a living set. A part of the stack that arrives brings its conventions, and a part that leaves takes them out.

A `_docs/` folder inside a plan folder holds material for that one plan and no convention.

### Entering a project

A convention reaches a project from a template in the library, from the developer's own documents, or from something the developer tells the agent to remember. None of them is copied in. An agent writes each one into the project, following the manual on how to write instructions.

### A part of the stack arrives

The rules on how conventions enter and leave a project are stated in the Conventions section of its project manual, short and in full. Every session reads that file, so they need no manual of their own. The project manual a project starts with carries them.

The section holds one fixed line. It fires before an agent writes code in a language, a framework or a tool that no line of the section names, and it sends the agent to the library. So a missing line is the signal, and it comes before the first code of that part is written.

The agent lists the library through the binary, as [library/reach.md](../../library/reach.md) states.

- **A template fits.** The agent asks the user whether to take it, together with the templates it needs. On a yes the agent writes them into the project. On a no nothing is written.
- **No template fits.** The agent asks the user whether a convention should be researched and written into the project. On a no nothing is written. On a yes the agent follows `CREATE_NEW_CONVENTIONS.md`, a manual of the engine. It tells the agent to research the part online and to write the convention itself, following the manual on how to write instructions. It leaves what to read and how deep to go to the agent, and it says the convention states rules and is no report of the research.

### A part of the stack leaves

An agent that finds a convention whose part of the stack the repository no longer holds asks the user whether to remove it. On a yes the file and its line go. On a no the convention stays.

### The questions

Taking a template, researching a convention and removing a convention all go to the user through the question tool, and never through `QUESTIONS.md`. Each question is answered with a yes or a no in one click, so the user spends no more than a glance on it.

### After a template is taken

The project owns the text, and the library plays no further part. The project keeps no record of the template or of its version, so a template that changes reaches no project that took it.

### Writing

Writing has these outcomes. A file and its line are added. An existing file is rewritten, when the rule belongs in a file that is already there. A file and its line are removed, when the convention no longer holds.

When a new rule contradicts an existing convention, the agent judges which one holds and carries out the rewrite itself. When it is unclear which rule wins, the agent asks the user.

To the engine every convention is of one kind. The project manual is the one fixed piece, because the engine points at it by name.

## Steps

- [x] The flat folder and the lines in the project manual
- [x] The rules of the Conventions section in the project manual a project starts with
- [x] `CREATE_NEW_CONVENTIONS.md`

## Open threads

- A no writes nothing, so the fixed line fires again in the next session. A user who wants it to stop tells the agent to remember that. How a no holds beyond one session belongs to [self-maintenance](../self-maintenance/updates.md).
- An agent asks about a convention whose part of the stack is gone only when it comes across one. What sends an agent to look belongs to [self-maintenance](../self-maintenance/updates.md).
- How a convention that holds for one area of a project states its scope.
- What a convention brings beyond its text, such as a staged-file rule, a check or access to an outside tool, and who sets that up.
