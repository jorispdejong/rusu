# Menu

## What & why

A narrow screen has no room for the sections of the header, the tabs and the tree of pages. Its reader still needs a way to every part and page. This plan holds the menu that takes their place. What they are on a wide screen is held by [header.md](header.md) and [navigation.md](navigation.md).

## Approach

Below the width `lg` one menu in the header leads through every part of the docs.

A button named "Open the menu" stands at the right of the header. Its icon is two lines. The button opens a modal dialog named "Menu" that covers the whole screen in the ground colour. The top of the dialog repeats the header, with the logo and a button. That button shows a cross, is named "Close the menu" and takes the focus. The menu closes on that button, on a click on any link in it, on a change of page, on the key Escape and when the window widens to `lg`.

The dialog fades in and out over 200 milliseconds. As it opens, its content slides 10 pixels down into place over 350 milliseconds. A reader who asked for reduced motion sees it open and close at once.

Below the header of the dialog stands a row of tabs, a group named "Part of the docs". It has one tab for For agents and one for For humans. Ideas has no tab. A tab swaps the list below it in place and leads to no page. Each tab is a button that is announced as pressed while its part is shown. The tabs are text in the body size, with a faint rule below the row. The tab of the shown part is underlined in `blue`, with its text in full ink. Every other tab is in faded ink.

Each opening starts afresh from the open page. The menu first shows the part of that page, and For humans when the page is in no part. On a page of Ideas it shows Ideas, and no tab is pressed.

The list below the tabs is a navigation named "Pages". It lists the outline of the shown part, each entry in a row at least 48 pixels tall in the body size. An entry has the short label of its tab, as [navigation.md](navigation.md) holds. An entry without children is a link. While its page is open, it has the pill of the tree of pages. An entry with children unfolds in place, with a chevron that turns as it does. It starts unfolded when it holds the open page. Unfolded, it lists its pages as [the tree of pages](navigation.md) lists an open section, indented behind a hairline.

The list scrolls on its own. It opens at its top. When the open page would be out of view there, it opens scrolled instead, with that page in its middle.

A foot stays at the bottom of the dialog, below a faint rule and above the safe area of the screen. It holds the GitHub link and the theme switch as icons of 24 pixels, each inside a target of 48 pixels.

## Steps

- [x] Below the width `lg`, lead through every part from one menu in the header.

## Open threads

No open threads yet.
