# Page

## What & why

A page of the docs is long prose. Its reader has to know which page this is and where it belongs. At the end they have to find the next page. This plan holds one page as a person sees it. How a page hands its Markdown to an agent is held by [markdown.md](../for-agents/markdown.md). The tree the page stands in is held by [content-tree.md](content-tree.md), and what surrounds every page by [shell/](shell/README.md).

## Approach

### The article

A page renders as an article in one column of at most 720 pixels, with an outline beside it on a wide screen.

The article opens with a header. When the parent of the page stands in the same part, the header names it above the title, as a link in small blue capitals. So the top page of a part names no parent. The title is the top-level heading. Only a page for agents has the control of [copy-page.md](../for-agents/copy-page.md), beside its title. Where the header is too narrow for both, the control stands below the title.

The body is the Markdown of the page, as [body.md](body.md) holds. The outline is held by [outline.md](outline.md).

The article ends with the previous and the next page in reading order, below a rule. The first page of a part has no previous link, and its last page has no next link. Each link holds a text and a round disc with an arrow. The text is a small label, "Previous" or "Next", above the title of the page in the display face. The links stand directly on the ground of the page, without a frame or a card.

- The previous page stands at the left, with a pale ink disc and an arrow that points left.
- The next page stands at the right, aligned right, with a solid `blue` disc and an arrow that points right. The stronger colour leads the reader to the next page.
- On hover the title turns `blue` and the arrow moves a little in its own direction.
- From the width `sm` the disc stands beside its text. Below it the disc stands above its text, and the two links still share one row.

### The routes

The route `/` is the [first page](first-page.md), which is not an article. Every other page is served by one route that takes the parts of its path. The paths are listed ahead of time from the tree. A path outside the list shows the [page not found](../../workspace/not-found.md). The route renders a page as this plan states, unless it is a visual page. Which pages are visual and how they render is held by [visual-page.md](visual-page.md). The title and the address a page gives a browser and a crawler are held by [metadata.md](shell/metadata.md).

## Steps

- [x] Render a page with its header, its body, its outline and its neighbours.

## Open threads

No open threads yet.
