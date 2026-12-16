# Shell

## What & why

Every page needs the same way to the install page, the docs and the repository. Built into each page, the links would come apart. This plan holds the header and the footer of the website. The frame of the header and its menu are shared with the docs and held by [ui.md](../workspace/ui.md). Why the header and the footer hold what they hold is in [pages.md](pages.md).

## Approach

The header is the `SiteHeader` of `@rusu/ui`, which stays at the top of the window. Its logo leads to the home page. Its navigation holds Install, a link inside the site, Docs, which opens `docs.rusu.app` in a new tab, and the theme switch of `@rusu/ui`. Install is marked as the current page while the install page is open. At a phone width the navigation gives way to the menu of the header, which holds Home, Install, Docs, GitHub and the labelled theme switch in large display type. Docs and GitHub open a new tab, and the link of the open page is blue.

The footer is rendered by the home page, after its `main`. It holds the gradient rule of the brand, which flows slowly and is hidden from assistive technology, the logo beside the description of the site, and a navigation named "Footer" with Install, Docs and the GitHub icon. The GitHub icon opens the repository in a new tab and is named "GitHub (opens in a new tab)" for a screen reader. A text link in the header or the footer turns blue on hover, and a blue line grows under it from the left. The line stays under the link of the open page.

## Steps

- [x] Build the header and the footer from their designs.
- [x] Keep the header in view, with a menu at a phone width.

## Open threads

- Whether the GitHub icon is shared with the docs waits for the answer to Q3 in [QUESTIONS.md](QUESTIONS.md).
