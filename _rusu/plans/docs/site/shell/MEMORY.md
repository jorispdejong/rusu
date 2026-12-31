# Memory

## The header is solid and is not the `SiteHeader` of `@rusu/ui`

The docs have a header of their own, with a solid ground at every scroll position. **Why:** the user wants the ground "fully solid". The ground of `SiteHeader` is see-through and fades in as the page scrolls. **Mistake it prevents:** replacing the header with `SiteHeader` to remove a duplicate, or giving it the blur of the website.

## The parts in the menu are underlined tabs

The control that swaps the part in the menu is a row of text tabs with an underline. **Why:** the user does not want this control to be a switch. **Mistake it prevents:** turning the two tabs into a switch, because they choose between two parts.

## The foot of the menu holds two large icons

GitHub and the theme switch stand in the foot of the menu as icons alone, larger than those of the header. **Why:** the user asked to "reduce the GitHub and dark theme buttons to just icons", and said "the icons need to be relatively large. But still, I don't want them to be as large as the buttons." **Mistake it prevents:** giving the two a label or the form of a button because the foot has room for it, or shrinking them to the size of the icons in the header.

## The header shows Ideas only on hover

The link to Ideas in the header is invisible until it is hovered or focused, or a page of the part is open. **Why:** the user wants the public docs uncluttered, and wants to reach the part "without having to go to a specific path". The pages are no secret, as the user said: "We're not hiding the work-in-progress contents anyway." **Mistake it prevents:** making the link a plain section because it looks broken, or removing it because the part looks private.

## The sitemap lists the pages of Ideas

The pages of Ideas stand in the sitemap, although the header shows their section only on hover. **Why:** the section is hidden to keep the docs uncluttered, and the pages are no secret. The user has no objection to a search engine showing them. **Mistake it prevents:** taking the pages out of the sitemap or blocking them for crawlers, because the part looks private.

## Answers to unknown addresses stay off the disk

`isrFlushToDisk` is off. **Why:** by default Next.js writes its answer to every address that names no page to disk. Each mistyped address then leaves a file behind for good. **Mistake it prevents:** removing the setting because it looks like a needless departure from the default.
