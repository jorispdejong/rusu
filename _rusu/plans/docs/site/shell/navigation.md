# Navigation

## What & why

A part of the docs holds many pages. A reader on one of them has to see which others stand beside it and where the open page stands among them. This plan holds the tree of pages and the tabs, which both work from the section that holds the open page. The way from one part to another is held by [header.md](header.md).

## Approach

### The tree of pages

The tree of pages is a navigation named "Pages". It lists the outline of the part the open page belongs to, which [content-tree.md](../content-tree.md) holds. The children of an entry are indented under it behind a hairline.

In a part with [tabs](#the-tabs-of-a-part) the tree lists the open section alone. The page of the section comes first, under the title "Overview". Its children follow at the same level, each with its own children indented under it. So the top page of For humans lists as "Overview" alone. An address in such a part that lies in no section lists nothing.

The entry of the open page has the same tinted pill as the open section of the [header](header.md). Its text is in full ink at the regular weight, and it is announced as the current page. Every other entry is in faded ink. Under the pointer it turns full ink with a fainter pill.

From the width `lg` up the tree stands in a column of 270 pixels left of the page. The column stays in view below the header while the page scrolls. It scrolls on its own when the tree is longer than the window below the header. Below `lg` the column is hidden, and [the menu](menu.md) leads to the pages. There an entry of the tree is at least 44 pixels tall, so a finger hits it.

### The tabs of a part

For humans and Ideas each have a row of tabs. The user asked for Ideas to have "a subheader for it, similar to the subheader in for humans". The tabs are a navigation named after their part, "For humans" or "Ideas", and stand only on a page of that part. From the width `lg` up they stand below the header, across the full width of the window. Below `lg` [the menu](menu.md) takes their place. They scroll with the page. Their ground is a faint tint of ink, with a faint rule below.

Each entry at the top level of the outline of the part is one tab, in the order of the outline. The top page of the part comes first, where the part has one, and its sections follow. A tab leads to the page of its entry. The open section is the tab whose page is the open page or holds it among its descendants. A page holds another only by an exact address, so `/for-humans/library-notes` lies in no section beside `/for-humans/library`.

A tab shows a short label, while its page keeps its own title and address. These sections of For humans have one.

- What a project holds reads Components.
- Using it reads Usage.
- Maintaining it reads Maintenance.
- A session reads Session.
- The library reads Library.

Every other tab shows the title of its page, such as Installation in For humans or Orchestration in Ideas. A label is found by the address of its section, so a section whose address changes shows its title too.

The tabs stand centred in one row, in text of 14 pixels, a step below the small size of text. The open tab has its text in full ink and an underline in `blue`, exactly as wide as the text. Every other tab is in faded ink. Under the pointer it turns full ink with a faint underline. The open tab is announced as the current page while its own page is open, and as current while a page below it is open.

## Steps

- [x] Show only the outline of the open part in the tree of pages, and mark the open page with a pill.
- [x] Lead through the sections of For humans and of Ideas with a row of tabs below the header, and list only the open section in the tree of pages.

## Open threads

No open threads yet.
