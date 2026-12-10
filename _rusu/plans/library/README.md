# Intent

## What & why

A project that starts with no conventions has to write every one from nothing. Most projects on the same stack want much the same rules to begin with, and most projects that draw screens or track issues want much the same way of working.

## Approach

The library is the `library/` folder at the repository root. Its templates are a flat list in `library/conventions/`. A template is a quick way to start one convention and nothing more. An agent writes a template into a project, and from then on the project owns the text. How a convention lives in a project belongs to [engine/conventions.md](../engine/conventions.md).

The library also holds prompt snippets, in `library/prompts/`. A snippet is a request a user pastes into a session to steer it.

An index at the top of the library says when a project takes each template. A project reads the library through the binary.

# Plans

- [~] [templates.md](templates.md) -> the templates in `library/conventions/` and what a template holds
- [~] [reach.md](reach.md) -> the index of the library and the command a project reads it through
- [ ] [prompts.md](prompts.md) -> the snippets a user pastes to steer a session
- [ ] [design-step.md](design-step.md) -> the rule that a screen is researched and drawn before it is built

# Cursor

[reach.md](reach.md) has its index, and its two commands are next. [design-step.md](design-step.md) is framed and not designed. [prompts.md](prompts.md) waits on the way a project takes a snippet.

# Open threads

No open threads yet.
