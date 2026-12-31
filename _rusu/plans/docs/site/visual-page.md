# Visual page

## What & why

A page of For humans or of Ideas shows figures. An agent reads the same page as Markdown, where the markup of a figure means nothing to it. Each figure belongs to one heading, and headings are renamed, moved and removed as the text changes. This plan holds how a page gets its figures. One page of the docs is held by [page.md](page.md), and the drawings a figure is built from by [figure-kit/](figure-kit/README.md).

## Approach

A visual page is a Markdown file plus figures in code. The Markdown holds the title, one heading per figure and a short plain account of what the figure shows. The markup of a figure stays in the code, so the `.md` address of the page serves only text.

The figures of one page live in a folder under `src/visual/pages/` in `apps/docs`. The folders follow the address of the page. So the first is named after its part, `for-humans` or `ideas`.

- **The registry names the figures of a page, by the address of the page.** The route of [page.md](page.md) asks the registry about each page it renders. A page the registry names is a visual page. So is every page of For humans and of Ideas, even one without a figure of its own. Every other page renders as [page.md](page.md) holds.
- **The base addresses of the groups of For humans have one home,** beside the folders of its pages. The registry and the pictures of [in-depth.md](../for-humans/in-depth.md) both build on them, so a group that moves is changed there once for both.
- **A figure is a component bound to one heading, by the id of that heading.** How a heading gets its id, and where the body places the figure, is held by [page.md](page.md).
- **A binding that does not match its page fails the build,** with the address of the page and the id in the message. The build fails when a figure names a heading its page lacks. So a renamed heading never drops a figure unseen. It also fails when two figures are bound to one heading.
- **A registry entry for a page the docs lack fails the build,** with the address in the message. The check runs while the paths of the docs are listed. So a page that is renamed or removed never leaves its figures behind unseen.
- **The contents list under the heading In depth renders as entries with pictures,** as [in-depth.md](../for-humans/in-depth.md) holds.
- **A visual page keeps the header, the body and the neighbours of a page of the docs,** as [page.md](page.md) holds them.
- **A visual page has no outline beside it.** So a figure and the previous and next links span the whole width of the main area, while the prose keeps its column.

## Steps

- [x] Build the registry, the binding of a figure to its heading with its refusals, and the visual page.

## Open threads

No open threads yet.
