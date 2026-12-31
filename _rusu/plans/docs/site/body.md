# Body

## What & why

A page of the docs is written in Markdown. A reader wants to link to one section of it, and follows links that lead inside the site and out of it. A long path or a wide table must not break the page on a phone. This plan holds how the Markdown of a page becomes the body of the article. The article around it is held by [page.md](page.md).

## Approach

The body is the Markdown of the page, with tables, strikethrough and task lists. Raw HTML in the Markdown is left out.

**Headings.** A heading of the second, third or fourth level gets an id.

- The id is made from the text a reader sees, without the marks of a link, of emphasis or of code.
- The text is lowercased. Its words are split at spaces, dashes and underscores and joined by single dashes. Of the other characters, only the letters `a` to `z` and the digits are kept.
- A heading whose id an earlier heading already has gets a number after it. The number counts up from `-1` until the id is free. So the headings Steps, Steps and Steps 1 get `steps`, `steps-1` and `steps-1-1`.
- A heading that keeps no letter and no digit gets the id `section`.
- A heading inside a quote or a list gets no id and stands outside the outline.
- A heading that a link jumps to comes to rest 1.5rem below the header of the site.

**Links.** The address of a link decides where it leads.

- A link that starts with `#` jumps inside the page.
- A link with a scheme, such as `https:` or `mailto:`, leads to another site. So does a link with two leading slashes. Both open a new tab, as the `ExternalLink` of [ui.md](../../workspace/ui.md) does.
- Every other link is a path or a relative address, and leads inside the site. When it names the Markdown address of a page, it leads to the page itself. So a person who follows it stays in the rendered docs.
- The schemes a link may have are `http:`, `https:`, `irc:`, `ircs:`, `mailto:` and `xmpp:`. A link with any other scheme loses its address. So a scheme that could run code, such as `javascript:`, never reaches the page.

**Code and tables.** A block of code and a table each stand in a frame and scroll sideways inside it. Code inside a sentence breaks where the line ends. So a long path never makes the page scroll sideways.

**Figures.** The body takes figures keyed by the id of a heading, and renders each right after its heading. Which pages have figures, and how they get them, is held by [visual-page.md](visual-page.md). The styles of the prose stop at a figure, so a figure is drawn by its own styles alone. Each element of the prose is at most 720 pixels wide, while a figure may be wider.

## Steps

- [x] Render the Markdown of a page, with the ids of its headings and its links.

## Open threads

No open threads yet.
