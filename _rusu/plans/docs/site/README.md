# Intent

## What & why

The number of pages in the docs grows with Rusu. A site that needs code for each new page makes every page a piece of engineering. A reader who lands in the middle of the docs has no way to see what else they hold. Every part of the docs needs the same things around its pages. The figures of For humans and of Ideas also repeat the same things, such as an agent, a file and a plan. This plan holds the site the parts share. What each part is for is held by [the docs](../README.md).

## Approach

`apps/docs` is a Next.js app with the App Router, the package `@rusu/docs`. A page of the docs is a Markdown file in its `content/` folder. The site reads the folder, builds a tree of pages from it and renders each page inside the same shell. A new file is a new page.

Every page is built ahead of time and served in two forms. A person gets the rendered page, and an agent gets its Markdown, as [markdown.md](../for-agents/markdown.md) holds.

A page of [For humans](../for-humans/README.md) or of [Ideas](../ideas/README.md) shows figures. It is called a visual page. Its figures live in code. Each figure is bound to a heading of the page. Every figure is built from one kit.

The site shares the brand, the logo, the theme switch and the toolchain with the website, through [workspace/](../../workspace/README.md). How a page of the docs looks and behaves is stated in the convention [docs-ui.md](../../../conventions/docs-ui.md).

# Plans

- [x] [first-page.md](first-page.md) -> the page at `/` that sends an agent and a human each to their part
- [x] [opening-mark.md](opening-mark.md) -> the mark on the first page that agents take apart
- [x] [content-tree.md](content-tree.md) -> the tree of pages built from the Markdown files, with their order, addresses, parents and neighbours
- [x] [page.md](page.md) -> one page, with its header, its neighbours and the routes that serve it
- [x] [body.md](body.md) -> the Markdown of a page as the body of its article, with the ids of its headings, its links, its code and its tables
- [x] [outline.md](outline.md) -> the list of the headings beside the article, which marks the section being read
- [x] [shell/](shell/README.md) -> what surrounds every page, with the app, the header, the ways through the pages, the fade between them, and what a crawler reads
- [x] [visual-page.md](visual-page.md) -> the page that renders a Markdown file with its figures, each bound to a heading
- [x] [figure-kit/](figure-kit/README.md) -> the stage and player of a figure, the step rail, and the shared drawings of an agent that travels, a file, the `_rusu/` folder, a plan tree and the other things every figure shows

# Cursor

No step of the site is open.

# Open threads

- How a reader searches the pages is undecided. The search is researched and designed before it is built.
- The look of the pages for agents is undecided beyond the brand, as [docs-ui.md](../../../conventions/docs-ui.md) holds.
