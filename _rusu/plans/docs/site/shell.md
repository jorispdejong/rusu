# Shell

## What & why

A reader who lands on one page of the docs has to see what else the docs hold and where this page stands. A crawler has to learn which addresses are pages. This plan holds what surrounds every page. One page is held by [page.md](page.md).

## Approach

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind, the theme of `@rusu/ui` and the motion of `@rusu/ui`. It compiles the packages of the workspace it imports. In development it listens on port 3001.

### The layout

The root layout sets the language to English, loads the fonts of `@rusu/ui`, runs the theme script of `@rusu/ui` in the head, and renders the header above the page. Every page but the [first](first-page.md) stands in a row beside the tree of pages. The row keeps one content edge of at most 1440 pixels. On a page of [For humans](../for-humans/README.md) the tabs of its sections stand between the header and the row.

The tab shows the mark of `@rusu/brand`, and the browser colours its bar in the ground colour of the theme the system prefers. A shared link reads the docs as a website named "Rusu Docs", shown as a summary card. Every page names its own address under `https://docs.rusu.app` both as canonical and as the address of a shared link.

### The header

The header is the docs' own. It stays at the top of the window. The page does not bounce past its top or its bottom, so the header never moves with such a bounce. The stylesheet sets `overscroll-behavior-y: none` on `html` for this. Its height is `--site-header-height`, which the docs set to 4rem at every width. Its ground is the page colour with a faint rule below. The user wants the ground "fully solid", so nothing behind the header shows through it. It looks the same however far the page scrolls. Its content keeps one edge of at most 1440 pixels. The `Logo` of `@rusu/ui` stands at the left and leads to the first page. A navigation named "Sections" stands in the middle. A link to GitHub and the theme switch of `@rusu/ui` stand at the right. The GitHub link is the mark of GitHub alone, opens a new tab and is named "GitHub (opens in a new tab)" for a screen reader.

The sections are the parts of [content-tree.md](content-tree.md), one link each. "For agents" leads to `/for-agents` and "For humans" to `/for-humans`. Miscellaneous has no section, as [miscellaneous/](../miscellaneous/README.md) holds. A section is set in the regular weight. The section of the open page has a tinted pill behind it and is announced as current. While its top page is open, it is announced as the current page. Its text stays as it is, as [docs-ui.md](../../../conventions/docs-ui.md) holds. On the first page and on a page of Miscellaneous no section is marked. The part of the open page is read from its address, so the header knows it without the tree.

Below the width `sm` the sections, the GitHub link and the switch give way to the `SiteMenu` of `@rusu/ui`. It holds the two sections, with the section of the open page in blue, GitHub as an `ExternalLink`, and the labelled switch.

### The tree of pages

The tree of pages is a navigation named "Pages". It lists the outline of the part the open page belongs to, from [content-tree.md](content-tree.md). That is the top page of the part and then its children, each with its own children indented under it behind a hairline. In For humans it lists the open section alone. Its page comes first under the title "Overview", followed by its children at the same level, each with its own children indented under it. So the top page of For humans lists as "Overview" alone. An address in For humans that lies in no section lists nothing. The entry of the open page has the same tinted pill as the open section of the header, with its text in full ink at the regular weight, and is announced as the current page.

On a wide screen the tree stands in a column left of the page. The column stays in view below the header while the page scrolls, and scrolls on its own when the tree is longer than the window below the header. On a narrow screen the tree folds into a control named "Pages" above the page, closed until the reader opens it. When the tree holds one page without children, the narrow screen shows no such control.

### The tabs of For humans

The tabs are a navigation named "For humans". They stand only on a page of For humans, across the full width of the window below the header. They scroll with the page. Their ground is a faint tint of ink with a faint rule below.

Each entry at the top level of the outline of For humans is one tab, in the order of the outline. That is the top page of the part, followed by each of its sections. A tab leads to the page of its entry. A tab shows a short label, while its page keeps its own title and address. What a project holds reads Components, Using it reads Usage, Maintaining it reads Maintenance, A session reads Session and The library reads Library. The top page and Installation show their titles, Overview and Installation. A label is found by the address of its section, so an entry with no label, or a section whose address changes, shows the title of its page. The open section is the tab whose page is the open page or holds it among its descendants. A page holds another only by an exact address, so `/for-humans/library-notes` lies in no section beside `/for-humans/library`.

The tabs stand centred in one row, in text of 14 pixels, a step below the small size of text. The open tab is underlined in `blue` with its text in full ink. Its underline is exactly as wide as its text. Every other tab is in faded ink, and under the pointer it turns full ink with a faint underline. The open tab is announced as the current page while its own page is open, and as current while a page below it is open.

When the row is wider than the window, it scrolls sideways with no scrollbar shown. Each time the open section changes, the row scrolls so the open tab stands in its middle.

### Moving between pages

A move from one page to another fades the old page out and the new page in. The user asked for a fade between all pages, "very quickly but smooth". The fade out takes 90 milliseconds, and the fade in takes 180 milliseconds and starts when the fade out ends. Both are set in `src/shell/page-fade.css`, and both ease out.

The fade is a view transition of React, in `src/shell/page-fade.tsx`. It wraps the first page, the tabs and the row of every other page together, and each page of a part on its own, keyed by its address. So a move between the first page and a part fades the tabs, the tree of pages and the page. A move between two pages of the parts fades only the page. The tree of pages and the tabs keep their place, and what changes in them blends from old to new in the 250 milliseconds a browser takes by default. The header has a transition name of its own, so it stands still above the fading page. A click goes through the fade to the page below it. A reader who asks for reduced motion gets the new page at once. React runs no view transition on the back and forward buttons of the browser, so those moves change the page at once too.

### What a crawler reads

- `/robots.txt` allows every crawler, keeps it out of the internal path that serves the Markdown, the first page at `/raw` included, and names the sitemap.
- `/sitemap.xml` lists every page of the tree under `https://docs.rusu.app`.
- The address of a page with `.md` added, `/index.md` and `/llms.txt` are rewritten to the route of [markdown.md](../for-agents/markdown.md). So is the plain address of a page when an agent asks for it, as that plan states. This rewrite runs before the built pages are looked up.

## Steps

- [x] Stand up the app with its layout, its header, the tree of pages, the sitemap and the rewrites.
- [x] Lead to For agents and to For humans from a section of the header, and show only the outline of the open part in the tree of pages.
- [x] Mark the open section and the open page with the same pill.
- [x] Lead through the sections of For humans with a row of tabs below the header, and list only the open section in the tree of pages.
- [x] Fade the old page out and the new page in on every move between pages.

## Open threads

No open threads yet.
