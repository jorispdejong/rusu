# Intent

## What & why

Every project has rules of its own, such as its checks, its branches, its tools and the way its code is written. The engine is the same in every project, so it states none of them. An agent that arrives cold knows none of them either. A rule that sits where the agent does not look is broken. A new project has no rule written down at all.

## Approach

A project states its own rules in these places.

- **The project manual** is `_rusu/PROJECT.md`. Every session reads it, so it holds what the project as a whole holds to.
- **A convention** is one file in `_rusu/conventions/`. It holds the rules for one kind of work, such as how one language is written.

The project manual names the moment to read each convention. So an agent finds every rule of the project from the one file it always reads.

The engine holds no rule of a project. It holds the manuals an agent follows to write the project manual and a convention. A new project receives a project manual to start from.

# Plans

- [x] [project-md.md](project-md.md) -> the one file every session reads, what is fixed in it, and the manual on writing it
- [x] [starter-files.md](starter-files.md) -> the project manual, the runbook and the blank root plan a new project starts with
- [~] [project-setup.md](project-setup.md) -> the prompt that sets up a new project with the user, and the folder that tracks it
- [x] [conventions.md](conventions.md) -> the rules for one kind of work, and the way an agent finds and changes them

# Cursor

[QUESTIONS.md](QUESTIONS.md) waits for an answer on the blank root plan. The open thread of [project-setup.md](project-setup.md) is next.

# Open threads

No open threads yet.
