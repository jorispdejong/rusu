# Markdown

## What & why

An agent that is handed the address of a page gets a rendered page, and has to take it apart to find the text. A person who wants to give a page to their agent has the same problem. This plan holds how a page hands out its Markdown. How the page is rendered for a person is held by [page.md](../site/page.md).

## Approach

The source of every page is served as `text/markdown` at the address of the page with `.md` added, and that of the first page at `/index.md`. The response asks search engines not to index it. An address that names no page answers 404. The rewrite that leads from such an address to the route is held by [shell.md](../site/shell.md).

A page for agents also offers its Markdown through a control at the top right, beside the title. The control holds "Copy page" and "View as Markdown". "Copy page" copies the source to the clipboard, reads "Copied" for a moment and announces the change. A failed copy is logged and leaves the label as it was. "View as Markdown" opens the Markdown address in a new tab.

A page of For humans or of Miscellaneous is written for a person and has no such control, because the user said these pages are "only for users to understand how Rusu works under the hood". Its Markdown is still served at its `.md` address.

## Steps

- [x] Serve the Markdown of every page at its own address.
- [x] Show the control on a page for agents only.

## Open threads

No open threads yet.
