# Install page

## What & why

A person has to get Rusu into a project, by asking an agent or by hand. This plan holds how the install page is built. What it says and why is held by [pages.md](pages.md), and the prompt and the button that copies by [prompt.md](prompt.md).

## Approach

The install page renders its opening, the prompt in its card, and the section "By hand", with no footer. The opening and the card of the prompt rise in on load, and the parts of "By hand" rise in as they enter the window. Each command of an install is a card with a button that copies it. Its prompt sign, `$` or `>`, cannot be selected and is not copied. A command too wide for its frame scrolls inside it without a scroll bar and fades out at its right edge. The three commands `rusu init`, `rusu upgrade` and `rusu self update` follow, side by side from the width `md` up, as cards that lift on hover.

## Steps

- [x] Build the install page from its design.

## Open threads

No open threads yet.
