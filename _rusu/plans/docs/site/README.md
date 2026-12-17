# Intent

## What & why

The docs are pages of prose, and their number grows with Rusu. A site that needs code for each new page makes every page a piece of engineering. A reader who lands in the middle of the docs has no way to see what else they hold. The three parts of the docs need the same things around their pages, and two of them the same means to draw a figure. This plan holds the site the parts share. What the parts are for is held by [the docs](../README.md).

## Approach

`apps/docs` is a Next.js app with the App Router, the package `@rusu/docs`. A page of the docs is a Markdown file in its `content/` folder. The site reads the folder, builds a tree of pages from it and renders each page with the same shell. Adding a page is adding a file.

Every page is built ahead of time. The site serves each page twice. A person gets the rendered page, and an agent gets its Markdown, as [markdown.md](../for-agents/markdown.md) holds.

A page of [For humans](../for-humans/README.md) or of [Thoughts in progress](../thoughts-in-progress/README.md) shows figures. Such a page is a visual page, whose figures live in code and are bound to its headings. Every figure is built from one kit. A figure moves with the easings and durations of the website. They live in `packages/ui` for both sites, as [ui.md](../../workspace/ui.md) holds.

The site shares the brand, the logo, the theme switch and the toolchain with the website, through [workspace/](../../workspace/README.md). How a page of the docs looks and behaves is stated in the convention [docs-ui.md](../../../conventions/docs-ui.md).

# Plans

- [x] [first-page.md](first-page.md) -> the page at `/` that sends an agent and a human each to their part
- [x] [content-tree.md](content-tree.md) -> the tree of pages built from the Markdown files, with their order, addresses, parents and neighbours
- [x] [page.md](page.md) -> one page, from its Markdown to the article, its outline and its neighbours
- [!] [shell.md](shell.md) -> the app around the pages, with the header, the menu of a narrow screen, the tabs of For humans and of Thoughts in progress, the tree of pages beside the content, the fade between pages, and what a crawler reads
- [x] [visual-page.md](visual-page.md) -> the page that renders a Markdown file with its figures, each bound to a heading
- [x] [figure-kit/](figure-kit/README.md) -> the stage and player of a figure, the step rail, and the shared drawings of an agent that travels, a file, the `_rusu/` folder, a plan tree and the other things every figure shows

# Cursor

One decision waits for the user in [QUESTIONS.md](QUESTIONS.md).

# Open threads

- A search over the pages has no design. It is researched and designed before it is built.
- The look of the pages for agents beyond the brand is not designed yet, as [docs-ui.md](../../../conventions/docs-ui.md) holds.

# Supporting docs

- Before changing the menu of a narrow screen, read [narrow-menu.md](_docs/narrow-menu.md).
