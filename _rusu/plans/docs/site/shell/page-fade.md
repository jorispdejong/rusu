# Page fade

## What & why

A page that swaps for another in one frame flashes, and everything around it seems to change with it. This plan holds how one page gives way to the next. Where the pages stand in the app is held by [app.md](app.md).

## Approach

A move from one page to another fades the old page out and the new page in. The user asked for a fade between all pages, "very quickly but smooth". The fade out takes 90 milliseconds. The fade in starts when the fade out ends and takes 180 milliseconds. Both ease out.

The fade is a view transition of React. One transition wraps the first page. Another wraps the tabs and the row of every other page together. Inside that row each page has a transition of its own, keyed by its address. So a move between the first page and a part fades the tabs, the tree of pages and the page. A move between two pages of the parts fades only the page. The tree of pages and the tabs then keep their place, and what changes in them blends from old to new. The blend takes the 250 milliseconds a browser uses by default.

The header has a transition name of its own, so it stands still above the fading page. Its old picture is hidden and its new one is shown without an animation. So the header never blends from old to new, and the slide of its sections plays as it runs.

A click during the fade goes through to the page below it. A reader who asks for reduced motion gets the new page at once. React runs no view transition on the back and forward buttons of the browser, so those moves change the page at once too.

## Steps

- [x] Fade the old page out and the new page in on every move through a link.

## Open threads

No open threads yet.
