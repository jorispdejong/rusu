# Intent

## What & why

A person who starts with Rusu works solely through agents. They want to hand their agent one address and have it do the rest. The agent has no `_rusu/` folder yet, so it has nothing to read. This plan holds the part of the docs that speaks to that agent. What explains Rusu to a person is held by [for-humans/](../for-humans/README.md).

## Approach

The person says "Read docs.rusu.app/for-agents and add Rusu to my project", and the agent does everything else, from the installation to the setup of the project. The hero and the install page of the [website](../../website/README.md) lead with that prompt, as [MEMORY.md](../../website/MEMORY.md) of the website holds. The agent lands on the top page of this part. An agent that is sent to `docs.rusu.app` alone gets there through the [first page](../site/first-page.md).

The part covers what an agent needs before a project holds `_rusu/`, and stops where `rusu init` takes over. From there the command prints each next step, and the manuals in the project say how to work in it. So a fact that the command prints or a manual holds is never repeated on a page, because the copy goes stale. The explanation of how Rusu works is the prose of [for-humans/](../for-humans/README.md), and this part links to it.

A page for agents is a Markdown file and nothing else, under `apps/docs/content/01-for-agents/`. It is text an agent can act on. A person may read it too. For them the site puts a shell around the Markdown, with the list of pages, the outline of the page, and the control at the top right that copies the Markdown. The header names the part "For agents".

The look of a page and the shell around it are held by [site/](../site/README.md), because the other parts share them.

# Plans

- [~] [pages.md](pages.md) -> what the pages for agents say, page by page
- [x] [markdown.md](markdown.md) -> the Markdown of a page, at its own address and through the control beside its title

# Cursor

The pages are written. What is left in [pages.md](pages.md) is to try them against the real addresses, which waits for a release and for the docs to go online.

# Open threads

No open threads yet.
