# Intent

## What & why

The figures of the docs show the same things again and again, such as an agent, the user, a file or a plan tree. An agent drawn anew in each figure looks different on every page. A reader can then no longer tell that it is the same thing. The stage, the story and the way to step through it have the same problem. Built anew for each figure, they behave differently on every page. This plan holds the kit every figure is built from. How a figure is bound to its page is held by [visual-page.md](../visual-page.md). The colours, motion and reading of a figure are held by [docs-ui.md](../../../../conventions/docs-ui.md).

## Approach

The kit lives in `src/figure/` in `apps/docs`, and every figure is built from it. Each child plan has a folder of its own there, except that [turns.md](turns.md) and [story.md](story.md) share `together/`. Each drawing is inline SVG with live text, rendered on the server. It is coloured only with the brand tokens, so it follows the theme switch.

The kit holds only parts that belong to no single page and to no example. A part that a single page draws stays in the folder of that page. [for-humans/](../../for-humans/README.md) holds where its pages keep the parts they share. A change to an existing part redraws every figure that uses it. So a part is changed only when the change is meant for all of them.

# Plans

- [x] [frame.md](frame.md) -> what stands around a drawing, with its canvas, the stage, the narrated line and the step rail
- [x] [player.md](player.md) -> the clock of a figure, its phases, and how a drawing builds up step by step
- [x] [agent.md](agent.md) -> the agent, the route it travels and what its arrival sets off
- [x] [look.md](look.md) -> what every drawing shares, which is its text, its owner colour, its depth and the way it moves into place
- [x] [drawings/](drawings/README.md) -> the one drawing of each thing that recurs, such as a file, a folder or a plan tree
- [x] [acts.md](acts.md) -> the drawings that let the content act, such as a line that is typed or a file that travels
- [x] [turns.md](turns.md) -> several figures under one heading that play one after another
- [x] [story.md](story.md) -> the figures of a page that tell one story, along a timeline an agent walks

# Cursor

No step of the kit is open.

# Open threads

No open threads yet.
