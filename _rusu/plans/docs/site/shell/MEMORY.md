# Memory

## The header is solid and is not the `SiteHeader` of `@rusu/ui`

The docs have a header of their own, with a solid ground at every scroll position. **Why:** the user wants the ground "fully solid". The ground of `SiteHeader` is see-through and fades in as the page scrolls. **Mistake it prevents:** replacing the header with `SiteHeader` to remove a duplicate, or giving it the blur of the website.

## The parts in the menu are underlined tabs

The control that swaps the part in the menu is a row of text tabs with an underline. **Why:** the user does not want this control to be a switch. **Mistake it prevents:** turning the two tabs into a switch, because they choose between two parts.

## The sitemap lists the pages of Ideas

The pages of Ideas stand in the sitemap, although the header shows their section only on hover. **Why:** the section is hidden to keep the docs uncluttered, and the pages are no secret. The user has no objection to a search engine showing them. **Mistake it prevents:** taking the pages out of the sitemap or blocking them for crawlers, because the part looks private.

## Answers to unknown addresses stay off the disk

`isrFlushToDisk` is off. **Why:** by default Next.js writes its answer to every address that names no page to disk. Each mistyped address then leaves a file behind for good. **Mistake it prevents:** removing the setting because it looks like a needless departure from the default.
