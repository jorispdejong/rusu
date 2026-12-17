# Shell

## What & why

A reader who lands on one page of the docs has to see what else the docs hold and where this page stands. A crawler has to learn which addresses are pages. This plan holds what surrounds every page. One page is held by [page.md](page.md).

## Approach

The app takes its TypeScript, ESLint and PostCSS setup from `@rusu/config`. Its stylesheet imports Tailwind, the theme of `@rusu/ui` and the motion of `@rusu/ui`. It compiles the packages of the workspace it imports. The image optimiser of Next.js is off, since no page needs it. The security headers and the caching of pages are shared with the website, as [utils.md](../../workspace/utils.md) holds. In development it listens on port 3001.

### The layout

The root layout sets the language to English, loads the fonts of `@rusu/ui`, runs the theme script and the watch for failed scripts of `@rusu/ui` in the head, and renders the header above the page. Every page but the [first](first-page.md) stands in a row beside the tree of pages. The row keeps one content edge of at most 1440 pixels. On a page of [For humans](../for-humans/README.md) or of [Thoughts in progress](../thoughts-in-progress/README.md) the tabs of its part stand between the header and the row, from the width `lg` up.

The tab shows the mark of `@rusu/brand`, with `/favicon.ico` for a reader that takes no vector file and the apple icon for the home screen of a phone, and the browser colours its bar in the ground colour of the theme the system prefers. The title of a page is its own name, the label of its part and "Rusu Docs", joined by pipes, such as "New project | For agents | Rusu Docs". Pages of two parts share a name, and the part tells their tabs apart. The top page of a part is titled with the label of the part alone, and the first page with "Rusu Docs". The description of a page is the start of its first paragraph, in whole sentences up to 200 characters. A page without a paragraph, and the first page, take the description of the site.

A shared link reads the docs as a website named "Rusu Docs", with the title and the description of its page. Every page shares one picture, "Docs for agents and humans" beside the mark of Rusu. It is a JPEG in sRGB of 2400 by 1260 pixels, in the look of the [pictures of the website](../../website/app.md), and lies in `src/shell/share-picture.jpg`. The first page also states the name of the site as structured data, which a search engine shows above a result.

Every page names its own address under `https://docs.rusu.app` both as canonical and as the address of a shared link.

### The header

The header is the docs' own. It stays at the top of the window. The page does not bounce past its top or its bottom, so the header never moves with such a bounce. The stylesheet sets `overscroll-behavior-y: none` on `html` for this. Its height is `--site-header-height`, which the docs set to 4rem at every width. Its ground is the page colour with a faint rule below. The user wants the ground "fully solid", so nothing behind the header shows through it. It looks the same however far the page scrolls. Its content keeps one edge of at most 1440 pixels. The `Logo` of `@rusu/ui` stands at the left and leads to the first page. From the width `lg` up, a navigation named "Sections" stands in the middle, and a link to GitHub and the theme switch of `@rusu/ui` stand at the right, each an icon of 20 pixels. Below `lg` the header holds the logo and the button of [the menu](#the-menu) alone. The GitHub link is the `GitHubLink` of `@rusu/ui`.

The sections are the parts of [content-tree.md](content-tree.md), one link each. "For agents" leads to `/for-agents` and "For humans" to `/for-humans`. "Thoughts in progress" leads to `/thoughts-in-progress` and stands right of "For humans". The user asked for it as "an invisible button on the right of "For humans"" that shows "when hovering over it", with For agents and For humans "still in the center". So outside Thoughts in progress the link takes no width in the navigation and stands beyond its right edge, and For agents and For humans alone are centred. It is transparent until the pointer is on it or the keyboard focus shows on it. A screen reader and the Tab key reach it even while it is transparent. While a page of Thoughts in progress is open the link shows and takes its width, so the three are centred together. The user asked that "the 3 items in the header slide to the center" then, "with a smooth transition". The width of the link grows or shrinks over 500 milliseconds with the easing `settle`, so the sections slide on a move into or out of Thoughts in progress. A reader who asked for reduced motion sees them move at once. Why the part has no plain section is held by [thoughts-in-progress/](../thoughts-in-progress/README.md). A section is set in the regular weight. The section of the open page has a tinted pill behind it and is announced as current. While its top page is open, it is announced as the current page. Its text stays as it is, as [docs-ui.md](../../../conventions/docs-ui.md) holds. On the first page no section is marked. The part of the open page is read from its address, so the header knows it without the tree.

### The tree of pages

The tree of pages is a navigation named "Pages". It lists the outline of the part the open page belongs to, from [content-tree.md](content-tree.md). That is the top page of the part and then its children, each with its own children indented under it behind a hairline. In a part with [tabs](#the-tabs-of-a-part) it lists the open section alone. Its page comes first under the title "Overview", followed by its children at the same level, each with its own children indented under it. So the top page of the part lists as "Overview" alone. An address in such a part that lies in no section lists nothing. The entry of the open page has the same tinted pill as the open section of the header, with its text in full ink at the regular weight, and is announced as the current page.

From the width `lg` up the tree stands in a column left of the page. The column stays in view below the header while the page scrolls, and scrolls on its own when the tree is longer than the window below the header. Below `lg` the column is hidden, and the pages are reached through [the menu](#the-menu). There an entry of the tree is at least 44 pixels tall, so a finger hits it.

### The tabs of a part

For humans and Thoughts in progress each have a row of tabs. The user asked for Thoughts in progress to have "a subheader for it, similar to the subheader in for humans". The tabs are a navigation named after their part, "For humans" or "Thoughts in progress". They stand only on a page of that part, from the width `lg` up, across the full width of the window below the header. Below `lg` [the menu](#the-menu) takes their place. They scroll with the page. Their ground is a faint tint of ink with a faint rule below.

Each entry at the top level of the outline of the part is one tab, in the order of the outline. That is the top page of the part, followed by each of its sections. A tab leads to the page of its entry. A tab shows a short label, while its page keeps its own title and address. In For humans, What a project holds reads Components, Using it reads Usage, Maintaining it reads Maintenance, A session reads Session and The library reads Library. The top page of For humans, Installation and Add to project show their titles, Overview, Installation and Add to project. The top page of Thoughts in progress reads Overview, and each design shows its title, such as Orchestration. A label is found by the address of its section, so an entry with no label, or a section whose address changes, shows the title of its page. The open section is the tab whose page is the open page or holds it among its descendants. A page holds another only by an exact address, so `/for-humans/library-notes` lies in no section beside `/for-humans/library`.

The tabs stand centred in one row, in text of 14 pixels, a step below the small size of text. The open tab is underlined in `blue` with its text in full ink. Its underline is exactly as wide as its text. Every other tab is in faded ink, and under the pointer it turns full ink with a faint underline. The open tab is announced as the current page while its own page is open, and as current while a page below it is open.

### The menu

Below the width `lg` one menu in the header leads through every part of the docs. The user asked to take the narrow screen of `learn.chatgpt.com/docs` as the inspiration for it. Nothing stands between the header and the page, so a page of For humans has no tabs and no tree above it.

A button with two lines, named "Open the menu", stands at the right of the header. It opens a modal dialog named "Menu" that covers the whole screen in the ground colour. The dialog fades in over 200 milliseconds, and its content slides 10 pixels down into place. A reader who asked for reduced motion sees it open at once. The top of the dialog repeats the header, with the logo and a button with a cross, named "Close the menu", which takes the focus. A click on any link in the menu, a change of page, the key Escape and a widening of the window to `lg` each close it.

Below the header of the dialog stands a row of tabs, a group named "Part of the docs", with one tab for For agents and one for For humans. Thoughts in progress has no tab. Each tab is a button that is announced as pressed while its part is shown. The shown tab is underlined in `blue` with its text in full ink, and every other tab is in faded ink. The tabs are text in the body size, with a faint rule below the row. The user does not want this control to be a switch. A tab swaps the list below it in place and leads to no page. The menu first shows the part of the open page, and For humans on a page in no part. On a page of Thoughts in progress it shows Thoughts in progress, and no tab is pressed. Each opening starts afresh from the open page.

The list below the tabs is a navigation named "Pages". It lists the outline of the shown part, each entry in a row at least 48 pixels tall in the body size. An entry is named as its tab is named, so Using it reads Usage and the top page of Thoughts in progress reads Overview. An entry without children is a link, and the entry of the open page has the pill of the tree of pages. An entry with children folds open in place, with a chevron that turns as it does. It is open from the start when it holds the open page. Folded open, it lists its own page under the title "Overview", followed by its children, as the tree of pages does, indented behind a hairline. The list scrolls on its own. When the open page would stand below the visible part of the list, the list opens scrolled so the open page stands in its middle. Otherwise it opens at its top.

A foot stays at the bottom of the dialog, below a faint rule and above the safe area of the screen. It holds the GitHub link and the theme switch as icons of 24 pixels, each inside a target of 48 pixels. The user asked to "reduce the GitHub and dark theme buttons to just icons", and said "the icons need to be relatively large. But still, I don't want them to be as large as the buttons."

### Moving between pages

A move from one page to another fades the old page out and the new page in. The user asked for a fade between all pages, "very quickly but smooth". The fade out takes 90 milliseconds, and the fade in takes 180 milliseconds and starts when the fade out ends. Both are set in `src/shell/page-fade.css`, and both ease out.

The fade is a view transition of React, in `src/shell/page-fade.tsx`. It wraps the first page, the tabs and the row of every other page together, and each page of a part on its own, keyed by its address. So a move between the first page and a part fades the tabs, the tree of pages and the page. A move between two pages of the parts fades only the page. The tree of pages and the tabs keep their place, and what changes in them blends from old to new in the 250 milliseconds a browser takes by default. The header has a transition name of its own, so it stands still above the fading page. Its old picture is hidden and its new one is shown without an animation, so the header is never blended from old to new, and the slide of its sections plays as it runs. A click goes through the fade to the page below it. A reader who asks for reduced motion gets the new page at once. React runs no view transition on the back and forward buttons of the browser, so those moves change the page at once too.

### What a crawler reads

- `/robots.txt` allows every crawler, keeps it out of the internal path that serves the Markdown, the first page at `/raw` included, and names the sitemap.
- `/sitemap.xml` lists every page of the tree under `https://docs.rusu.app`.
- The address of a page with `.md` added, `/index.md` and `/llms.txt` are rewritten to the route of [markdown.md](../for-agents/markdown.md). So is the plain address of a page when an agent asks for it, as that plan states. This rewrite runs before the built pages are looked up.
- The server keeps the answer to an address that names no page in memory only, through `isrFlushToDisk`. Written to disk, every mistyped address would leave a file behind for good.

## Steps

- [x] Stand up the app with its layout, its header, the tree of pages, the sitemap and the rewrites.
- [x] Lead to For agents and to For humans from a section of the header, and show only the outline of the open part in the tree of pages.
- [x] Mark the open section and the open page with the same pill.
- [x] Lead through the sections of For humans with a row of tabs below the header, and list only the open section in the tree of pages.
- [x] Lead to Thoughts in progress from a link in the header that shows on hover and slides the sections to the centre while the part is open, and through its pages with a row of tabs.
- [x] Fade the old page out and the new page in on every move between pages.
- [x] Below the width `lg`, lead through every part from one menu in the header.
- [!] Settle whether search engines show the pages of Thoughts in progress. Awaiting answer in QUESTIONS.md.

## Open threads

No open threads yet.
