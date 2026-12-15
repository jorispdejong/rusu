# Content tree

## What & why

The site knows nothing about the docs until it reads them. From a folder of Markdown files it needs the pages, their order, the address of each, which page stands under which, and which comes before and after. Worked out in each component that needs it, these answers differ. This plan holds the one place that works them out. How a page is rendered is held by [page.md](page.md).

## Approach

### The files

A page is a Markdown file under `content/`, at any depth. A file that does not end in `.md` is no page.

- **The first line is the title,** as a level-one heading. The body is everything after it, without the space around it. The source is the file as written, without a byte-order mark and with every line ending as a single line feed. So a file saved on Windows is a page like any other.
- **`index.md` is the page of its folder.** The `index.md` at the top is the first page of the site, at `/`.
- **A number and a dash before a name set its place,** such as `02-reference` or `01-install.md`. They are left out of the address.
- **The address of a page is its path without the numbers and the extension.** `02-reference/01-init.md` is at `/reference/init`.

### The tree

Every page but the first has a parent, the page at the address one part shorter. The children of a page stand in the order of their names as written. A number in a name counts as a number, so `10-` comes after `2-`. The reading order of the site is the tree walked depth first, a page before its children.

The docs are split into parts. The pages at `/for-humans` and under it are How Rusu Works, held by [how-rusu-works/](../how-rusu-works/README.md). The pages at `/surface` and under it are The Surface, held by [the-surface.md](../the-surface.md). Every other page is a main page, among them one whose address only starts with the letters of a part, such as `/surface-area`. Each page knows its part. The part of an address is read from its first piece alone. Each part starts at its top address, which is `/` for the main pages. One module holds the parts with their top addresses and reads the part of an address, so the tree and the header of [shell.md](shell.md) never disagree on a part. The previous and the next page of a page are its neighbours in reading order among the pages of its own part, so they never lead from one part into another.

Building the tree fails, with the path or the address in the message, in these cases.

- A page has no title on its first line.
- The folder holds no `index.md` at the top.
- A page stands in a folder that has no `index.md`, so it has no parent.
- Two files give one address, such as `01-install.md` and `02-install.md`.

A failure stops the build of the site. So a page that would be unreachable or untitled never ships.

### What the site asks

The tree is built from the files as a list, without touching the disk. A second module reads the folder from the disk into that list. So the rules above are tested on lists written in the test.

The site asks the tree for these.

- Every page, in reading order.
- The page at a list of path parts, or nothing.
- The outline of each part, each entry a title, an address and its children. A part is outlined as its top page without children, followed by the children of that page in its part. The top page of the main pages is the first page. The top page of any other part is the page at the address of that part, such as `/for-humans`. Each top page stands in its outline under its own title. While the docs hold no page at the top address of a part, the outline of that part is empty.
- The previous and the next page of a page, within its part, each as a title and an address.

The folder is read once per build of a page, however many components ask.

## Steps

- [x] Build the tree from the files, with its refusals and its tests.
- [x] Keep previous and next inside the part of a page, and outline each part on its own.
- [x] Add How Rusu Works and The Surface as parts, at `/for-humans` and `/surface`.

## Open threads

No open threads yet.
