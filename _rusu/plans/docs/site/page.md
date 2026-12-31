# Page

## What & why

A page of the docs is long prose. Its reader has to see where they are in it and link to one section. At the end they have to find the next page. This plan holds one page as a person sees it. How a page hands its Markdown to an agent is held by [markdown.md](../for-agents/markdown.md). The tree the page stands in is held by [content-tree.md](content-tree.md), and what surrounds every page by [shell/](shell/README.md).

## Approach

### The article

A page renders as an article in one column of at most 720 pixels, with an outline beside it on a wide screen.

The article opens with a header. When the parent of the page stands in the same part, the header names it above the title, as a link in small blue capitals. So the top page of a part names no parent. The title is the top-level heading. Only a page for agents has the control of [copy-page.md](../for-agents/copy-page.md), beside its title. Where the header is too narrow for both, the control stands below the title.

The body is the Markdown of the page, with tables, strikethrough and task lists. Raw HTML in the Markdown is left out.

**Headings.** A heading of the second, third or fourth level gets an id.

- The id is made from the text a reader sees, without the marks of a link, of emphasis or of code.
- The text is lowercased. Its words are split at spaces, dashes and underscores and joined by single dashes. Of the other characters, only the letters `a` to `z` and the digits are kept.
- A heading whose id an earlier heading already has gets a number after it. The number counts up from `-1` until the id is free. So the headings Steps, Steps and Steps 1 get `steps`, `steps-1` and `steps-1-1`.
- A heading that keeps no letter and no digit gets the id `section`.
- A heading inside a quote or a list gets no id and stands outside the outline.
- A heading that a link jumps to comes to rest 1.5rem below the header of the site.

**Links.** The address of a link decides where it leads.

- A link that starts with `#` jumps inside the page.
- A link with a scheme, such as `https:` or `mailto:`, leads to another site. So does a link with two leading slashes. Both open a new tab, as the `ExternalLink` of [ui.md](../../workspace/ui.md) does.
- Every other link is a path or a relative address, and leads inside the site. When it names the Markdown address of a page, it leads to the page itself. So a person who follows it stays in the rendered docs.
- The schemes a link may have are `http:`, `https:`, `irc:`, `ircs:`, `mailto:` and `xmpp:`. A link with any other scheme loses its address. So a scheme that could run code, such as `javascript:`, never reaches the page.

**Code and tables.** A block of code and a table each stand in a frame and scroll sideways inside it. Code inside a sentence breaks where the line ends. So a long path never makes the page scroll sideways.

**Figures.** The body takes figures keyed by the id of a heading, and renders each right after its heading. Which pages have figures, and how they get them, is held by [visual-page.md](visual-page.md). The styles of the prose stop at a figure, so a figure is drawn by its own styles alone. Each element of the prose is at most 720 pixels wide, while a figure may be wider.

The article ends with the previous and the next page in reading order, below a rule. The first page of a part has no previous link, and its last page has no next link. Each link holds a text and a round disc with an arrow. The text is a small label, "Previous" or "Next", above the title of the page in the display face. The links stand directly on the ground of the page, without a frame or a card.

- The previous page stands at the left, with a pale ink disc and an arrow that points left.
- The next page stands at the right, aligned right, with a solid `blue` disc and an arrow that points right. The stronger colour leads the reader to the next page.
- On hover the title turns `blue` and the arrow moves a little in its own direction.
- From the width `sm` the disc stands beside its text. Below it the disc stands above its text, and the two links still share one row.

### The outline

The outline lists the headings of the second to the fourth level, in order. Each entry shows the text a reader sees and links to the id of its heading. The shallowest level on the page stands at the left, and every deeper one is indented by the same step. A page without such headings has no outline.

The headings are read once per page, with the same Markdown parser and extensions the body is rendered with. The body takes its ids from that list, by the line each heading stands on. So a page that takes something out of its body before rendering keeps every other line at its number. The outline and the article then always agree on what a heading is and on its id.

The outline marks the section being read. That is the last heading that has passed a line 140 pixels below the top of the window. While no heading has passed the line, the first one is marked. At the end of a page that scrolls, the last heading is marked, because a short last section can never reach the line. The marked entry is announced as the current location.

Which heading is marked is worked out by a plain function from the positions of the headings. The component only measures them on each scroll.

### The routes

The route `/` is the [first page](first-page.md), which is not an article. Every other page is served by one route that takes the parts of its path. The paths are listed ahead of time from the tree. A path outside the list shows the [page not found](../../workspace/not-found.md). The route renders a page as this plan states, unless it is a visual page. Which pages are visual and how they render is held by [visual-page.md](visual-page.md). The title and the address a page gives a browser and a crawler are held by [metadata.md](shell/metadata.md).

## Steps

- [x] Render a page with its header, its body, its outline and its neighbours.

## Open threads

No open threads yet.
