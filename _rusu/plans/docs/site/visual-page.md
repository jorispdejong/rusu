# Visual page

## What & why

A page written for a person, such as a page of How Rusu Works, shows figures. A page of the docs is a Markdown file that renders no raw HTML. A figure written into the Markdown would reach an agent at the `.md` address as markup it cannot read. A figure placed by hand in the code of one page drifts from the headings of that page. This plan holds how a page gets its figures. One page of the docs is held by [page.md](page.md), and the drawings a figure is built from by [figure-kit/](figure-kit/README.md).

## Approach

A visual page is a Markdown file plus figures in code. The Markdown holds the title, one heading per figure and a short plain account of what the figure shows. It holds no markup for a figure, so its `.md` address serves only text.

The figures of one page live in a folder under `src/visual/pages/` in `apps/docs`. Its first folder is named after the part, `how-rusu-works` or `the-surface`, and below it the folders follow the address of the page under the top page of that part.

- **The registry names the figures of each visual page, by the address of the page.** Each figure is a component bound to the id of one heading. Both routes of [page.md](page.md) ask the registry about the page they render. A page the registry names is a visual page. So is every page of How Rusu Works, even one without a figure of its own. Every other page renders as [page.md](page.md) holds.
- **A figure is bound to a heading by the id of that heading,** the id [page.md](page.md) gives it. A heading whose text repeats an earlier one is bound by its id with the number, such as `steps-1`.
- **A figure stands between its heading and the account under that heading,** where the body of [page.md](page.md) renders it.
- **A binding that does not match its page fails the build,** with the address of the page and the id in the message. A figure that names a heading its page lacks fails, so a renamed heading never leaves a figure silently dropped. Two figures bound to one heading fail too.
- **A registry entry for a page the docs lack fails the build,** with the address in the message. The check runs while the paths of the docs are listed. So a page that is renamed or removed never leaves its figures behind unseen.
- **The contents list under the heading In depth renders as entries with pictures,** as [in-depth.md](../how-rusu-works/in-depth.md) holds.
- **A visual page keeps the header, the body and the neighbours of a page of the docs.** It has the parent link, the title, and previous and next, beside the tree of pages. It has no control that hands out the Markdown, as [page.md](page.md) holds.
- **A visual page has no outline beside it.** So a figure spans the whole width of the main area, while each element of the prose keeps the column of at most 720 pixels. The styles of the prose stop at a figure, as [page.md](page.md) holds.

## Steps

- [x] Build the registry, the binding of a figure to its heading with its refusals, and the visual page.

## Open threads

No open threads yet.
