# Drawings

## What & why

The figures show the same things again and again, such as the user, a file or a plan tree. A thing drawn anew looks different on every page, and a reader can no longer tell that it is the same. This plan holds the one drawing of each thing that recurs. The agent is held by [agent.md](agent.md). What all drawings share is held by [look.md](look.md).

## Approach

A drawing that a flash or a read covers states the radius of its corners. A drawing that others measure also states its box. A figure takes both from the drawing, so a flash or a read fits the thing it covers.

- **A read** is a band of cyan light sweeping down over a thing, once or in a loop.
- **A write** is a coral flash around a thing, after which a mint check pops in. The flash, the check and a ping can each be drawn alone too.
- **A toast** is a mint check with a line in JetBrains Mono. It rises and fades.
- **The user** is a still disc shaded from blue to ink. It stands in a faint ring of ink, with its label under it.
- **A choice** is a pill of yes and no, for the answer the user gives. It shows yes unless the figure sets it to no.
- **A command** is a chip in `night` with a cyan prompt, a command in JetBrains Mono and a blinking coral caret.
- **A call** is a coral ring with a coral dot that pings. It marks whatever calls for an agent.
- **A file** is a card in the surface colour with a soft shadow. It has a spine in a gradient of its owner colour, and its name in JetBrains Mono. A file that holds true carries a mint disc with a check at its right end. A struck file is faded and without shadow, and its name is crossed out in ink. A file outside the project has a dashed border and no spine. A note may stand under it.
- **A sheet** is a card for a file or a note that shows its lines. It grows to hold them.
    - The head of a file holds its name, over a horizontal line. The head of a note holds only an optional line of capitals. Either head may carry a remark in capitals at its right.
    - A spine in the owner colour stands beside the name of a file, and along the full height of a note. A sheet may glow in its owner colour. A sheet outside the project has a dashed border, without spine or shadow.
    - A line is of one kind. A rule or a link stands in a box of its own and wraps at the width of the sheet. A name, a note, a quote or a line of code has no box and stays on one row. Unless the figure says otherwise, a line is a rule in a file and a note in a note.
    - A line may hold true or be struck. It may also change at a step from the text it had before, and it keeps room for the taller of the two texts.
- **A folder** is the `_rusu/` the figure is about, drawn as a bright panel in the surface colour. Its tab holds a folder icon in a gradient from blue to cyan, and its name in JetBrains Mono. The panel has a soft shadow and a sheen, and a mint glow breathes around it. Its parts stand inside it, and it may carry a note.
- **A row** is an entry inside a folder. It is a faintly tinted strip with a spine in its owner colour. Its name is set in JetBrains Mono for a file, in Manrope for a thing and in Sora for a heading. It takes the same states as a file, and may carry a note at its right end. A row outside the project has a dashed border and no spine.
- **A place** is a panel with its name as a title and a soft shadow. A place outside the project is a dashed outline without fill. The name may also be drawn apart from its panel. A figure can then fade the name out or replace it while the panel stays.
- **A layer** is a plate seen at an angle, with a thickness. Its top carries a gradient of its owner colour, and its front and side are even shades of that colour. It casts a soft shadow. Its name stands beside it or above it in capitals, with an optional note. The name is in blue for the engine and in ink otherwise. A layer outside the project is a dashed outline.
- **A plan tree** is a set of capsules, one per plan, joined by soft curves from a parent down to each child. Each plan is named in JetBrains Mono.
    - The state of a plan shows in its capsule. An open plan is in the surface colour. A started plan is half filled with a gradient from mint to cyan, and a done plan is filled with it. A blocked plan has a dashed border and a coral dot.
    - The cursor is a coral ring around its plan, and the ring pings.
    - The capsules appear one after another, and the curves draw after them. Light then travels down the curves.
- **A flow** is a curve whose owner colour grows stronger toward its end, so its direction shows. It draws itself, and a dot marks its end. A spark of light travels along it again and again. A flow from outside the project is dashed and stands from the start. The kit also holds the shape of a bend. A bend is the start of a flow, its end and the point it bends toward, and a figure sets these points itself.
- **A track** is a lasting path along which sparks of light travel in laps. A track that only shows a way is dotted. The route of an actor is not drawn as a track, as [docs-ui.md](../../../../conventions/docs-ui.md) holds.
- **A history** is a rail of commits, along which sparks travel.
    - A commit is a bead with a label and a note. It stands for work, a stamp, a merge or a changed file. A mint ring marks a commit that holds true.
    - A landing is a dotted coral line that flashes toward a commit. A ring pings at the commit, in mint for a stamp and in coral otherwise.
    - A bracket spans commits and carries a label. A pointer leads from one thing to another.
- **A span** is a bracket in its owner colour with a label in JetBrains Mono over it. A span outside the project is dashed.
- **A wall** is a narrow grey band with a line drawn down it, and an optional label under it.
- **A timeline** is a line with its moments on it. A moment that has passed is a filled dot, and one still ahead is an empty dot. A moment that holds true is ringed in mint. A moment has a label under the line and an optional note above it.
- **A pool** is a soft radial light in mint, cyan or blue that slowly grows and shrinks. It is hidden from assistive technology. Cyan has a third of the strength of mint, and blue a sixth. The radius of a pool is at most 300 units. A figure lists its pools, each with its place, radius, colour and optional strength, and the kit paints them.

## Steps

- [x] Build the drawings, each in both themes, still with reduced motion and without a script.

## Open threads

- Whether this plan is split into smaller plans is asked in `q-e453`.
