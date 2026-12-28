# Frame

## What & why

When each page frames its own figures, no two pages frame them alike. A reader then has to learn on every page how to step through a figure. A figure made for a desktop is also unreadable on a phone. This plan holds what stands around a drawing, which is the canvas, the stage, the narrated line and the step rail. The story they follow is held by [player.md](player.md).

## Approach

A figure consists of these things.

- **The label** tells the whole figure in prose, for a screen reader.
- **The summary** names the whole figure in one line.
- **The steps** are each one line of text, which may name the agent that takes the step. A figure has at most twelve steps, and one with more fails the build.
- **Two compositions** draw the figure, one wide and one tall.

### The compositions

A composition is a drawing on a canvas. It sets the width and the height of that canvas, and it scales to the width it is given. One function draws both compositions of a figure and takes the layout, so both show the same things.

- **The wide composition** is shown from the width `xl` up. Its canvas is 940 units wide and as tall as its content needs, up to about 540 units.
- **The tall composition** is shown below `xl`, centred and at most 440 pixels wide. Its canvas is 360 units wide and as tall as its content needs. It is a drawing of its own, as [docs-ui.md](../../../../conventions/docs-ui.md) holds.

A figure in turns has half the width of the main area. So its two compositions share the size of one canvas, 400 units wide.

Below `xl` the stage is capped at the height of the screen below the header. The drawing shrinks to leave room for the narrated line and the rail. It has a floor, which is the size at which text of 13.5 units is 12 pixels. A drawing held at that floor makes the stage taller than the screen, because on a phone readable text wins over fitting the figure in the screen. On a screen narrower than about 390 pixels, the width alone already brings the text under 12 pixels. There the floor follows the width, so it adds no empty space.

### The stage

A figure stands on a stage. The stage is a rounded panel tinted by a gradient from mint through cyan to blue, with pools of light breathing inside it. It looks like the card of "What the project holds" on the home page of the website. It shares the left edge of the prose and runs to the right edge of the main area. The drawing, the narrated line and the step rail stand inside it, in that order. A drawing may reach past its canvas, and the stage clips it at its own rounded edge.

A moving thing, such as an actor, a track or a spark, fades to nothing over the outer 22 units of the canvas on every side. So it is gone before the edge of the stage could cut it. Other paths are drawn inside the canvas.

### The narrated line

The narrated line stands directly under the drawing, centred and set in JetBrains Mono. It reads the shown step, with the agent that takes it in coral. With no step chosen it reads the summary. It is announced politely to a screen reader.

From `xl` up the narrated line stays on one row, and the line before it stays faded above it. Below `xl` it may wrap. A stage whose drawing is held at its floor keeps room for the rail and three rows of the line. A fourth row pushes the rail past the edge of the stage.

A figure may hide the line, and a screen reader still hears it. Which figures hide it is held by [docs-ui.md](../../../../conventions/docs-ui.md).

### The step rail

A figure with steps has a step rail under its narrated line, unless it plays [in turns](turns.md) or [in a story](story.md). The rail is a floating pill in the surface colour with a soft shadow. It holds Previous, a numbered button for each step, Next and Replay, on one row at every width. As the rail narrows, Replay first loses its visible name, which a screen reader still hears. After that the numbered buttons become dots. What each button and key does to the story is held by [player.md](player.md).

- The button of the target step widens, fills in blue and is announced as the current step. Its number is white in the light theme and in the ground colour in the dark theme. During the story, once the step is shown, a lighter fill grows across the button over the time of the step.
- Previous is disabled on the first step, and Next on the last.
- The rail takes the keys while it has focus.

## Steps

- [x] Build the stage, the narrated line and the step rail.
- [x] Keep moving things inside the canvas.

## Open threads

No open threads yet.
