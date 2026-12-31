# Outline

## What & why

A page of the docs is long prose. Its reader has to see which sections it holds, and where they are in it. This plan holds the outline beside the article. Where the outline stands is held by [page.md](page.md), and the ids it links to by [body.md](body.md).

## Approach

The outline lists the headings of the second to the fourth level, in order. Each entry shows the text a reader sees and links to the id of its heading. The shallowest level on the page stands at the left, and every deeper one is indented by the same step. A page without such headings has no outline.

The headings are read once per page, with the same Markdown parser and extensions the body is rendered with. The body takes its ids from that list, by the line each heading stands on. So a page that takes something out of its body before rendering keeps every other line at its number. The outline and the article then always agree on what a heading is and on its id.

The outline marks the section being read. That is the last heading that has passed a line 140 pixels below the top of the window. While no heading has passed the line, the first one is marked. At the end of a page that scrolls, the last heading is marked, because a short last section can never reach the line. The marked entry is announced as the current location.

Which heading is marked is worked out by a plain function from the positions of the headings. The component only measures them on each scroll.

## Steps

- [x] Build the outline, and mark the section being read.

## Open threads

No open threads yet.
