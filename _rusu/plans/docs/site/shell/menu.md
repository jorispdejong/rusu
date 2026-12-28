# Menu

## What & why

A narrow screen has no room for the sections of the header, the tabs and the tree of pages. Its reader still needs a way to every part and page. This plan holds the menu that takes their place. What they are on a wide screen is held by [header.md](header.md) and [navigation.md](navigation.md).

## Approach

Below the width `lg` one menu in the header leads through every part of the docs. The page follows the header directly, without tabs or a tree of pages between them.

A button with two lines, named "Open the menu", stands at the right of the header. It opens a modal dialog named "Menu" that covers the whole screen in the ground colour. The top of the dialog repeats the header, with the logo and a button with a cross. That button is named "Close the menu" and takes the focus. The menu closes on that button, on a click on any link in it, on a change of page, on the key Escape and when the window widens to `lg`.

The dialog fades in and out over 200 milliseconds. As it opens, its content slides 10 pixels down into place over 350 milliseconds. A reader who asked for reduced motion sees it open and close at once.

Below the header of the dialog stands a row of tabs, a group named "Part of the docs". It has one tab for For agents and one for For humans, and Ideas has none. A tab swaps the list below it in place and leads to no page. Each tab is a button that is announced as pressed while its part is shown. The tabs are text in the body size, with a faint rule below the row. The shown tab is underlined in `blue` with its text in full ink, and every other tab is in faded ink.

Each opening starts afresh from the open page. The menu first shows the part of that page, and For humans when the page is in no part. On a page of Ideas it shows Ideas, and no tab is pressed.

The list below the tabs is a navigation named "Pages". It lists the outline of the shown part, each entry in a row at least 48 pixels tall in the body size. An entry has the short label of its tab, as [navigation.md](navigation.md) holds. An entry without children is a link, and it has the pill of the tree of pages while its page is open. An entry with children folds open in place, with a chevron that turns as it does. It starts open when it holds the open page. Folded open, it lists its pages as [the tree of pages](navigation.md) lists an open section, indented behind a hairline.

The list scrolls on its own and opens at its top. When the open page would then stand below the visible part, the list opens scrolled so that page stands in its middle.

A foot stays at the bottom of the dialog, below a faint rule and above the safe area of the screen. It holds the GitHub link and the theme switch as icons of 24 pixels, each inside a target of 48 pixels. The user asked to "reduce the GitHub and dark theme buttons to just icons". The user also said "the icons need to be relatively large. But still, I don't want them to be as large as the buttons."

## Steps

- [x] Below the width `lg`, lead through every part from one menu in the header.

## Open threads

No open threads yet.
