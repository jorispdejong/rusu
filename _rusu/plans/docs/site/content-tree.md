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

The pages at `/inside` and under it are Inside Rusu, a part of the docs of their own, held by [inside/](../inside/README.md). Every other page is a main page, among them one whose address only starts with the letters `inside`, such as `/insider`. Each page knows its part. The previous and the next page of a page are its neighbours in reading order among the pages of its own part, so they never lead from a main page into Inside Rusu or back.

Building the tree fails, with the path or the address in the message, in these cases.

- A page has no title on its first line.
- The folder holds no `index.md` at the top.
- A page stands in a folder that has no `index.md`, so it has no parent.
- Two files give one address, such as `01-install.md` and `02-install.md`.

A failure stops the build of the site. So a page that would be unreachable or untitled never ships.

### What the site asks

The building of the tree takes the files as a list and touches no disk. A second module reads the folder from the disk into that list. So the rules above are tested on lists written in the test.

The site asks the tree for these.

- Every page, in reading order.
- The page at a list of path parts, or nothing.
- The outline of each part, each entry a title, an address and its children. A part is outlined as its top page without children, followed by the children of that page in its part. The top page of the main pages is the first page, and that of Inside Rusu is the page at `/inside`. While the docs hold no page at `/inside`, the outline of Inside Rusu is empty.
- The previous and the next page of a page, within its part, each as a title and an address.

The folder is read once per build of a page, however many components ask.

## Steps

- [x] Build the tree from the files, with its refusals and its tests.
- [x] Keep previous and next inside the part of a page, the main pages or Inside Rusu, and outline each part on its own.

## Open threads

No open threads yet.
