# Intent

## What & why

The manuals inside `_rusu/` speak to an agent that works inside a project. They exist only after an install, and they describe the work in that one project. One level up sits what a project cannot hold: what Rusu is, how it works, how the `rusu` binary reaches a machine, and how it is used.

That has two readers. An agent wants text it can act on, and reads a figure poorly. A person wants to understand how Rusu works at its core, and a figure teaches that better than prose. So one page serves neither well.

The user maintains Rusu and designs its systems by seeing them drawn. A system that is new or still in progress needs a place to be drawn too, before it is fit for either reader.

## Approach

The docs at `docs.rusu.app` are split into three parts, one per purpose. A page stands in exactly one of them. The plans, the code and the content carry the names of the parts.

- **For agents** tells an agent, as text, all it needs to bring Rusu to a project for a person, up to where the project itself takes over. It starts at `/for-agents`.
- **For humans** explains the whole of Rusu through figures, to the public and to the user. It starts at `/for-humans`.
- **Thoughts in progress** is where the user designs through figures a system that is in progress or only an idea. It starts at `/thoughts-in-progress`. The header names it only by a link that is invisible until it is hovered or focused.

The address `docs.rusu.app` itself asks whether its reader is an agent or a human and sends each to their part, as [first-page.md](site/first-page.md) holds.

A system is designed where its explanation stands. One that belongs to Rusu is designed in For humans, so the design and the explanation are one page. One that does not yet is designed in Thoughts in progress, and its page moves to For humans once it is part of Rusu. Both parts draw with the same machinery, so a page moves as it is.

The three parts are one site, a Next.js app in `apps/docs`, held by [site/](site/README.md). It holds what the parts share, such as the header, the tree of pages and the kit the figures are built from. The site is not online yet. The user puts it online once its parts are settled.

# Plans

- [~] [for-agents/](for-agents/README.md) -> the pages an agent reads and acts on, as Markdown, and how a page hands its Markdown out
- [~] [for-humans/](for-humans/README.md) -> the pages that explain the whole of Rusu through figures, one level at a time, and where the user designs it
- [~] [thoughts-in-progress/](thoughts-in-progress/README.md) -> the pages on which the user designs a system that is in progress or only an idea
- [!] [site/](site/README.md) -> the site that turns a folder of Markdown files into the pages of the three parts

# Cursor

A decision waits for the user in [site/QUESTIONS.md](site/QUESTIONS.md). The pages for agents wait for a release and for the docs to go online, in [for-agents/](for-agents/README.md). Figures in [for-humans/](for-humans/README.md) and in [thoughts-in-progress/](thoughts-in-progress/README.md) wait for the user's review.

# Open threads

No open threads yet.
