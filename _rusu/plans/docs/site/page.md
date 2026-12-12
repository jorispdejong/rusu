# Page

## What & why

A page of the docs is long prose. Its reader needs to see where they are inside it, to link to one section, and to move on when it ends. An agent needs the same page as text. This plan holds one page, from its Markdown to what a person and an agent receive. The tree the page stands in is held by [content-tree.md](content-tree.md), and what surrounds every page by [shell.md](shell.md).

## Approach

### The article

A page renders as an article in one column of at most 720 pixels, with an outline beside it on a wide screen.

The article opens with a header. A page below the first names its parent above the title, as a link in small blue capitals. The title is the top-level heading. Beside it stands the control that hands out the Markdown.

The body is the Markdown of the page, with tables, strikethrough and task lists. Raw HTML in the Markdown is not rendered.

- A heading of the second, third or fourth level gets an id made from its text. The text is lowercased, stripped of punctuation, and its words are joined by single dashes.
- A link whose address starts with one `/` is a link inside the site. A link that starts with `#` jumps inside the page. Every other link opens a new tab, as the `ExternalLink` of [ui.md](../../workspace/ui.md).
- Code stands in a framed block that scrolls sideways inside itself, and so does a table.

The article ends with the previous and the next page in reading order, each as a card with its title. The first page has no previous card and the last no next.

### The outline

The outline lists the headings of the second to the fourth level, in order, each as a link to its id. The marks of inline code and emphasis are left out of its text. A line inside a fenced code block is never a heading. The shallowest level on the page stands at the left and a deeper one is indented. A page without such headings has no outline.

The outline marks the section being read. That is the last heading that has passed a line 140 pixels below the top of the window, and the first heading while none has. At the end of a page that scrolls, the last heading is marked, because a short last section can never reach the line. The marked entry is announced as the current location.

Which heading is marked is worked out by a plain function from the positions of the headings. The component only measures them on each scroll.

### The Markdown of a page

The source of every page is served as `text/markdown` at the address of the page with `.md` added, and that of the first page at `/index.md`. The response asks search engines not to index it. An address that names no page answers 404.

A control beside the title holds two parts. "Copy page" copies the source to the clipboard, reads "Copied" for a moment and announces the change. A failed copy is logged and leaves the label as it was. "View as Markdown" opens the Markdown address in a new tab.

### The routes

The first page is the route `/`. Every other page is served by one route that takes the parts of its path. The paths are listed ahead of time from the tree, and a path outside the list answers 404. The title of a page is its own title followed by "Rusu Docs", and each page names its address under `https://docs.rusu.app` as canonical.

## Steps

- [x] Render a page with its header, its body, its outline, its neighbours and its Markdown address.

## Open threads

No open threads yet.
