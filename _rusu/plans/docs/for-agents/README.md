# Intent

## What & why

A person who starts with Rusu works solely through agents. They want to hand their agent one address and have it do the rest. The agent has no `_rusu/` folder yet, so it has nothing to read. This plan holds the part of the docs that speaks to that agent. What explains Rusu to a person is held by [for-humans/](../for-humans/README.md).

## Approach

The person says something like "Read docs.rusu.app and add Rusu to my project", and the agent does everything else, from the installation to setting up the project and more. The hero and the install page of the [website](../../website/README.md) lead with that prompt, as [MEMORY.md](../../website/MEMORY.md) of the website holds. The agent lands on the [first page](../site/first-page.md) of the docs, which sends it on to this part at `/for-agents`.

A page for agents is a Markdown file and nothing else, under `apps/docs/content/01-for-agents/`. It says how to install Rusu, how it works and how to use it, as text an agent can act on. A person may read it too. For them the site puts a shell around the Markdown, with the list of pages, the outline of the page, and the control at the top right that copies the Markdown. The header names the part "For agents".

The look of a page and the shell around it are held by [site/](../site/README.md), because the other parts share them.

# Plans

- [ ] [pages.md](pages.md) -> what the pages for agents say, page by page
- [x] [markdown.md](markdown.md) -> the Markdown of a page, at its own address and through the control beside its title

# Cursor

What the pages say, in [pages.md](pages.md), waits for the user, who takes it up later.

# Open threads

No open threads yet.
