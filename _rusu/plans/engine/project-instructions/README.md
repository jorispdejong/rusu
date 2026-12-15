# Intent

## What & why

Every project has rules of its own, such as its checks, its branches, its tools and the way its code is written. The engine is the same in every project, so it states none of them. An agent that arrives cold knows none of them either. A rule that sits where the agent does not look is broken, and a new project has no rule written down at all.

## Approach

A project states its own rules in these places.

- **The project manual** is `_rusu/PROJECT.md`. Every session reads it, so it holds what the project as a whole holds to.
- **A convention** is one file in `_rusu/conventions/`. It holds the rules for one kind of work, such as how one language is written.
- **A staged-file rule** is an entry in `_rusu/project.toml`. It names a formatter or a check that every commit passes through.

The project manual names the moment to read each convention. So an agent finds every rule of the project from the one file it always reads.

The engine holds no rule of a project. It holds the manuals an agent follows to write the project manual and a convention, and the command that runs the staged-file rules at a commit. A new project receives a project manual to start from.

# Plans

- [x] [project-md.md](project-md.md) -> the one file every session reads, what is fixed in it, and the manual on writing it
- [~] [project-setup.md](project-setup.md) -> the files a new project starts with and the manual that sets it up with the user
- [x] [conventions.md](conventions.md) -> the rules for one kind of work, and the way an agent finds and changes them
- [x] [staged-file-rules.md](staged-file-rules.md) -> the formatters and checks of a project that every commit passes through

# Cursor

[project-setup.md](project-setup.md) is next, with the prompt that leads the setup of a new project.

# Open threads

No open threads yet.
