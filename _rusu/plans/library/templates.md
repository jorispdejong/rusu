# Templates

Part of [the library](README.md).

## Scope

The templates in `library/`. How a convention lives in a project belongs to [engine/conventions.md](../engine/conventions.md).

## What exists

A project that starts with no conventions has to write every one from nothing. Most projects on the same stack want much the same rules to begin with.

The library is a flat list of templates in `library/` at the repository root. A template is a quick way to start one convention and nothing more. The templates cover working practices, the comment rule, Python and TypeScript with their unit tests and test scripts, and a handful of frameworks and tools.

A template is written into a project by an agent, as [engine/conventions.md](../engine/conventions.md) describes. From then on the project owns the text, and the library plays no further part. So a template carries no version and depends on little else. A link from a template to the project manual or to another template is written for the conventions folder of a project, with the project manual one folder up.

The list is flat. It is grouped only when a clear grouping shows itself.

A template holds only what is true of any project that uses its language, framework or tool.

- A language has a template for its best practices, one for its unit tests and one for its test scripts. A framework template adds to its language template and does not repeat it. It says at its top what it covers.
- A template names no command of a project. Where it needs one, it links to the project manual.
- A framework template prescribes no folder layout, because the code tree follows the plan tree. It states its separation rules without folder names.
- The template for the rule against comments says that a project states it in full in its project manual. Every code template holds that rule too. The one exception a template names is the docstring of a tool that a model reads in order to call it.
- A review is a reading of the best practices template, so the library holds no separate review template.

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
