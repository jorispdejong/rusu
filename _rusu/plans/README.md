# Intent

## What & why

An AI agent starts every session with no context. What it needs to know about a project is spread over the code, old conversations and the developer's head. Code states what a project does and never why. A document that describes code is wrong the moment the code changes, and a wrong document reads exactly like a right one. So an agent either works without the knowledge or trusts knowledge that is stale.

A developer who hands most of the work to agents cannot be the memory of the project. The repository itself has to carry what an agent needs, and it has to stay true while the developer is away.

## Approach

Rusu is a `_rusu/` folder inside a repository. The folder holds these parts.

- **The engine** is the same in every project, and a project does not rewrite it. It holds recursive planning, the session, the conventions mechanism and the manual on how to write instructions.
- **The plans** say what each part of the repository is and why. They are the project's own.
- **The conventions** say how the repository is built. They are the project's own, and they change as the project changes.

Everything else in the repository is the work the plans describe, and it need not be code.

This repository holds the product, and Rusu manages it. The product sits at the root, one folder per part. `engine/` is the source of the engine. `library/` holds templates, each a quick way to start one convention. The `_rusu/` folder at the root runs this repository as it runs any project, and its engine is an installed copy of the source. Work on the engine happens in the source. The installed copy changes only when the source is installed again, so the system that manages the work holds still while the work changes it.

# Plans

- [~] [engine/](engine/README.md) -> the part of Rusu that is the same in every project
- [~] [library.md](library.md) -> the templates a project starts a convention from
- [ ] [cli.md](cli.md) -> the way a project receives the engine and keeps it current
- [ ] [design-step.md](design-step.md) -> the rule that a screen is researched and drawn before it is built
- [ ] [website/](website/README.md) -> a public face for Rusu

# Cursor

[cli.md](cli.md), [design-step.md](design-step.md) and [website/](website/README.md) are framed and not designed. Inside [engine/](engine/README.md), the setup of a new project and the prompt snippets are the open work.

# Open threads

- The project manual of this repository names no protected branch and says nothing on who merges or when work is pushed.

# Supporting docs

- To see how the repository is laid out and how a project receives Rusu, open [index.html](_docs/index.html) in a browser.
