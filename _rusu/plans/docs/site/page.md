# Page

## What & why

A page of the docs is long prose. Its reader needs to see where they are inside it, to link to one section, and to move on when it ends. An agent needs the same page as text. This plan holds one page, from its Markdown to what a person and an agent receive. The tree the page stands in is held by [content-tree.md](content-tree.md), and what surrounds every page by [shell.md](shell.md).

## Approach

### The article

A page renders as an article in one column of at most 720 pixels, with an outline beside it on a wide screen.

The article opens with a header. A page whose parent stands in its own part names that parent above the title, as a link in small blue capitals. So the top page of a part names no parent. The title is the top-level heading. Beside the title of a main page stands the control that hands out the Markdown.

The body is the Markdown of the page, with tables, strikethrough and task lists. Raw HTML in the Markdown is not rendered.

- A heading of the second, third or fourth level gets an id made from the text a reader sees, without the marks of a link, of emphasis or of code. The text is lowercased, stripped of punctuation, and its words are joined by single dashes. A heading whose text repeats an earlier one gets a number after its id, `-1` for the first repeat. A heading without a letter or a digit gets `section`. So every id on a page is its own. A heading a link jumps to stands 1.5rem below the header.
- A link that starts with `#` jumps inside the page. A link with a scheme, such as `https:` or `mailto:`, or with two leading slashes leads to another site and opens a new tab, as the `ExternalLink` of [ui.md](../../workspace/ui.md) does. Every other link, a path or a relative address, is a link inside the site. A link whose scheme could run code, such as `javascript:`, loses its address.
- Code stands in a framed block that scrolls sideways inside itself, and so does a table. Code inside a sentence breaks where the line ends, so a long path never makes the page scroll sideways.
- The body takes figures keyed by the id of a heading, and renders each right after its heading. A main page has none. How a page of How Rusu Works or The Surface gets its figures is held by [visual-page.md](visual-page.md).
- The styles of the prose stop at a figure. They reach no element inside one, so a figure is drawn by its own styles alone. Each element of the prose is at most 720 pixels wide, while a figure may be wider.

The article ends with the previous and the next page in reading order, each as a card with its title. The first page has no previous card and the last no next.

### The outline

The outline lists the headings of the second to the fourth level, in order, each as a link to its id, with the text a reader sees. The headings are read once per page, with the same Markdown parser and extensions the body is rendered with. The body takes its ids from that list by the line each heading stands on. So the outline and the article cannot disagree on what a heading is or on its id. The shallowest level on the page stands at the left and a deeper one is indented. A page without such headings has no outline.

The outline marks the section being read. That is the last heading that has passed a line 140 pixels below the top of the window, and the first heading while none has. At the end of a page that scrolls, the last heading is marked, because a short last section can never reach the line. The marked entry is announced as the current location.

Which heading is marked is worked out by a plain function from the positions of the headings. The component only measures them on each scroll.

### The Markdown of a page

The source of every page is served as `text/markdown` at the address of the page with `.md` added, and that of the first page at `/index.md`. The response asks search engines not to index it. An address that names no page answers 404.

The control beside the title of a main page hands out the Markdown. A page of How Rusu Works or The Surface is written for a person and has no such control, as [the docs](../README.md) holds. Its Markdown is still served at its `.md` address. The control holds "Copy page" and "View as Markdown". "Copy page" copies the source to the clipboard, reads "Copied" for a moment and announces the change. A failed copy is logged and leaves the label as it was. "View as Markdown" opens the Markdown address in a new tab.

### The routes

The first page is the route `/`. Every other page is served by one route that takes the parts of its path. The paths are listed ahead of time from the tree, and a path outside the list answers 404. Both routes render a visual page as [visual-page.md](visual-page.md) holds, and every other page as stated here. Which pages are visual is held by [visual-page.md](visual-page.md) too. The title a browser tab shows is the title of the page followed by "Rusu Docs", and "Rusu Docs" alone for the first page. The address a page names as canonical is held by [shell.md](shell.md).

## Steps

- [x] Render a page with its header, its body, its outline, its neighbours and its Markdown address.
- [x] Show the control that hands out the Markdown on a main page only.

## Open threads

No open threads yet.
