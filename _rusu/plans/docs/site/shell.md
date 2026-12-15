# Shell

## What & why

A reader who lands on one page of the docs has to see what else the docs hold and where this page stands. A crawler has to learn which addresses are pages. This plan holds what surrounds every page. One page is held by [page.md](page.md).

## Approach

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind, the theme of `@rusu/ui` and the motion of `@rusu/ui`. It compiles the packages of the workspace it imports. In development it listens on port 3001.

### The layout

The root layout sets the language to English, loads the fonts of `@rusu/ui`, runs the theme script of `@rusu/ui` in the head, and renders the header above a row that holds the tree of pages and the page. The row keeps one content edge of at most 1440 pixels.

The tab shows the mark of `@rusu/brand`, and the browser colours its bar in the ground colour of the theme the system prefers. A shared link reads the docs as a website named "Rusu Docs", shown as a summary card. Every page names its own address under `https://docs.rusu.app` both as canonical and as the address of a shared link.

### The header

The header is the docs' own. It stays at the top of the window, `--site-header-height` tall, which the docs set to 4rem at every width. It always has a ground of the page colour, blurred and slightly see-through, with a faint rule below, and it does not change as the page scrolls. On one content edge of at most 1440 pixels it holds the `Logo` of `@rusu/ui` at the left, leading to the first page, a navigation named "Sections" in the middle, and at the right a link to GitHub and the theme switch of `@rusu/ui`. The GitHub link is the mark of GitHub alone, opens a new tab and is named "GitHub (opens in a new tab)" for a screen reader.

The sections are the parts of [content-tree.md](content-tree.md), one link each. "For agents" leads to the first page and stands for the main pages. "For humans" leads to `/for-humans` and stands for How Rusu Works. A part that holds designs in progress, such as The Surface, has no section, as [the docs](../README.md) holds. A section is set in the regular weight. The section of the open page has a tinted pill behind it and is announced as current, as the current page while its top page is open. Its text stays as it is, because the user said "The header options texts should not be bold nor change when selected". On a page of a part without a section, no section is marked. The part of the open page is read from its address, so the header knows it without the tree.

Below the width `sm` the sections, the GitHub link and the switch give way to the `SiteMenu` of `@rusu/ui`. It holds the two sections, with the section of the open page in blue, GitHub as an `ExternalLink`, and the labelled switch.

### The tree of pages

The tree of pages is a navigation named "Pages". It lists the outline of the part the open page belongs to, from [content-tree.md](content-tree.md): the top page of that part and then its children, each with its own children indented under it behind a hairline. The entry of the open page has the same tinted pill as the open section of the header, with its text in full ink at the regular weight, and is announced as the current page.

On a wide screen the tree stands in a column left of the page. The column stays in view below the header while the page scrolls, and scrolls on its own when the tree is longer than the window below the header. On a narrow screen the tree folds into a control named "Pages" above the page, closed until the reader opens it.

### What a crawler reads

- `/robots.txt` allows every crawler, keeps it out of the internal path that serves the Markdown, the first page at `/raw` included, and names the sitemap.
- `/sitemap.xml` lists every page of the tree under `https://docs.rusu.app`.
- The address of a page with `.md` added, and `/index.md`, are rewritten to the route that serves the Markdown of [page.md](page.md).

## Steps

- [x] Stand up the app with its layout, its header, the tree of pages, the sitemap and the rewrites.
- [x] Lead to the main pages and to How Rusu Works from a section of the header, and show only the outline of the open part in the tree of pages.
- [x] Mark the open section and the open page with the same pill.

## Open threads

No open threads yet.
