# Frame

## What & why

A figure needs a place to stand and a way to step through it. Built per figure, each page frames its figures differently, and a figure made for a desktop is unreadable on a phone. This plan holds what stands around a drawing, which is the canvas, the stage, the narrated line and the step rail. The story they follow is held by [player.md](player.md).

## Approach

A figure has a label, a summary, its steps and two compositions. The label tells the whole figure in prose, for a screen reader. The summary names the whole figure in one line. A composition is a drawing on a canvas of a width and a height it sets, and it fills the width it is given.

- **The wide composition** is shown from the width `xl` up. Its canvas is 940 units wide and about 450 to 500 units tall.
- **The tall composition** is shown below `xl`, centred and at most 440 pixels wide. Its canvas is 360 units wide and about 550 to 770 units tall. The stage is capped at the height of the screen below the header, and the drawing shrinks to leave room for the narrated line and the rail. The drawing shrinks no further than the size at which text of 13.5 units is 12 pixels. A drawing held at that floor makes the stage taller than the screen, because on a phone readable text wins over fitting the figure in the screen. On a screen narrower than about 390 pixels, the width already sets the text under 12 pixels, and the floor adds no empty space. This composition is drawn for a phone on its own, never the wide one scaled down or scrolled sideways.
- A figure draws both compositions with one function that takes the layout, so both show the same things.

A figure stands on a stage. The stage is a rounded panel tinted by a gradient from mint through cyan to blue, with pools of light breathing inside it, like the card of "What the project holds" on the home page of the website. It shares the left edge of the prose and runs to the right edge of the main area. The drawing, the narrated line and the step rail stand inside it, in that order. A drawing may reach past its canvas. The stage clips it at its own rounded edge.

A moving thing, such as an actor, a track or a spark, fades to nothing over the outer 22 units of the canvas on every side, so the edge of the stage never cuts it. Other paths are drawn inside the canvas.

### The narrated line

The narrated line stands directly under the drawing, inside the stage, centred and set in JetBrains Mono. It reads the shown step, with the agent that takes it in coral. With no step chosen it reads the summary. From `xl` up it stays on one line, and the line before it stays faded above it. Below `xl` a stage whose drawing is held at its floor keeps room for three lines of it and the rail. So a narrated line of four lines there pushes the rail past the edge of the stage. It is announced politely to a screen reader. A figure may hide the line, and a screen reader still hears it. Which figure hides it is held by [docs-ui.md](../../../../conventions/docs-ui.md).

### The step rail

A figure with steps has a step rail under its narrated line. The rail is a floating pill in the surface colour with a soft shadow. It holds Previous, a numbered button for each step, Next and Replay, on one row at every width. Where the numbered buttons do not fit, they become dots, and Replay keeps its name for a screen reader only.

- The button of the target step widens and fills in blue, with its number in white and in the ground colour in the dark theme, and is announced as the current step. During the story a lighter fill grows across it over the time of the step.
- Choosing a step stops the story.
- Next and Previous move one step and stop at either end. With no step chosen, Next goes to the first step and Previous to the last.
- The arrow keys move the same way while the rail has focus. Home and End go to the first and the last step, and Escape returns to rest.
- Replay plays the story again from the first step. With reduced motion it chooses the first step.

## Steps

- [x] Build the stage, the narrated line and the step rail.
- [x] Keep moving things inside the canvas.

## Open threads

No open threads yet.
