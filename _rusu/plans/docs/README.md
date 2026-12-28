# Intent

## What & why

The manuals inside `_rusu/` speak to an agent that works inside a project. They exist only after an install, and they describe the work in that one project. A project cannot hold what lies one level up. That is what Rusu is, how it works, how the `rusu` binary reaches a machine, and how it is used.

This knowledge has two kinds of reader. An agent wants text it can act on, and reads a figure poorly. A person wants to understand how Rusu works at its core, and a figure teaches that better than prose. So one page serves neither well.

The user maintains Rusu and designs its systems by seeing them drawn. A system that is new or still in progress is drawn before it is fit for either reader, so its drawing serves neither of them.

## Approach

The docs at `docs.rusu.app` are split into parts, one per purpose. A page stands in exactly one of them. The plans, the code and the content carry the names of the parts.

- **For agents** tells an agent, as text, all it needs to bring Rusu to a person's project. It ends where the project itself takes over.
- **For humans** explains the whole of Rusu through figures, to the public and to the user.
- **Ideas** is where the user designs a system that is in progress or only an idea, also through figures.

The address `docs.rusu.app` itself asks whether its reader is an agent or a human and sends each to their part, as [first-page.md](site/first-page.md) holds.

A system is designed where its explanation stands. A system that is part of Rusu is designed in For humans, so its design and its explanation are one page. A system that is not part of Rusu yet is designed in Ideas. Its page moves to For humans once the system is part of Rusu. Both parts draw with the same machinery and are held to the design bar of the website, so a page moves as it is.

The parts are one site, held by [site/](site/README.md). It holds what the parts share, such as the header, the tree of pages and the kit the figures are built from.

The `README.md` at the root of the repository leads to the docs. It gives the prompt a person hands to their agent. For everything else it links to the docs, to `_rusu/`, to the guide for contributors and to the files of the license.

# Plans

- [~] [for-agents/](for-agents/README.md) -> the pages an agent reads and acts on, as Markdown, and how a page hands its Markdown out
- [~] [for-humans/](for-humans/README.md) -> the pages that explain the whole of Rusu through figures, one level at a time, and where the user designs it
- [!] [ideas/](ideas/README.md) -> the pages on which the user designs a system that is in progress or only an idea, awaiting answer to `q-1dfe`
- [x] [site/](site/README.md) -> the site that turns a folder of Markdown files into the pages of the docs

# Cursor

In [for-agents/](for-agents/README.md), the next step is to try the pages against the real addresses. In [for-humans/](for-humans/README.md), the next step is to draw the open parts of some figures, and other pages wait for the user's review. What happens to the pages of [ideas/](ideas/README.md) waits for the answer to `q-1dfe`.

# Open threads

- `q-e209` asks whether the plan of a page also covers its text in `apps/docs/content/`. While the texts are uncovered, a change to one flags no plan.
- `q-e9bc` asks whether the first upgrade of this repository is done. The plans of [install/](../install/README.md) hold it as still to come.
