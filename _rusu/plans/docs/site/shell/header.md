# Header

## What & why

A reader anywhere in the docs needs a way to the first page and to each part, and has to see which part is open. This plan holds the header that stands above every page. The way through the pages of one part is held by [navigation.md](navigation.md). What takes the place of both on a narrow screen is held by [menu.md](menu.md).

## Approach

### The bar

The docs have a header of their own, which stays at the top of the window. The page stops at its top and its bottom without a bounce, so the header never moves with one. Its height is `--site-header-height`, which the docs set to 4rem at every width. Its ground is the page colour, with a faint rule below. The ground is solid at every scroll position, so nothing behind the header shows through it.

The content of the header is at most 1440 pixels wide. The `Logo` of `@rusu/ui` stands at the left and leads to the first page. From the width `lg` up, a navigation named "Sections" stands in the middle. The `GitHubLink` and the theme switch of `@rusu/ui` stand at the right, each an icon of 20 pixels. Below `lg` the header holds only the logo and the button of [the menu](menu.md).

### The sections

The sections are the parts of [content-tree.md](../content-tree.md), one link each. A link leads to the first page in the outline of its part, and a part without pages gets no link. So "For agents" leads to `/for-agents`, "For humans" to `/for-humans` and "Ideas" to its first design, once it holds one.

A section is set in the small size of text, in the regular weight. Under the pointer it has a faint pill. The section of the open page has a tinted pill and is announced as current. While the page it leads to is open, it is announced as the current page. The text of the open section stays as it is, as [docs-ui.md](../../../../conventions/docs-ui.md) holds. On the first page no section is marked.

"Ideas" stands right of "For humans". The user asked for it as "an invisible button on the right of "For humans"" that shows "when hovering over it", with For agents and For humans "still in the center". So outside Ideas the link takes no width in the navigation and stands beyond its right edge, and the other two alone are centred. The link is transparent until the pointer is on it or the keyboard focus shows on it. A screen reader and the Tab key reach it even while it is transparent. Why the part has no plain section is held by [ideas/](../../ideas/README.md).

While a page of Ideas is open, the link shows and takes its width, so all three are centred together. The user asked that "the 3 items in the header slide to the center" then, "with a smooth transition". On a move into or out of Ideas the width of the link grows or shrinks over 500 milliseconds with the easing `settle`, which slides the sections. A reader who asked for reduced motion sees them move at once.

## Steps

- [x] Lead to For agents and to For humans from a section of the header, and mark the open one with a pill.
- [x] Lead to Ideas from a link that shows on hover and slides the sections to the centre while the part is open.

## Open threads

No open threads yet.
