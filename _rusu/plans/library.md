# Library

Part of [Rusu](README.md).

## Scope

The templates in `library/`. How a convention lives in a project belongs to [engine/conventions.md](engine/conventions.md).

## What exists

A project that starts with no conventions has to write every one from nothing. Most projects on the same stack want much the same rules to begin with.

The library is a flat list of templates in `library/` at the repository root. A template is a quick way to start one convention and nothing more. The templates cover working practices, the comment rule, Python and TypeScript with their unit tests and test scripts, and a handful of frameworks and tools.

A template is written into a project by an agent, as [engine/conventions.md](engine/conventions.md) describes. From then on the project owns the text, and the library plays no further part. So a template carries no version and depends on little else. A link from a template to the project manual or to another template is written for the conventions folder of a project.

The list is flat. It is grouped only when a clear grouping shows itself.

## What is missing

A way for a project in use to reach the library. Templates for the conventions that reach outside a repository, such as a design tool and an issue tracker.

## Approach

TBD.

## Steps

No steps yet.

## Open threads

- Some templates still state one project's choices as rules, such as a user id on every log call, one result type for every query and a named component library.
- Some templates point at the project manual for values it has no place for, such as the command that runs a script, a test account and the tracing settings.
- Whether a developer keeps a set of templates they always take.
