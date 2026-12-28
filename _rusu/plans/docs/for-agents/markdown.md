# Markdown

## What & why

An agent that opens the address of a page gets a rendered page. It has to take that page apart to find the text. Reading the rendered page also costs many times what reading the text costs. This plan holds how a page hands out its Markdown. How the page is rendered for a person is held by [page.md](../site/page.md).

## Approach

The source of every page is served as `text/markdown` at the address of the page with `.md` added. The source of the first page is at `/index.md`. The response asks search engines not to index it. An address that names no page answers 404 with a short text, as [not-found.md](../../workspace/not-found.md) holds. Every rendered page points to its Markdown address, as [metadata.md](../site/shell/metadata.md) holds. The Markdown of the first page is also served at `/llms.txt`, because some agents look there first.

An agent rarely knows that the `.md` address exists. So the plain address of a page answers with the same Markdown when the request comes from an agent. These requests count as such.

- The request says it accepts `text/markdown`. Only a tool that prefers Markdown asks for it, and a browser does not.
- The request comes from `curl` or `wget`. An agent runs these in a shell, and they do not say which form they want.

Every other request gets the rendered page. A search engine and a preview of a shared link therefore read the page a person sees. An address with a file extension, such as `/sitemap.xml`, gives every request the same answer. The rewrites that lead to the route are held by [app.md](../site/shell/app.md).

One plain address thus has two answers, and a cache must not hand the Markdown to a person. Every answer asks a cache to check with the site before each use, as [utils.md](../../workspace/utils.md) holds. The site also sets a `Vary` on `Accept` and `User-Agent` at every plain address. A page built ahead of time goes out without that `Vary`, in both forms.

The control on a page that offers this Markdown to a person is held by [copy-page.md](copy-page.md).

## Steps

- [x] Serve the Markdown of every page at its own address.
- [x] Answer an agent with Markdown at the plain address of a page.

## Open threads

- What happens to the `Vary` that does not reach a page built ahead of time is asked in `q-dbc8`.
