# Copy page

## What & why

A person who wants to give a page to their agent sees the rendered page and not its Markdown. This plan holds the control that hands them the Markdown. The addresses that serve the Markdown are held by [markdown.md](markdown.md). The header around the control is held by [page.md](../site/page.md).

## Approach

A page for agents offers its Markdown through a control at the top right, beside the title. The control holds "Copy page" and "View as Markdown". "Copy page" copies the source to the clipboard. Its label then reads "Copied" for 1.8 seconds, and a screen reader announces the change. A failed copy is logged, and the label stays "Copy page". "View as Markdown" opens the Markdown address in a new tab.

Only a page for agents has the control, because a page of For humans or of Ideas is written for a person.

## Steps

- [x] Show the control on a page for agents only.

## Open threads

No open threads yet.
