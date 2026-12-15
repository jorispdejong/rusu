# Intent

## What & why

The figures of the docs show the same things again and again, such as an agent, the user, a file or a plan tree. Drawn anew in each figure, an agent looks different on every page, and a reader can no longer tell that it is the same thing. A figure also needs a stage, a story it plays and a way to step through it, and one built per figure behaves differently on every page. This plan holds the kit every figure is built from. How a figure is bound to its page is held by [visual-page.md](../visual-page.md), and the colours, motion and reading of a figure by [docs-ui.md](../../../../conventions/docs-ui.md).

## Approach

The kit lives in `src/figure/` in `apps/docs`, with one folder per child plan. Every figure is built from it. Each drawing is inline SVG with live text, coloured only with the brand tokens, so it follows the theme switch.

A part that a single page draws stays in the folder of that page. A part that two pages need is added to the kit as a new part. An existing part of the kit is changed only for every figure that uses it, because each such change redraws the figures of every page.

# Plans

- [x] [frame.md](frame.md) -> what stands around a drawing, with its canvas, the stage, the narrated line and the step rail
- [x] [player.md](player.md) -> the clock of a figure, its phases, and how a drawing builds up step by step
- [x] [agent.md](agent.md) -> the agent, the route it travels and what its arrival sets off
- [x] [look.md](look.md) -> what every drawing shares, which is its text, its owner colour, its depth and the way it moves into place
- [x] [drawings.md](drawings.md) -> the one drawing of each thing that recurs, such as a file, a folder or a plan tree
- [x] [acts.md](acts.md) -> the drawings that let the content act, such as a line that is typed or a file that travels
- [x] [together.md](together.md) -> several figures that play as one, in turns or as a story along a timeline

# Cursor

No step of the kit is open.

# Open threads

No open threads yet.
