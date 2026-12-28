# Intent

## What & why

An AI agent starts every session with no context. What it needs to know about a project is spread over the code, old conversations and the developer's head. Code states what a project does and never why. A document that describes code is wrong the moment the code changes, and a wrong document reads exactly like a right one. So an agent either works without the knowledge or trusts knowledge that is stale.

A developer who hands most of the work to agents cannot be the memory of the project. Agents must be enabled to work largely autonomously in a repository, being both the users and maintainers of it.

## Approach

Rusu is a `_rusu/` folder inside a repository. The folder holds what an agent needs to know about the project, and every session starts by reading it. An agent finds there what each part of the project is and why, and how the project is built.

The agents that use the folder keep it true. Text that describes code is bound to that code, so a change to the code flags the text. An agent leaves the folder true for the next agent, who arrives with no context and trusts what it reads.

Part of the folder is the same in every project, and a project receives it through an install. The rest is the project's own and changes as the project changes.

Everything else in the repository is the work the folder describes, and it need not be code.

This repository holds the product, and Rusu manages it. The product sits at the root, one folder per part, such as `engine/` for the source of the engine and `library/` for the templates. The sites live in `apps/` and what they share in `packages/`. The `_rusu/` folder at the root runs this repository as it runs any project, and its engine is an installed copy of the source. Work on the engine happens in the source. The installed copy changes only when this repository upgrades to a release, so the system that manages the work holds still while the work changes it.

# Plans

- [x] [engine/](engine/README.md) -> the part of Rusu that is the same in every project
- [!] [library/](library/README.md) -> the templates a project starts a convention from, awaiting answers of the user that its README names
- [~] [install/](install/README.md) -> the way a project receives Rusu and keeps it current. The upgrade is not mature, on purpose
- [x] [cli/](cli/README.md) -> the `rusu` binary, its release and the way it reaches a machine
- [!] [website/](website/README.md) -> a public face for Rusu, awaiting the review of the user
- [!] [docs/](docs/README.md) -> the documentation of Rusu at `docs.rusu.app`, in three parts: one for agents, one for humans, and one where the user designs what is not part of Rusu yet, awaiting the reviews and an answer of the user
- [x] [brand/](brand/README.md) -> the look and voice of Rusu, drawn from the idea behind it
- [x] [workspace/](workspace/README.md) -> the one Bun workspace the sites and their shared packages live in
- [x] [license.md](license.md) -> the license of Rusu and the permission for the files it places in a project
- [x] [contributing.md](contributing.md) -> how people outside the project report a problem, propose an idea and send a change

# Cursor

Inside [docs/](docs/README.md), the built pages for humans wait for the review of the user, and the pages of ideas for an answer of the user. Inside [website/](website/README.md), the header, the footer and the pages are built and wait for the review of the user. Each review is asked by an action in the requests of the user, which the plan of its page names. Inside [library/](library/README.md), the templates and the design step wait for answers of the user. Inside [install/](install/README.md), the first upgrade of this repository waits for a newer release.

# Open threads

No open threads yet.
