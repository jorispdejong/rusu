# Figure kit

## What & why

The figures of the docs show the same things again and again: an agent, the user, a file, a plan tree. Drawn anew in each figure, an agent looks different on every page, and a reader can no longer tell that it is the same thing. A figure also needs a stage, a story it plays and a way to step through it, and one built per figure behaves differently on every page. This plan holds the kit, the one drawing of each thing that recurs, the frame every figure stands in, the player that tells its story and the step rail. How a figure is bound to its page is held by [visual-page.md](visual-page.md), and the colours, motion and reading of a figure by [docs-ui.md](../../../conventions/docs-ui.md).

## Approach

The kit lives in `src/figure/` in `apps/docs`. Every figure is built from it. Each drawing is inline SVG with live text, coloured only with the brand tokens, so it follows the theme switch.

A part that a single page draws stays in the folder of that page. A part that two pages need is added to the kit as a new part. An existing part of the kit is changed only for every figure that uses it, because each such change redraws the figures of every page.

### The frame

A figure has a label, a summary, its steps and two compositions. The label tells the whole figure in prose, for a screen reader. The summary names the whole figure in one line. A composition is a drawing on a canvas of a width and a height it sets, and it fills the width it is given.

- **The wide composition** is shown from the width `xl` up. Its canvas is 940 units wide and about 450 to 500 units tall.
- **The tall composition** is shown below `xl`, centred and at most 440 pixels wide. Its canvas is 360 units wide and about 550 to 770 units tall. The stage is capped at the height of the screen below the header, and the drawing shrinks to leave room for the narrated line and the rail. The drawing shrinks no further than the size at which text of 13.5 units is 12 pixels. A drawing held at that floor makes the stage taller than the screen, because on a phone readable text wins over fitting the figure in the screen. On a screen narrower than about 390 pixels, the width already sets the text under 12 pixels, and the floor adds no empty space. It is a composition of its own for a phone, and never the wide one scaled down or scrolled sideways.
- A figure draws both compositions with one function that takes the layout, so both show the same things.

A figure stands on a stage. The stage is a rounded panel tinted by a gradient from mint through cyan to blue, with pools of light breathing inside it, like the card of "What the project holds" on the home page of the website. It shares the left edge of the prose and runs to the right edge of the main area. The drawing, the narrated line and the step rail stand inside it, in that order. A drawing is not clipped at its canvas, and the stage clips at its own rounded edge, so a thing drawn past the canvas is cut there.

The player marks itself as a reveal, in the way the `Reveal` of [ui.md](../../workspace/ui.md) does, and marks itself shown once a fifth of it is in view. Until then the variant `waiting` holds each drawing where it starts, and the drawings that act wait. Each drawing takes a delay in milliseconds, after which it moves into place. Without a script or with reduced motion, every drawing stands in its finished state from the start. The ways a drawing moves into place are these, each with the easing `settle`.

- **Draw.** A line draws itself along its length over a second.
- **Appear.** A part rises 8 pixels into place as it fades in.
- **Fade.** A part fades in.

### The player

A figure is in one of four phases.

- **Waiting** holds until the story begins, 1.5 seconds after two fifths of the figure are in view. For a figure taller than the screen, a share of three fifths of the screen's height is enough.
- **Story** plays every step once, and then moves to rest.
- **Chosen** holds the step the reader chose.
- **Rest** has no step chosen. The finished state stands and keeps living.

The player holds two steps. The target is the step asked for: the actors walk to it, and the rail marks it. The shown step follows the target once every actor that has stops for the steps has settled, or after 4.2 seconds at most. The narrated line, the parts and every drawing hung on a step follow the shown step. So the line of a step appears when its agent arrives, never before. During the story the next step is asked for 2800 milliseconds after a step is shown.

Each story is counted. Replay, or choosing a step from rest, begins a new story: the counts of arrivals go back to nothing, and every actor goes back to its first lap and its first name.

A figure without steps goes from waiting straight to rest. While a figure is out of view, its story and every animation inside it pause, and the story resumes at the step it left. With reduced motion a figure has no story and stands at rest. Which step comes next, the timing of the story and the state of a part are worked out by plain functions that take the clock or the step as an argument.

### Text

Text in a figure takes one of a few kinds. A title is in Sora. A name is in Manrope, semibold. A note is in Manrope, in faded ink. A path, a file, a folder or a plan, is set as it is typed, in JetBrains Mono, semibold, in the kind `path`. A label of a band is in small, widely spaced capitals, and a name of a file, a folder or a command is never set in them. Text is set at 13.5 units or more, so it stays at 12 pixels or more on a screen 390 pixels wide or wider. The name tag of an actor is the one exception, at 12 units.

### Owners

An owner gives a drawing its colour, as [docs-ui.md](../../../conventions/docs-ui.md) holds: an agent is coral, the engine blue, the project cyan, and the user ink. What lies outside the project is drawn in dashed ink and takes no colour of an owner.

### Depth

A form has depth. It casts a soft shadow in `night`, and its surfaces carry the gradients of its owner colour and a light sheen. The light and the dark theme each set their own strength for the shadow, the pools, the glow and the fading of a past step. The light theme is judged first.

### The drawings

- **An agent** is a coral dot with a highlight, in a halo of the surface colour that casts a soft shadow, inside a coral glow. A subagent is the same at a smaller size.
- **An actor** is an agent that travels. It walks a route, which starts at a point and runs through stops along soft curves, and may end in an exit. Each step names the stop where the actor stands, or that it is absent. An actor with stops for the steps is absent until the first step, and enters then. Between steps it walks the legs in between, with a coral tail that fades behind it and a ripple where it lands. A step back walks the last leg back. A step further back makes it leave and enter again from the start. At rest it either walks its route in laps, leaving by the exit and coming back under the next name of its list, or stays at its rest stop. At a stop with an orbit it circles the centre of that orbit, and at any other stop it bobs. It may carry a name tag in JetBrains Mono, and a thread to the point that spawned it. The tag stands to the right, the left, above or below, set per actor or per stop, and moves to the other side rather than leave the canvas. The tag is drawn outside the fade at the edge of the canvas, and fades with the position of its agent, so a tag near the edge is never cut while its agent shows. Each actor has an id that is unique within its figure.
- **An arrival** is an actor landing at a stop. A drawing hung on an arrival plays again at each one, or swaps what it shows by the number of arrivals. A drawing hung on an arrival may carry a still drawing, which stands in its place without a script or with reduced motion. What an agent does to the figure is shown this way.
- **A read** is a band of cyan light sweeping down over a thing, once or in a loop. **A write** is a coral flash around a thing, after which a mint check pops in. The flash, a ping and the check that pops in are also parts of their own. **A toast** is a mint check with a line in JetBrains Mono that rises and fades.
- **The user** is a still disc in ink, with its label under it.
- **A choice** is a pill of yes and no, for the answer the user gives.
- **A command** is a chip with a command in JetBrains Mono.
- **A call** is a coral ring with a coral dot that pings, for whatever calls for an agent.
- **A file** is a card in the surface colour with a soft shadow, a spine in a gradient of its owner colour and its name in JetBrains Mono. A file that holds true carries a mint disc with a check at its right end. A struck file is faded and without shadow, its name crossed out in ink. A file outside the project has a dashed border and no spine. A note may stand under it.
- **A sheet** is a card for a file or a note that shows its lines. A line may hold true, be struck, or change at a step from the text it had before.
- **A folder** is the `_rusu/` the figure is about, drawn as a bright panel in the surface colour. It has a tab with a folder icon in a gradient from blue to cyan and its name in JetBrains Mono, a soft shadow, a sheen, and a mint glow that breathes around it. Its parts stand inside it, and it may carry a note.
- **A row** is an entry inside a folder, a faintly tinted strip with a spine in its owner colour. Its name is a file in JetBrains Mono, a thing in Manrope, or a heading in Sora. It takes the same states as a file, and may carry a note at its right end.
- **A place** is a panel with its name as a title and a soft shadow. A place outside the project is a dashed outline without fill.
- **A layer** is a plate seen at an angle, with a thickness. Its top carries a gradient of its owner colour, its front and side are solid in that colour, and it casts a soft shadow. Its name stands beside it or above it in capitals, in blue for the engine and in ink otherwise, with an optional note. A layer outside the project is a dashed outline.
- **A plan tree** is capsules joined by soft curves from a parent down to each child, with each plan named in JetBrains Mono. The state of a plan shows in its fill. An open plan is in the surface colour, a started plan half filled with a gradient from mint to cyan, and a done plan filled with it. A blocked plan has a dashed border and a coral dot. The cursor is a coral ring around its plan that pings. The capsules appear one after another, the curves draw after them, and light travels down the curves.
- **A flow** is a curve whose owner colour grows stronger toward its end, so its direction shows. It draws itself, a dot marks its end, and a spark of light travels along it again and again. A flow from outside the project is dashed and stands from the start.
- **A track** is a lasting path, along which sparks of light travel in laps. A track that is only a way is dotted. The route of an actor is not drawn as a track, as [docs-ui.md](../../../conventions/docs-ui.md) holds.
- **A history** is a rail of commits, along which sparks travel. A commit is a bead, of work, a stamp, a merge or a changed file, with a label and a note. A landing brings a commit onto the rail, a bracket spans commits with a label, a pointer leads from one thing to another, and a mint ring marks a commit that holds true.
- **A span** is a bracket in its owner colour with a label in JetBrains Mono over it.
- **A wall** is a narrow grey band with a line drawn down it, and an optional label under it.
- **A timeline** is a line with its moments on it. A moment that has passed is a filled dot, and one still ahead is an empty one. A moment that holds true is ringed in mint. A moment has a label under the line and an optional note above it.
- **A pool** is a soft radial light in mint, cyan or blue that slowly grows and shrinks, hidden from assistive technology. Cyan has a third of the strength of mint and blue a sixth, and no pool is wider than 300 units in radius.
### The content at work

What a figure is about acts, not only the agent. These drawings let it act.

- **A typed line** is typed in key by key, behind a caret.
- **Diff lines** are rows marked added, removed or unchanged, which slide in one after another.
- **A rewrite** strikes the old text and types the new text in. The strike is as long as the old text. The kit works that length out from the width of each character, as measured for the code font and for Manrope at the medium weight, because one width for every character runs the strike past a text of narrow letters.
- **A flip** turns one drawing over into another. **A mark** is a check of what holds true, a sign of what is stale, or an empty ring of what is open, and it may flip from one to another.
- **A travel** carries a thing from elsewhere along an arc, and lands it.
- **A merge** brings two versions together into one.

### Steps

A figure names its steps, at most twelve. A figure with more fails the build. Each step is one line of text, and may name the agent that takes it.

A figure builds up from nothing. A drawing is wrapped in a part that names the steps it belongs to. Before its first step the part is absent. On its steps it stands in full, and after them it stays, faded a little. A part may name a step from which it is gone, for outcomes that exclude each other. At rest every part stands, except one that is gone. When a part appears, the drawings inside it play from their start. Without a script nothing is hidden.

A gate on the steps shows a drawing from a step, until a step or at given steps, with another drawing in its place otherwise. A dim on the steps fades a drawing and turns it grey from a step, until a step or at given steps, so the rest of the figure stands out. A drawing hung on steps plays afresh at each of them.

At rest a figure repeats its lesson. A drawing may play again at a fixed interval, or show alternatives one at a time in turn, while the figure rests in view.

A moving thing, an actor, a track or a spark, fades to nothing over the outer 22 units of the canvas on every side, so the edge of the stage never cuts it. Other paths are drawn inside the canvas.

### Figures in turns

Several figures may stand under one heading as one idea told in parts. They stand in a grid, two to a row from `xl` up and one under the other below it, each figure a whole figure with its own stage and story. A short name in caps stands over each figure and names its part of the idea.

- **One figure is in focus at a time.** The figures in turns wait until two fifths of the grid are in view, and 1.5 seconds later the first plays its story. When a figure reaches rest, the next plays its story. The figures out of focus fade, and when the last reaches rest none is faded.
- **A click on a figure brings it into focus and plays its story from the start.** The turns then go on from it. Each figure is a button for this, named after its part, so Tab reaches it and Enter or Space play it again.
- **A figure in turns has no step rail.** Its steps are few, and its turn takes the rail's place. Its narrated line is hidden, and a screen reader still hears it.
- **With reduced motion no figure is in focus.** Each stands at rest, none fades, and none is a button.

While a figure is out of view its story pauses, as in any figure, so on a phone a turn waits for the reader to scroll to it.

### Figures in a story

The figures of a page may tell one story, each under its own heading and each a step of it, as the user asked of the page A session: "a kind of timeline on the left that follows alongside every figure … do the same fade and focus as in the plan folders page … as if they see what the agent does step by step." Each figure stays a whole figure with its own stage, and the prose between them stays where it is.

- **A timeline runs down the left of the page,** in the margin left of the shared edge of the prose and the figures. It starts at the first heading of the story and ends at the foot of its last figure. A node stands beside each heading: a numbered disc on a wide screen and a smaller dot on a phone, upcoming in the surface colour, current in blue and done in mint with a check.
- **The steps of each figure stand on the timeline beside it,** one tick per step spread along the height of the figure. The ticks are the figure's step rail: each is a button named after its step, the arrow keys, Home and End move between them, and Escape returns the figure to rest. The figure has no step rail under it and hides its narrated line.
- **The agent walks the timeline.** A coral agent stands on the node of the figure in focus, moves to the tick of each step as the story plays, and leaves a coral trail behind it. When the figure reaches rest the agent walks on to the next node.
- **One figure is in focus at a time:** the one nearest the middle of the window, once two fifths of it are in view. A figure plays its story the first time it comes into focus, so the reader scrolls the session forward step by step. The figures out of focus fade, as figures in turns do. The prose never fades.
- **A click on a figure plays its story from the start,** and it is a button for this, as in turns.
- **With reduced motion no figure is in focus.** Each stands at rest and none fades. The timeline stands whole with every node plain and no agent, and its ticks still choose a step.

### The narrated line

The narrated line stands directly under the drawing, inside the stage, centred and set in JetBrains Mono. It reads the shown step, with the agent that takes it in coral. With no step chosen it reads the summary. From `xl` up it never wraps, and the line before it stays faded above it. Below `xl` a stage whose drawing is held at its floor keeps room for three lines of it and the rail, so a narrated line of four lines there pushes the rail past the edge of the stage. It is announced politely to a screen reader. A figure may hide the line, and a screen reader still hears it. Which figure hides it is held by [docs-ui.md](../../../conventions/docs-ui.md).

### The step rail

A figure with steps has a step rail under its narrated line. The rail is a floating pill in the surface colour with a soft shadow. It holds Previous, a numbered button for each step, Next and Replay, on one row at every width. Where the numbered buttons do not fit, they become dots, and Replay keeps its name for a screen reader only.

- The button of the target step widens and fills in blue, and is announced as the current step. During the story a lighter fill grows across it over the time of the step.
- Choosing a step stops the story.
- Next and Previous move one step and stop at either end. With no step chosen, Next goes to the first step and Previous to the last.
- The arrow keys move the same way while the rail has focus. Home and End go to the first and the last step, and Escape returns to rest.
- Replay plays the story again from the first step. With reduced motion it chooses the first step.

## Steps

- [x] Build the drawings of the kit, each in both themes, still with reduced motion and without a script.
- [x] Build the stage, the player, the narrated line and the step rail.
- [x] Build the actor and its arrivals.
- [x] Let a figure build up from nothing, wait for its agent, keep moving things inside the canvas and repeat its lesson at rest.
- [x] Build the drawings that let the content act.

## Open threads

- Choosing a step backwards does not lower the counts of arrivals.
- With reduced motion an actor stands at its stop and reports no arrival, so a drawing hung on an arrival is wrong there in two ways. A still stands at every step, also before the step its arrival belongs to. A lasting change drawn only as the children of `OnArrival`, with no still, never shows. The fix under design lets each actor with reduced motion report the counts its story would have reached by the shown step, worked out from its stops by a plain function beside `movesBetween`, and lets each composition keep those counts apart, because the wide and the tall drawing hold the same actor on different routes. `OnArrival` then stands its still, or its children in their finished state, only where the count is above nothing. Every figure of How Rusu Works is then checked under reduced motion, and The Surface for the same.
- The flash around the command chip in `the-command-does-the-work.tsx` takes the box of the work chip, where `commandChipBox` belongs. `installation/scene.tsx` and `engine/what-the-engine-holds.tsx` each define a box of a command chip of their own, where `commandChipBox` belongs.
