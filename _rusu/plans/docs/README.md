# Intent

## What & why

The manuals inside `_rusu/` speak to an agent that works inside a project. They exist only after an install, and they describe the work in that one project. One level up sits what a project cannot hold: what Rusu is, how it works, how the `rusu` binary reaches a machine, and how it is used.

A person who starts with Rusu has no address to hand to an agent. The agent has no `_rusu/` folder yet, so it has nothing to read.

The documentation has two readers. An agent wants text it can act on. A person wants to understand how Rusu works at its core, and a figure teaches that better than prose. An agent reads a figure poorly, so one page serves neither well. Rusu is for a developer who works solely through agents, not one who does things themselves. The commands and what to do are given to the agent, so the person needs to understand Rusu at its core rather than be given commands.

The user maintains Rusu and designs the whole system of Rusu. That design needs a place where the user can brainstorm it and see it drawn.

## Approach

The site at `docs.rusu.app` is written mainly for an agent, so that an agent can do everything for a person, from the installation to setting up the project and more. The person says something like "Read docs.rusu.app and add Rusu to my project", and the agent does everything else. The hero and the install page of the [website](../website/README.md) lead with that prompt, as [MEMORY.md](../website/MEMORY.md) of the website holds. Its main pages say how to install Rusu, how it works and how to use it, as text. The header names them "For agents".

Two secondary parts of the site are for a person, through figures that live in the layout of the docs. How Rusu Works, at `/for-humans`, named "For humans" in the header and held by [how-rusu-works/](how-rusu-works/README.md), teaches a person who knows nothing, from the whole picture down. How Rusu Works is also where the user designs the whole system of Rusu, as [how-rusu-works/](how-rusu-works/README.md) holds. The Surface, at `/surface` and held by [the-surface.md](the-surface.md), is where the user works out in figures an idea that is not part of Rusu yet. A design in progress stands under a path of its own and has no entry in the header. The user said "This will hide the page from the public well enough. We're not hiding the work-in-progress contents anyway. It's just not to clutter the docs public-facing website." A page of either part offers no control that copies or opens its Markdown, because the user said these pages are "only for users to understand how Rusu works under the hood".

The site is a Next.js app in `apps/docs`, held by [site/](site/README.md). A page of the docs is a Markdown file, and the site serves each page to a person as a rendered page and to an agent as its Markdown. Its main pages hold a first page and an install page with placeholder content, enough to show the structure. The site is not online yet. The user puts it online once its parts are settled.

What the main pages say, page by page, is TBD.

# Plans

- [x] [site/](site/README.md) -> the site that turns a folder of Markdown files into the pages of the docs
- [~] [how-rusu-works/](how-rusu-works/README.md) -> How Rusu Works, the pages that teach a person who knows nothing how Rusu works, one level at a time
- [~] [the-surface.md](the-surface.md) -> The Surface, the pages on which the user works out one place for every agent to reach them

# Cursor

Inside [how-rusu-works/](how-rusu-works/README.md), some figures wait for the user's review, and the skeleton pages need their figures next. The first page of [The Surface](the-surface.md) waits for the user's review of its two figures. What the main pages say waits for the user, who takes up the docs later.

# Open threads

No open threads yet.
