# Intent

## What & why

An AI agent starts every session with no context. What it needs to know about a project is spread over the code, old conversations and the developer's head. Code states what a project does and never why. A document that describes code is wrong the moment the code changes, and a wrong document reads exactly like a right one. So an agent either works without the knowledge or trusts knowledge that is stale.

A developer who hands most of the work to agents cannot be the memory of the project. While the developer is away, nothing keeps what an agent needs at hand and true.

## Approach

Rusu is a `_rusu/` folder inside a repository. The folder holds these parts.

- **The engine** is the same in every project, and a project does not rewrite it.
- **The plans** say what each part of the repository is and why. They are the project's own.
- **The conventions** say how the repository is built. They are the project's own, and they change as the project changes.

Everything else in the repository is the work the plans describe, and it need not be code.

This repository holds the product, and Rusu manages it. The product sits at the root, one folder per part, such as `engine/` for the source of the engine and `library/` for the templates. The `_rusu/` folder at the root runs this repository as it runs any project, and its engine is an installed copy of the source. Work on the engine happens in the source. The installed copy changes only when the source is installed again, so the system that manages the work holds still while the work changes it.

# Plans

- [~] [engine/](engine/README.md) -> the part of Rusu that is the same in every project
- [~] [library/](library/README.md) -> the templates a project starts a convention from
- [~] [install/](install/README.md) -> the way a project receives Rusu and keeps it current
- [~] [cli/](cli/README.md) -> the `rusu` binary, its release and the way it reaches a machine
- [ ] [website/](website/README.md) -> a public face for Rusu
- [ ] [docs/](docs/README.md) -> the documentation of Rusu for a person and for an agent, at `docs.rusu.app`

# Cursor

Inside [cli/](cli/README.md), the open work is the moment at which a machine without the binary fetches it. Inside [install/](install/README.md), the first install has its command and waits on the files a project starts with, and the upgrade has its commands and waits for a real project. [website/](website/README.md) and [docs/](docs/README.md) are framed and not designed. Inside [engine/](engine/README.md), the setup of a new project is the open work, together with the conventions and the manual on writing instructions that tie into it. Inside [library/](library/README.md), the commands that read the library are next.

# Open threads

- Which branches of this repository are protected and who merges, for its project manual to state.

# Supporting docs

- To see how the repository is laid out and how a project receives Rusu, open [index.html](_docs/index.html) in a browser.
