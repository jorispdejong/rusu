# Intent

## What & why

The manuals inside `_rusu/` speak to an agent that works inside a project. They exist only after an install, and they describe the work in that one project. One level up sits what a project cannot hold: what Rusu is, how it works, how the `rusu` binary reaches a machine, and how it is used.

A person who starts with Rusu has no address to hand to an agent. The agent has no `_rusu/` folder yet, so it has nothing to read.

The documentation has two readers. A person wants to understand how Rusu works and what they need to know. An agent wants text it can act on. The two read differently, so one page serves neither well.

## Approach

The site at `docs.rusu.app` is written so that an agent can do the whole installation for a person. The person says something like "Read docs.rusu.app and add Rusu to my project", and the agent does everything else. The hero and the install page of the [website](../website/README.md) lead with that prompt, as [MEMORY.md](../website/MEMORY.md) of the website holds.

The site is a Next.js app in `apps/docs`, held by [site/](site/README.md). A page of the docs is a Markdown file, and the site serves each page to a person as a rendered page and to an agent as its Markdown. Its content holds a first page and an install page, enough to show the structure.

What the docs say, page by page, is TBD.

# Plans

- [x] [site/](site/README.md) -> the site that turns a folder of Markdown files into the pages of the docs

# Cursor

The site stands. What the docs say waits for the user, who takes up the docs later.

# Open threads

No open threads yet.
