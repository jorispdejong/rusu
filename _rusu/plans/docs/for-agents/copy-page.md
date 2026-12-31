# Copy page

## What & why

A person who wants to give a page to their agent sees the rendered page and not its Markdown. This plan holds the control that hands them the Markdown. The addresses that serve the Markdown are held by [markdown.md](markdown.md). The header around the control and the pages that have it are held by [page.md](../site/page.md).

## Approach

The control holds "Copy page" and "View as Markdown". "Copy page" copies the source to the clipboard. Its label then reads "Copied" for 1.8 seconds, and a screen reader announces the change. A failed copy is logged, and the label stays "Copy page". "View as Markdown" opens the Markdown address in a new tab. A screen reader announces that the link does so.

## Steps

- [x] Build the control.

## Open threads

No open threads yet.
