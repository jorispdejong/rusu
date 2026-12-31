# Story

## What & why

Some stories run over a whole page, with a figure under each heading. Such figures read as separate pictures. A reader cannot see that each is a step of the same story, or how far the story has come. This plan holds how the figures of a page play as one story. A single figure is held by [player.md](player.md). Figures that share one heading are held by [turns.md](turns.md).

## Approach

The figures of a page may tell one story, as those of the page A session do. Each figure stands under its own heading and is one step of the story. It stays a whole figure with its own stage, and the prose between the figures stays where it is.

- **A timeline runs down the left of the page,** in the margin left of the shared edge of the prose and the figures. It starts at the first heading of the story and ends at the foot of its last figure. A node stands beside each heading, as a numbered disc on a wide screen and a smaller dot on a phone. An upcoming node is in the surface colour and the current node in blue. A done node is in mint, with a check on a wide screen.
- **The steps of each figure stand on the timeline beside it,** as one tick per step, spread along the height of the figure. The ticks take the place of the step rail under the figure. Each tick is a button named after its step. While a tick has focus, the keys move between the steps, as [player.md](player.md) holds.
- **The agent walks the timeline.** A coral agent belongs to the figure whose story began last, or whose step was chosen last. It stands on the node of that figure and moves to the tick of each step as the story plays. It leaves a coral trail behind it. When the figure reaches rest, the agent walks on to the next node.
- **One figure is in focus at a time.** It is the figure nearest the middle of the window. Only a figure counts that is in view as far as [player.md](player.md) asks before a story. A figure plays its story the first time it has held the focus for 600 milliseconds, unless the reader chose one of its steps before that. So the reader moves the story forward by scrolling. The figures out of focus are faded, as [figures in turns](turns.md) are. The prose keeps its full strength.
- **A figure the reader has scrolled past keeps its place in its story.** It resumes when the reader is back, and holds up no other figure, because the focus and not a turn starts each story.
- **A click on a figure plays its story from the start.** The figure is a button for this, as in turns.
- **With reduced motion no figure is in focus.** Each stands at rest at full strength, and none is a button. The timeline stands whole, with every node plain and without the agent. Its ticks still choose a step.

## Steps

- [x] Build the figures in a story, with their timeline.

## Open threads

No open threads yet.
