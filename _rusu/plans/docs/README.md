# Intent

## What & why

The manuals inside `_rusu/` speak to an agent that works inside a project. They exist only after an install, and they describe the work in that one project. One level up sits what a project cannot hold: what Rusu is, how it works, how the `rusu` binary reaches a machine, and how it is used.

A person who starts with Rusu has no address to hand to an agent. The agent has no `_rusu/` folder yet, so it has nothing to read.

The documentation has two readers. An agent wants text it can act on. A person wants to understand how Rusu works inside, and a figure teaches that better than prose. An agent reads a figure poorly, so one page serves neither well.

## Approach

The site at `docs.rusu.app` is written mainly for an agent, so that an agent can do the whole installation for a person. The person says something like "Read docs.rusu.app and add Rusu to my project", and the agent does everything else. The hero and the install page of the [website](../website/README.md) lead with that prompt, as [MEMORY.md](../website/MEMORY.md) of the website holds. Its main pages say how to install Rusu, how it works and how to use it, as text.

Two secondary parts of the site teach a person through figures that live in the layout of the docs. How Rusu Works, at `/how-rusu-works` and held by [how-rusu-works/](how-rusu-works/README.md), teaches a person who knows nothing, from the whole picture down. Inside Rusu, at `/inside` and held by [inside/](inside/README.md), shows how each part of Rusu works inside. A page of either part offers no control that copies or opens its Markdown, because the user said these pages are "only for users to understand how Rusu works under the hood".

The site is a Next.js app in `apps/docs`, held by [site/](site/README.md). A page of the docs is a Markdown file, and the site serves each page to a person as a rendered page and to an agent as its Markdown. Its main pages hold a first page and an install page with placeholder content, enough to show the structure.

What the main pages say, page by page, is TBD.

# Plans

- [x] [site/](site/README.md) -> the site that turns a folder of Markdown files into the pages of the docs
- [~] [how-rusu-works/](how-rusu-works/README.md) -> How Rusu Works, the pages that teach a person who knows nothing how Rusu works, one level at a time
- [x] [inside/](inside/README.md) -> Inside Rusu, the pages that show a person how Rusu works inside through living figures

# Cursor

Inside [how-rusu-works/](how-rusu-works/README.md), what the figures of the instructions, the outside and self-maintenance show is TBD. What the main pages say waits for the user, who takes up the docs later.

# Open threads

No open threads yet.
