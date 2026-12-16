# Install page

## What & why

A person has to get Rusu into a project, by asking an agent or by hand. This plan holds how the install page is built. What it says and why is held by [pages.md](pages.md). The button that copies is held by [prompt.md](prompt.md).

## Approach

The install page renders its opening, the prompt in its card, and the section "By hand". The opening and the card of the prompt rise in on load. The parts of "By hand" rise in as they enter the window.

The prompt stands in a dark box of its own, with the button that copies at its right. A copy makes the dark box glow cyan.

Each command of an install is a card with a button that copies it. The bubble of that button reads "Copied. Paste it in your terminal." The prompt sign of a command, `$` or `>`, cannot be selected and is not copied. A command too wide for its frame scrolls inside it without a scroll bar and fades out at its right edge. A copy gives the card of the command a cyan ring. A click on the prompt or a command selects all of it.

The cards of `rusu init`, `rusu upgrade` and `rusu self update` follow, side by side from the width `md` up. They lift on hover.

## Steps

- [x] Build the install page from its design.

## Open threads

No open threads yet.
