# Intent

## What & why

The docs are pages of prose, and their number grows with Rusu. A site that needs code for each new page makes every page a piece of engineering. A reader who lands in the middle of the docs has no way to see what else they hold. An agent that is handed the address gets a rendered page, and has to take it apart to find the text. This plan holds the site that serves the docs. What the docs say is held by [the docs](../README.md).

## Approach

`apps/docs` is a Next.js app with the App Router, the package `@rusu/docs`. A page of the docs is a Markdown file in its `content/` folder. The site reads the folder, builds a tree of pages from it and renders each page with the same shell. Adding a page is adding a file.

Every page is built ahead of time. The site serves each page twice: as a rendered page for a person, and as its Markdown for an agent.

The site shares the brand, the header and the toolchain with the website, through [workspace/](../../workspace/README.md). How a page of the docs looks and behaves is stated in the convention [docs-ui.md](../../../conventions/docs-ui.md).

# Plans

- [~] [content-tree.md](content-tree.md) -> the tree of pages built from the Markdown files, with their order, addresses, parents and neighbours
- [~] [page.md](page.md) -> one page, from its Markdown to the article, its outline, its Markdown address and its neighbours
- [~] [shell.md](shell.md) -> the app around the pages: the header, the tree of pages beside the content, and what a crawler reads

# Cursor

How Rusu Works is being added as a part of its own, in [content-tree.md](content-tree.md), [shell.md](shell.md) and [page.md](page.md). The look of the main pages beyond the brand waits for a design, with the approach of [the docs](../README.md).

# Open threads

- A search over the pages has no design. It is researched and designed before it is built.
