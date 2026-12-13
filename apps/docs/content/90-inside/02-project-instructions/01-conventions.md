# Conventions

A project has rules for one kind of work, such as how Python is written, how a screen is designed or how work is tracked. Each such rule set is a convention. It is one file in `_rusu/conventions/`, and the project manual names the moment to read it. This page shows how an agent finds a convention, where one comes from, and how the set changes as the stack of the project changes.

## Finding a convention

Every session reads `PROJECT.md`. Next to the rules every agent must know, it holds one line per convention: a trigger and a link, such as "when writing Python, read `python-best-practices.md`". When a trigger fires, the agent opens that one file. It never reads the whole folder.

The folder is flat, and the project manual points straight at each file. A rule that any work can break, such as how the project uses git, is written in the project manual in full, because a link is skipped by every reader who does not need it.

## Where a convention comes from

A convention has three sources: a template from the library, the developer's own documents, and something the developer tells the agent to remember. None of them is copied in. An agent writes each one into the project, following `HOW_TO_WRITE_INSTRUCTIONS.md`, the manual of the engine on writing instructions.

Writing has three outcomes. A new file is added together with its line. A file that is already there is rewritten, when the rule belongs in it. A file that no longer holds is removed together with its line. When a new rule contradicts a convention, the agent judges which one holds. When it cannot tell, it asks the user.

## A living set

The conventions follow the stack of the project. A new project starts with the project manual and an empty folder. When FastAPI arrives, the conventions for FastAPI and for the Python it needs are written in from templates. When Go arrives, the library has no template, so a convention for Go is researched. When the user says to remember the layout of the project, that becomes a convention too. When FastAPI leaves, its file and its line go.

Each change waits for a yes from the user. Once a convention is written, the project owns the text, and the library plays no further part.

## When no line names the code

The Conventions section of the project manual holds one fixed line. It fires when an agent is about to write code in a language, a framework or a tool that no other line names. So a missing line is the signal, and it comes before the first code of that part is written. The fixed line sends the agent to the library, which it lists with `rusu library list`.

When a template fits, the agent asks the user whether to take it, as one yes-or-no question. On a yes it reads the template with `rusu library show` and writes it in. When no template fits, the agent asks whether a convention should be researched. On a yes it follows `CREATE_NEW_CONVENTIONS.md`, researches online and writes the convention itself. On a no, nothing is written. Both paths end in one file and one line.

## When a part of the stack is gone

An agent may find a convention for a part of the stack that the repository no longer holds, such as `python-fastapi.md` in a project with no FastAPI code left. It asks the user whether to remove it, as one yes-or-no question. On a yes, the file and its line go. On a no, the convention stays. How the agents keep all of `_rusu/` true is the next page, [Self-maintenance](/inside/self-maintenance).
