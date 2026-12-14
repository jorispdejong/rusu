# Intent

## What & why

The designs of Rusu are drawn as figures that help a person see how Rusu works inside. A figure teaches a person what pages of prose cannot. The main pages of the docs are written for an agent, which reads a figure poorly, so the figures have no place there. A person who wants to learn how Rusu works inside then has no page to go to. This plan holds the part of the docs that teaches a person. The site it stands in is held by [site/](../site/README.md), and the character of its pages by [docs-ui.md](../../../conventions/docs-ui.md).

## Approach

Inside Rusu is a secondary part of the docs, at `/inside`. Its pages are Markdown files in the one content tree, in `content/90-inside/`. So the tree, the addresses, the sitemap and the `.md` addresses work for them unchanged. The tree of pages shows Inside Rusu as its own labelled group below How Rusu Works, and previous and next stay inside it, as [content-tree.md](../site/content-tree.md) and [shell.md](../site/shell.md) hold. The first page of the docs links to it.

Inside Rusu stays as it is, as the examples that [How Rusu Works](../how-rusu-works/README.md) draws from. The user alone decides when How Rusu Works covers what Inside Rusu shows. On that decision, the pages of Inside Rusu and their plans are deleted. The visual page and the kit serve How Rusu Works too, so they stay.

A page of Inside Rusu is a visual page. Its Markdown holds the text an agent gets, and its figures live in code, bound to its headings. [visual-page.md](visual-page.md) holds how a figure reaches its page. [figure-kit.md](figure-kit.md) holds the parts every figure is built from. The pages of [How Rusu Works](../how-rusu-works/README.md) are visual pages too, built on the same two. [pages/](pages/README.md) holds the pages, what each teaches and the source each is drawn from.

A figure moves with the easings and durations of the website. They live in `packages/ui` and both sites take them from there, as [ui.md](../../workspace/ui.md) holds.

The work has an order, because each stage is built on the one before.

- The foundation comes first: the motion in `packages/ui`, the visual page and the kit. Every page stands on all three.
- The first page of Inside Rusu is built next, as the pilot, and reviewed in a browser. It proves the kit before many pages use it.
- The other pages follow, side by side.
- A page is reviewed in a browser beside the website, and reworked against what the review finds. A fault the kit can prevent is fixed in the kit first.

# Plans

- [x] [visual-page.md](visual-page.md) -> the page that renders a Markdown file with its figures, each bound to a heading
- [x] [figure-kit.md](figure-kit.md) -> the stage and player of a figure, the step rail, and the shared drawings of an agent that travels, a file, the `_rusu/` folder, a plan tree and the other things every figure shows
- [x] [pages/](pages/README.md) -> the pages of Inside Rusu, each teaching one part of Rusu

# Cursor

No step of Inside Rusu is open.

# Open threads

No open threads yet.
