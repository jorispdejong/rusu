# Intent

## What & why

A project that starts with no conventions has to write every one from nothing. Most projects on the same stack want much the same rules to begin with, and most projects that draw screens or track issues want much the same way of working.

## Approach

The library is a flat list of templates in `library/` at the repository root. A template is a quick way to start one convention and nothing more. An agent writes a template into a project, and from then on the project owns the text. How a convention lives in a project belongs to [engine/conventions.md](../engine/conventions.md).

The library also holds prompt snippets, in `library/prompts/`. A snippet is a request a user pastes into a session to steer it.

# Plans

- [~] [templates.md](templates.md) -> the templates in `library/` and what a template holds
- [ ] [prompts.md](prompts.md) -> the snippets a user pastes to steer a session
- [ ] [design-step.md](design-step.md) -> the rule that a screen is researched and drawn before it is built

# Cursor

[templates.md](templates.md) waits on a way for a project to reach the library. [design-step.md](design-step.md) is framed and not designed. [prompts.md](prompts.md) waits on the user's pruning.

# Open threads

No open threads yet.
