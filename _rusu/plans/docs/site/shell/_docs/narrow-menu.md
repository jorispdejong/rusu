# The menu of a narrow screen

## The frame

- **The part.** The navigation of the docs below the width `lg`, read on a phone about 390 pixels wide. The reader is on one page and wants another page of the same part, or the other part.
- **What it must not do.** It offers no search, because the docs have none. It names no section for Ideas, as [ideas/](../../../ideas/README.md) holds.
- **Its family.** On a wide screen the header with its sections, the tabs of For humans with their short labels and underline, and the tree of pages with its pill on the open page, as [header.md](../header.md) and [navigation.md](../navigation.md) hold. On the website, the menu of `SiteHeader`, which covers the whole screen.

## The sources

Each was viewed at a width of 390 pixels.

- **learn.chatgpt.com/docs, the reference.** The user named it as the inspiration. The header holds only the logo, search, settings and the menu button. Nothing stands between it and the page, also on deep pages. The menu opens under a header that stays. Chips for the top sections switch the list in place. A dropdown picks the sub-section. The pages are grouped rows of about 43 pixels, with a pill on the open page. A foot is pinned at the bottom.
- **tailwindcss.com/docs.** A second bar below the header holds a menu button and a breadcrumb.
- **nextjs.org/docs.** A second bar reads "Menu", apart from the menu of the site in the header.
- **docs.stripe.com.** One menu button stands in the header with the title of the page. A breadcrumb stands above the title. A button opens the outline of the page.

## The findings

### Expected

- **One button in the header opens the navigation.** Every source has it, and a narrow screen has no room for the sections, the tabs and the tree.
- **The header stays above the open menu.** The reader keeps the logo and a way to close.
- **The open page is marked in the list.** learn.chatgpt.com marks it with a pill, as the tree of pages of the docs does.
- **A row is tall enough for a finger.** learn.chatgpt.com sets about 43 pixels.

### Worth having

- **Controls for the top parts that switch the list in place.** learn.chatgpt.com does it with chips. The menu names two parts, so two controls fit in one row.
- **A foot pinned at the bottom.** learn.chatgpt.com keeps its settings there. The docs keep GitHub and the theme switch there.
- **Nothing between the header and the page,** as on learn.chatgpt.com, also on deep pages.

### Left out

- **A dropdown for the sub-section** (learn.chatgpt.com). The sections of For humans fold in place instead, because they all fit on one screen.
- **A second bar below the header** (tailwindcss.com, nextjs.org). The header holds the one menu, as on the reference.
- **Search** (learn.chatgpt.com). The docs have none.
- **A button for the outline of the page** (docs.stripe.com). The outline is not offered on a narrow screen.
- **A breadcrumb above the title** (docs.stripe.com). A page of the docs already names its parent above its title, as [docs-ui.md](../../../../../conventions/docs-ui.md) holds.

## The rules

- The menu leads through the same parts, sections and pages as the wide screen, under the same names.
- The open page is found without searching for it. The list opens at the part and the section that hold it.
