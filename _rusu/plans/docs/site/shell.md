# Shell

## What & why

A reader who lands on one page of the docs has to see what else the docs hold and where this page stands. A crawler has to learn which addresses are pages. This plan holds what surrounds every page. One page is held by [page.md](page.md).

## Approach

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind, the theme of `@rusu/ui` and the motion of `@rusu/ui`. It compiles the packages of the workspace it imports. In development it listens on port 3001.

### The layout

The root layout sets the language to English, loads the fonts of `@rusu/ui`, runs the theme script of `@rusu/ui` in the head, and renders the header above the page. Every page but the [first](first-page.md) stands in a row beside the tree of pages. The row keeps one content edge of at most 1440 pixels.

The tab shows the mark of `@rusu/brand`, and the browser colours its bar in the ground colour of the theme the system prefers. A shared link reads the docs as a website named "Rusu Docs", shown as a summary card. Every page names its own address under `https://docs.rusu.app` both as canonical and as the address of a shared link.

### The header

The header is the docs' own. It stays at the top of the window. Its height is `--site-header-height`, which the docs set to 4rem at every width. Its ground is the page colour, blurred and slightly see-through, with a faint rule below. It looks the same however far the page scrolls. Its content keeps one edge of at most 1440 pixels. The `Logo` of `@rusu/ui` stands at the left and leads to the first page. A navigation named "Sections" stands in the middle. A link to GitHub and the theme switch of `@rusu/ui` stand at the right. The GitHub link is the mark of GitHub alone, opens a new tab and is named "GitHub (opens in a new tab)" for a screen reader.

The sections are the parts of [content-tree.md](content-tree.md), one link each. "For agents" leads to `/for-agents` and "For humans" to `/for-humans`. Miscellaneous has no section, as [miscellaneous/](../miscellaneous/README.md) holds. A section is set in the regular weight. The section of the open page has a tinted pill behind it and is announced as current. While its top page is open, it is announced as the current page. Its text stays as it is, as [docs-ui.md](../../../conventions/docs-ui.md) holds. On the first page and on a page of Miscellaneous no section is marked. The part of the open page is read from its address, so the header knows it without the tree.

Below the width `sm` the sections, the GitHub link and the switch give way to the `SiteMenu` of `@rusu/ui`. It holds the two sections, with the section of the open page in blue, GitHub as an `ExternalLink`, and the labelled switch.

### The tree of pages

The tree of pages is a navigation named "Pages". It lists the outline of the part the open page belongs to, from [content-tree.md](content-tree.md). That is the top page of the part and then its children, each with its own children indented under it behind a hairline. The entry of the open page has the same tinted pill as the open section of the header, with its text in full ink at the regular weight, and is announced as the current page.

On a wide screen the tree stands in a column left of the page. The column stays in view below the header while the page scrolls, and scrolls on its own when the tree is longer than the window below the header. On a narrow screen the tree folds into a control named "Pages" above the page, closed until the reader opens it.

### What a crawler reads

- `/robots.txt` allows every crawler, keeps it out of the internal path that serves the Markdown, the first page at `/raw` included, and names the sitemap.
- `/sitemap.xml` lists every page of the tree under `https://docs.rusu.app`.
- The address of a page with `.md` added, `/index.md` and `/llms.txt` are rewritten to the route of [markdown.md](../for-agents/markdown.md). So is the plain address of a page when an agent asks for it, as that plan states. This rewrite runs before the built pages are looked up.

## Steps

- [x] Stand up the app with its layout, its header, the tree of pages, the sitemap and the rewrites.
- [x] Lead to For agents and to For humans from a section of the header, and show only the outline of the open part in the tree of pages.
- [x] Mark the open section and the open page with the same pill.

## Open threads

No open threads yet.
