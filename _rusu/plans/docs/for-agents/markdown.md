# Markdown

## What & why

An agent that is handed the address of a page gets a rendered page, and has to take it apart to find the text. A person who wants to give a page to their agent has the same problem. This plan holds how a page hands out its Markdown. How the page is rendered for a person is held by [page.md](../site/page.md).

## Approach

The source of every page is served as `text/markdown` at the address of the page with `.md` added, and that of the first page at `/index.md`. The response asks search engines not to index it. An address that names no page answers 404 with a short text, as [not-found.md](../../workspace/not-found.md) holds. Every rendered page names its Markdown address in its head as its alternate form. The first page is served as Markdown at `/llms.txt` too, because some agents look there first.

An agent rarely knows that the `.md` address exists, and a rendered page costs it many times the text. So the plain address of a page answers with the same Markdown when the request comes from an agent. These requests count as such.

- The request says it accepts `text/markdown`. A browser does not ask for it, so only a tool that prefers Markdown does.
- The request comes from `curl` or `wget`, which an agent runs in a shell and which name no form they want.

Every other request gets the rendered page, so a search engine and a preview of a shared link read the page a person sees. The Markdown answered at a plain address tells a cache, through `Vary`, that the answer depends on the request. Next.js drops that word from a rendered page. So every answer also asks a cache to check with the site before each use, as [utils.md](../../workspace/utils.md) holds, and no cache hands the Markdown to a person. An address with a file extension, such as `/sitemap.xml`, is never answered this way. The rewrites that lead to the route are held by [shell.md](../site/shell.md).

A page for agents also offers its Markdown through a control at the top right, beside the title. The control holds "Copy page" and "View as Markdown". "Copy page" copies the source to the clipboard, reads "Copied" for a moment and announces the change. A failed copy is logged and leaves the label as it was. "View as Markdown" opens the Markdown address in a new tab.

A page of For humans or of Thoughts in progress is written for a person and has no such control, because the user said these pages are "only for users to understand how Rusu works under the hood". Its Markdown is still served at its `.md` address.

## Steps

- [x] Serve the Markdown of every page at its own address.
- [x] Show the control on a page for agents only.
- [x] Answer an agent with Markdown at the plain address of a page.

## Open threads

No open threads yet.
