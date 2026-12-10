# Intent

## What & why

A project that starts with no conventions has to write every one from nothing. Most projects on the same stack want much the same rules to begin with, and most projects that draw screens or track issues want much the same way of working.

## Approach

The library is the `library/` folder at the repository root. Its templates are a flat list in `library/conventions/`. A template is a quick way to start one convention and nothing more. An agent writes a template into a project, and from then on the project owns the text. How a convention lives in a project belongs to [engine/project-instructions/conventions.md](../engine/project-instructions/conventions.md).

The library also keeps reusable prompts, in `library/prompts/`. A prompt is a request kept in a file, mostly for the user, who sends it by naming the file.

An index at the top of the library says when a project takes each template. A project reads the templates through the binary, and an install places the prompts in it.

# Plans

- [~] [templates.md](templates.md) -> the templates in `library/conventions/` and what a template holds
- [x] [reach.md](reach.md) -> the index of the library and the command a project reads it through
- [x] [prompts.md](prompts.md) -> the reusable prompts a user sends by naming their file
- [ ] [design-step.md](design-step.md) -> the rule that a screen is researched and drawn before it is built

# Cursor

[templates.md](templates.md) is next, with the rewrite of the templates. [design-step.md](design-step.md) is framed and not designed.

# Open threads

No open threads yet.
