# Shell

## What & why

A reader who lands on one page of the docs has to see what else the docs hold and where this page stands. A crawler has to learn which addresses are pages. This plan holds what surrounds every page. One page is held by [page.md](page.md).

## Approach

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind, the theme of `@rusu/ui` and the motion of `@rusu/ui`. It compiles the packages of the workspace it imports. In development it listens on port 3001.

### The layout

The root layout sets the language to English, loads the fonts of `@rusu/ui`, runs the theme script of `@rusu/ui` in the head, and renders the header above a row that holds the tree of pages and the page. The row keeps one content edge of at most 1440 pixels.

The header is the `SiteHeader` of `@rusu/ui`, which stays at the top of the window. Its logo leads to the first page. Its navigation holds Website and GitHub, each opening a new tab, and the theme switch of `@rusu/ui`. At a phone width the two links and the labelled switch stand in the menu of the header.

### The tree of pages

The tree of pages is a navigation named "Pages". It lists the outline of the main pages of [content-tree.md](content-tree.md): the first page and then its children, each with its own children indented under it behind a hairline. Below them stand How Rusu Works and then Inside Rusu, each as a group after a rule, labelled "How Rusu Works" and "Inside Rusu" in small grey capitals, with the outline of its own part. A group is announced by its label, and it is left out while its outline is empty. The entry of the open page is marked in blue and announced as the current page.

On a wide screen the tree stands in a column left of the page. The column stays in view below the header while the page scrolls, and scrolls on its own when the tree is longer than the window below the header. On a narrow screen the tree folds into a control named "Pages" above the page, closed until the reader opens it.

### What a crawler reads

- `/robots.txt` allows every crawler, keeps it out of the internal path that serves the Markdown, and names the sitemap.
- `/sitemap.xml` lists every page of the tree under `https://docs.rusu.app`.
- The address of a page with `.md` added, and `/index.md`, are rewritten to the route that serves the Markdown of [page.md](page.md).

## Steps

- [x] Stand up the app with its layout, its header, the tree of pages, the sitemap and the rewrites.
- [x] Show Inside Rusu as its own labelled group in the tree of pages.
- [~] Show How Rusu Works as its own labelled group, above Inside Rusu.

## Open threads

No open threads yet.
