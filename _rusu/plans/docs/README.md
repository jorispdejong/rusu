# Intent

## What & why

The manuals inside `_rusu/` speak to an agent that works inside a project. They exist only after an install, and they describe the work in that one project. The knowledge about Rusu itself lies one level up, where no single project can hold it. It covers what Rusu is, how it works, how the `rusu` binary reaches a machine, and how it is used.

This knowledge has two kinds of reader. An agent wants text it can act on, and reads a figure poorly. A person wants to understand how Rusu works at its core, and a figure teaches that better than prose. So one page written for both serves neither well.

The user maintains Rusu and designs its systems by seeing them drawn. A system that is new or still in progress is drawn before it is fit for either reader.

## Approach

The docs at `docs.rusu.app` are split into parts, one per purpose. Every page below that address stands in exactly one of them. The plans, the code and the content carry the names of the parts. The plans cover the code of the site and not the texts in `apps/docs/content/`, for the reason in [MEMORY.md](MEMORY.md). Whoever changes a text reads the plan of its page in the same session.

- **For agents** tells an agent, as text, all it needs to bring Rusu to a person's project. It ends where the project itself takes over.
- **For humans** explains the whole of Rusu through figures, to the public and to the user.
- **Ideas** is where the user designs a system that is in progress or only an idea, also through figures.

The page at `docs.rusu.app` itself asks whether its reader is an agent or a human. It sends each to their part, as [first-page.md](site/first-page.md) holds.

A system is designed where its explanation stands. A system that is part of Rusu is designed in For humans, so its design and its explanation are one page. A system that is not part of Rusu yet is designed in Ideas. Its page moves to For humans once the system is part of Rusu. Both parts draw with the same machinery and meet the design bar of the website, so a page moves as it is.

The parts are one site, held by [site/](site/README.md). It holds what the parts share, such as the header, the tree of pages and the kit the figures are built from.

The `README.md` at the root of the repository leads to the docs. It opens with the picture that a shared link to the website shows, held by [app.md](../website/app.md). The picture links to the website. Below it stands the prompt a person hands to their agent, whose text is held by [utils.md](../workspace/utils.md). For everything else it links to the docs, to `_rusu/`, to the guide for contributors and to the files of the license. Its section on the license is held by [license.md](../license.md). The heading "Installing the cli" keeps its words, because links from outside lead to it, as [MEMORY.md](MEMORY.md) holds.

# Plans

- [x] [for-agents/](for-agents/README.md) -> the pages an agent reads and acts on, as Markdown, and how a page hands its Markdown out
- [x] [for-humans/](for-humans/README.md) -> the pages that explain the whole of Rusu through figures, one level at a time, and where the user designs it
- [x] [ideas/](ideas/README.md) -> the part in which the user designs a system that is in progress or only an idea
- [x] [site/](site/README.md) -> the site that turns a folder of Markdown files into the pages of the docs

# Cursor

Nothing is next.

# Open threads

No open threads yet.
