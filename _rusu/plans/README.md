# Intent

## What & why

An AI agent starts every session with no context. What it needs to know about a project is spread over the code, old conversations and the developer's head. Code states what a project does and never why. A document that describes code is wrong the moment the code changes, and a wrong document reads exactly like a right one. So an agent either works without the knowledge or trusts knowledge that is stale.

A developer who hands most of the work to agents cannot be the memory of the project. Agents must be enabled to work largely autonomously in a repository, being both the users and maintainers of it.

## Approach

Rusu is a `_rusu/` folder inside a repository. The folder holds what an agent needs to know about the project, and every session starts by reading it. An agent finds there what each part of the project is and why, and how the project is built.

The agents that use the folder keep it true. Text that describes code is bound to that code, so a change to the code flags the text. An agent leaves the folder true for the next agent, who arrives with no context and trusts what it reads.

Part of the folder is the same in every project, and a project receives it through an install. The rest is the project's own and changes as the project changes.

Everything else in the repository is the work the folder describes, and it need not be code.

This repository holds the product, and Rusu manages it. The product sits at the root, one folder per part, such as `engine/` for the source of the engine and `library/` for the templates. The `_rusu/` folder at the root runs this repository as it runs any project, and its engine is an installed copy of the source. Work on the engine happens in the source. The installed copy changes only when the source is installed again, so the system that manages the work holds still while the work changes it.

# Plans

- [~] [engine/](engine/README.md) -> the part of Rusu that is the same in every project
- [~] [library/](library/README.md) -> the templates a project starts a convention from
- [~] [install/](install/README.md) -> the way a project receives Rusu and keeps it current
- [~] [cli/](cli/README.md) -> the `rusu` binary, its release and the way it reaches a machine
- [~] [website/](website/README.md) -> a public face for Rusu
- [ ] [docs/](docs/README.md) -> the documentation of Rusu for a person and for an agent, at `docs.rusu.app`
- [~] [brand/](brand/README.md) -> the look and voice of Rusu, drawn from the idea behind it

# Cursor

Inside [cli/](cli/README.md), the open work is the moment at which a machine without the binary fetches it. Inside [install/](install/README.md), the first install has its command and waits on the files a project starts with, and the upgrade has its commands and waits for a real project. [docs/](docs/README.md) is framed and not designed. Inside [brand/](brand/README.md), three variations of the Assembly hero for Tidal wait for the choice of the user, "What the project holds" on Tidal waits for the review of the user with its opening above the card, and Still water, the variation of Tidal the user likes most for the brand and the home page of the [website/](website/README.md), has a revised home page that waits for the review and confirmation of the user, and the logo waits on where its scripts live. Inside [engine/](engine/README.md), the open threads of self-maintenance are next, and the setup of a new project is open with them. Inside [library/](library/README.md), the commands that read the library are next.

# Open threads

- Which branches of this repository are protected and who merges, for its project manual to state.

# Supporting docs

- To see how the repository is laid out and how a project receives Rusu, open [index.html](_docs/index.html) in a browser.
