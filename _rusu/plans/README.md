# Intent

## What & why

An AI agent starts every session with no context. What it needs to know about a project is spread over the code, old conversations and the developer's head. Code states what a project does and never why. A document that describes code is wrong the moment the code changes, and a wrong document reads exactly like a right one. So an agent either works without the knowledge or trusts knowledge that is stale.

A developer who hands most of the work to agents cannot be the memory of the project. Agents must be enabled to work largely autonomously in a repository, being both the users and maintainers of it.

## Approach

Rusu is a `_rusu/` folder inside a repository. The folder holds what an agent needs to know about the project, and every session starts by reading it. An agent finds there what each part of the project is and why, and how the project is built.

The agents that use the folder keep it true. Text that describes code is bound to that code, so a change to the code flags the text. An agent leaves the folder true for the next agent, who arrives with no context and trusts what it reads.

Part of the folder is the same in every project, and a project receives it through an install. The rest is the project's own and changes as the project changes.

Everything else in the repository is the work the folder describes, and it need not be code.

This repository holds the product, and Rusu manages it. The product sits at the root, one folder per part, such as `engine/` for the source of the engine and `library/` for the templates. The sites live in `apps/` and what they share in `packages/`. The `_rusu/` folder at the root runs this repository as it runs any project, and its engine is an installed copy of the source. Work on the engine happens in the source. The installed copy changes only when the source is installed again, so the system that manages the work holds still while the work changes it.

# Plans

- [~] [engine/](engine/README.md) -> the part of Rusu that is the same in every project
- [~] [library/](library/README.md) -> the templates a project starts a convention from
- [~] [install/](install/README.md) -> the way a project receives Rusu and keeps it current
- [x] [cli/](cli/README.md) -> the `rusu` binary, its release and the way it reaches a machine
- [~] [website/](website/README.md) -> a public face for Rusu
- [~] [docs/](docs/README.md) -> the documentation of Rusu for a person and for an agent, at `docs.rusu.app`
- [x] [brand/](brand/README.md) -> the look and voice of Rusu, drawn from the idea behind it
- [x] [workspace/](workspace/README.md) -> the one Bun workspace the sites and their shared packages live in

# Cursor

Inside [install/](install/README.md), the first install has its command and waits on the files a project starts with, and the upgrade has its commands and waits for a real project. Inside [docs/](docs/README.md), the site stands and what the docs say is not designed. Inside [website/](website/README.md), the header, the footer and the pages are built and wait for the review of the user, and proposals for the hero wait for the user to choose one. Inside [engine/](engine/README.md), the open threads of self-maintenance are next, and the setup of a new project is open with them. Inside [library/](library/README.md), the rewrite of the templates is next.

# Open threads

- Which branches of this repository are protected and who merges, for its project manual to state.

# Supporting docs

- To see the parts of Rusu in a project, the reach of each part, and the agent as user and maintainer of the folder, open [index.html](_docs/index.html) in a browser.
