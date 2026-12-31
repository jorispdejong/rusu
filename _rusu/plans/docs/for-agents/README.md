# Intent

## What & why

A person who starts with Rusu works solely through agents. They want to hand their agent one address and have it do the rest. The agent has no `_rusu/` folder yet, so it has nothing to read. A page rendered for a person is also costly for it to read. This plan holds the part of the docs that speaks to that agent. What explains Rusu to a person is held by [for-humans/](../for-humans/README.md).

## Approach

The person gives their agent one prompt. The agent does everything else, from the installation to the setup of the project. The text of the prompt is held by [utils.md](../../workspace/utils.md). Where the website shows it is held by [prompt.md](../../website/prompt.md). The prompt sends the agent to the top page of this part. An agent that is sent to `docs.rusu.app` alone gets there through the [first page](../site/first-page.md).

The part covers what an agent needs before a project holds `_rusu/`. It stops where `rusu init` takes over. From there the command prints each next step, and the manuals in the project say how to work in it. A page never repeats what the command prints or a manual holds, because the copy goes stale. The explanation of how Rusu works is the prose of [for-humans/](../for-humans/README.md), and this part links to it.

A page for agents is a Markdown file and nothing else, under `apps/docs/content/01-for-agents/`. It is text an agent can act on. A person may read it too, on a rendered page. The look of that page and the shell around it are held by [site/](../site/README.md), because the other parts share them.

The part has a top page that tells an agent which state its project is in. Each thing the agent then does has its own page. A page is complete for the agent that opens it. It is written by [HOW_TO_WRITE_INSTRUCTIONS.md](../../../docs/HOW_TO_WRITE_INSTRUCTIONS.md). Links between the pages lead to their Markdown addresses, so any tool that follows one gets Markdown. What such a link does on a rendered page is held by [page.md](../site/page.md).

An agent that asks for any page of the docs gets its Markdown, as [markdown.md](markdown.md) holds. A person can take the Markdown of a page for agents from the page itself, as [copy-page.md](copy-page.md) holds.

# Plans

- [x] [overview.md](overview.md) -> the top page, which tells an agent the state of its project and where to go on
- [x] [install.md](install.md) -> the page that gets the `rusu` command on a machine
- [x] [new-project.md](new-project.md) -> the page from choosing the folder to the moment `rusu init` takes over
- [x] [existing-project.md](existing-project.md) -> the page on which the agent explains and the user decides, for a project that holds code
- [x] [markdown.md](markdown.md) -> the Markdown of a page, at its own address and at the plain one for an agent
- [x] [copy-page.md](copy-page.md) -> the control beside the title that hands a person the Markdown of a page

# Cursor

Nothing is next.

# Open threads

- Whether [not-found.md](../../workspace/not-found.md) or the code is right about the caching of the answer to a missing page is asked in `q-9d46`.
