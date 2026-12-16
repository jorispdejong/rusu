# Conventions

A convention holds the rules of one kind of work, such as testing or tracking work. Only an agent that does that work needs them, so they stand apart from `PROJECT.md`.

## One kind of work

A convention is one file in `_rusu/conventions/`. Its line in `PROJECT.md` names the moment to read it, such as "when testing a flow, read testing.md". So an agent finds every convention from the one file it always reads, and opens a convention only when its moment has come.

A convention may need a tool outside the project, such as an issue tracker. The convention says which tool, and how the project uses it.

## None until it is needed

A new project has no conventions. A convention comes in when an agent is about to do a kind of work that no line of `PROJECT.md` names.

- **A template fits.** [The library](/for-humans/library) of Rusu holds conventions a project can take. The agent asks the user whether to take the one that fits.
- **No template fits.** The agent asks the user whether to research one. On a yes it reads up online, and writes the convention from what it found.

On a yes the agent writes the convention into the project, together with its line in `PROJECT.md`. What the convention needs on a fresh clone, such as a service to start, goes into [the runbook](/for-humans/what-a-project-holds/project-instructions#what-projectmd-holds) of the project.

## Owned by the project

From then on the project owns the text. Its agents change the rules as the project needs, and a template that changes later reaches no project that took it.

A convention whose kind of work has left the project is removed with its line, on a yes. Every question about a convention is a yes or a no. On a no nothing is written, so the same question may come back in a later session.
