# Content tree

## What & why

The docs are a folder of Markdown files. The site has to know which pages the folder holds, their order and their addresses. It also has to know which page stands under which, and which comes before and after. Several components need these answers, and a reader is lost when two of them disagree. This plan holds the one place that works them out. How a page is rendered is held by [page.md](page.md).

## Approach

### The files

A page is a file under `content/` that ends in `.md`, at any depth. Every other file is ignored.

- **The first line is the title,** as a level-one heading. The body is everything after it, trimmed of the space around it. The source of a page is its file as written, with two corrections. A byte-order mark is removed, and every line ending becomes a single line feed. So a file saved on Windows is a page like any other.
- **`index.md` is the page of its folder.** A file with the name of the folder, placed beside it, does the same. So `01-calendar.md` is the page of `01-calendar/`. The `index.md` at the top is the Markdown of the [first page](first-page.md), at `/`.
- **A number and a dash before a name set its place,** such as `02-reference` or `01-install.md`. The number and the dash are left out of the address.
- **The address of a page is its path without the numbers and the extension.** `02-reference/01-init.md` is at `/reference/init`.

### The tree

Every page but the first has a parent. The parent is the page whose address is one piece shorter. When a part has no top page, the pages one level below its address have the first page as their parent.

The children of a page stand in the order of their paths as written. A number in a path counts as a number, so `10-` comes after `2-`. The reading order of the site walks the tree depth first, with each page before its children.

The pages are divided over the parts of [the docs](../README.md). Each part has a top address, which is the name of the part, such as `/for-agents`. The pages at that address and under it are the pages of the part. The first piece of an address decides its part, and it has to match the whole name. So `/ideas-notes` is in no part. Each page knows its part, and only the first page has none.

One module holds the top address and the label of each part, and reads the part of an address. The tree uses it, and so do the header, the tabs and the titles of [shell/](shell/README.md). So they always agree on a part.

The previous and the next page are the neighbours of a page in reading order, among the pages of its own part. So they always stay inside that part.

Building the tree fails in these cases. The message names the path or the address where one is at fault.

- A page has no title on its first line.
- `content/` has no `index.md` at its top.
- A page has no parent, because its folder has no page of its own. The folder of a part is the exception. The message names both files that can be the page of a folder.
- A page other than the first stands in no part.
- Two files give one address, such as `01-install.md` and `02-install.md`, or `01-calendar.md` and `01-calendar/index.md`.

A failure stops the build of the site. So a page that would be unreachable or untitled never ships.

### What the site asks

One module reads the folder from the disk into a list of files. Another builds the tree from that list alone. So the rules above are tested on lists written in the test.

The site asks the tree for these.

- Every page, in reading order.
- The page at a list of path pieces, or nothing when no page is there.
- The outline of each part. Each entry holds a title, an address and its children.
    - The outline starts with the top page of the part, under its own title and without children. The children of that page follow as entries beside it.
    - When a part has no top page, its outline holds the pages one level below its address, each with its children.
    - The outline of a part without pages is empty.
- The previous and the next page of a page, within its part, each as a title and an address.

The folder is read once per build of a page, however many components ask.

## Steps

- [x] Build the tree from the files, with its refusals and its tests.
- [x] Keep previous and next inside the part of a page, and outline each part on its own.
- [x] Split the pages into For agents, For humans and Ideas.

## Open threads

No open threads yet.
