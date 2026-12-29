# Paper

Paper is where the look and the behavior of every screen is designed. An agent works in it through the Paper MCP. The [project manual](../PROJECT.md) names the Paper file of the project.

## A screen is designed before it is built

A change to what a screen looks like or how it behaves is designed in Paper before any code is written, because a design is cheap to change and a built screen is not. A code change that leaves every screen looking and behaving the same needs no design. The [project manual](../PROJECT.md) states this rule in full, because an agent that never opens this file can still build a screen that nobody designed.

- **The design step needs the Paper MCP.** The desktop app serves it on the machine, at `http://127.0.0.1:29979/mcp`, while a file is open. An agent that cannot reach it skips the step, and the change goes straight to code. A missing tool never stops the work.
- **The part is found before it is designed.** `find_nodes` searches the names and the text of every page in one call. A part drawn twice has two truths.
- **A board is checked against the code before a design starts on it.** A board that no longer matches what the code renders is redrawn from the code first. A design on a stale board designs into a screen that no longer exists.
- **A part that respected products already solve well is researched first,** as [Research comes before drawing](#research-comes-before-drawing) says.
- **A finished design is reviewed once by its maker.** Every changed board is looked at as a screenshot of its own, because a whole page cannot be captured. What is wrong is corrected before any code is written.
- **A screenshot that is black all over says nothing about the design.** It can happen to every board of a file whose tab stands behind another in the app, and `export` then gives an empty image too. The link `paper://file/<fileId>`, opened on the machine, brings the tab to the front, and `open_file` does not. Once is enough, because the boards still render when another tab is in front again. The link also puts Paper in front of what the user is doing, so it is opened only when the screenshots are black.
- **A reviewed design is built without waiting for the user.** It waits for a yes only when the plan of the work says so.
- **The code takes its values from the design, never from a screenshot.** Sizes, colours and text are read with `get_jsx` and `get_computed_styles`, which return them exactly.
- **A plan never names a Paper file, a page or a board.** A design changes without a commit, so nothing flags the plan when the design moves. A plan states what a part is and why, and the design shows how it looks.

## Research comes before drawing

Every user holds a familiar part, such as a search, a picker or a comment thread, against the polished version they use every day. A design from a blank page ends up worse. So a few products that solve the part well are studied before it is drawn.

The test is whether a user has used such a part elsewhere this week. A part that is new has no example to study, and a trivial part, such as a single button, has nothing to teach. Both are drawn without research. When in doubt, research it.

- **The research opens with a frame.** The frame says where the part stands, what its user is doing there, what limits it and which existing parts it stands beside. Every finding is judged against it. "A good code block highlights syntax" says nothing until the frame says "ours shows one command that a person copies once".
- **Three to six sources are studied.** They are the product everyone compares this part with, a few peers with an answer of their own, and writing on accessibility and good practice.
- **A source is chosen for how well the part works in it, not for its size.** The maker of a format is no source for a part that shows that format, because its screen is shaped by its own editor and its own history.
- **What a source does is taken, never how it is built.** Its libraries and its architecture do not carry over.
- **Every finding is sorted, with its reason.** It is expected, because the part reads as broken without it. It is worth having, because it is a clear gain in this frame. Or it is left out, because it does not fit the frame. A reason on record makes leaving it out a decision and not an oversight.
- **The research ends in what to build.** A list of what others do is not finished.

The research is a file in the `_docs/` folder of the plan it serves, as [INSTRUCTIONS.md](../docs/recursive-planning/INSTRUCTIONS.md) describes. What is built from it stands in the Approach of that plan.

## Files and pages

A new design goes onto a page of the file its product already has, never into a file of its own. A part drawn in a second file is found by nobody who searches the first.

A page holds one part of the product. Its name is a path joined by `/`, from the area down to the part, such as `project/header` or `project/table/comments`. Every part of the path is lowercase kebab-case. The MCP lists pages in one flat list and reads no other grouping, so pages that share the start of a path stand together there.

A part with no page gets one at its path. How deep a path goes is your call. A part gets its own page when its boards would crowd the page of its parent.

## Boards

A board is an artboard that shows one moment. Its name is `NN · subject · state`, all lowercase, such as `04 · sidebar · row hovered`.

- `NN` is two digits and unique within the page. A board keeps its number for life. A new board takes the next free number, wherever it stands on the canvas.
- `subject` is the part on show. `state` is the moment it is in. The state of a part at rest is `resting`.
- A board that captures what exists today, drawn from the code, is named `ref · subject · state`.
- Competing directions end in `option a`, `option b` and so on. Once one is chosen, the others are deleted and the chosen one drops its suffix.

**Every part is drawn on exactly one page.** A change to a part then makes only the boards of that part stale.

- The page of a part holds its resting state and every state the part takes, such as empty, a single item, more than fits, loading and an error. A state that nobody drew is found by a user.
- A board shows one part, with what that part opens, such as a menu.
- A dialog, a menu or a toast stands alone, with no screen behind it.
- A state that one part causes in another is drawn on the page of that other part, and named after its cause.
- The layout of a screen is drawn once, on a shell board. Its regions are placeholders, each a layer named `placeholder · <region>` and labelled with the page that draws it.
- A board is as wide as its part renders in the product.

## Tokens and style

- **The code is the source of the tokens.** The tokens of the file mirror those of the code. A value that changes in the code is changed in the file in the same session.
- **A board uses a token through `var(--…)`,** never a raw value that a token already holds.
- **The style of the project comes before the style guide of Paper.** The MCP comes with moods and palettes for a new design, and none of them chooses a colour, a typeface or a mood here. Its advice on how to work in the file holds: build a board in small pieces, look at a screenshot after each change, and release the boards when done.

## SVG on a board

Paper reads SVG with gaps of its own. A write can succeed and leave a board that looks wrong, so the screenshot is where it shows.

- **`fillOpacity` and `strokeOpacity` are dropped,** and the shape renders solid. A tint is the full colour on the shape, with the attribute `opacity`.
- **`color-mix()` in an SVG becomes black.** On an HTML element it is kept.
- **A token in the colour stop of a gradient breaks,** and the stop renders black. A colour stop holds the raw value, as an exception to the rule on tokens, and it does not follow when the token changes.
- **A shape cannot be added to an SVG that is already on a board.** The whole SVG is written again. A shape that is already in it is restyled with `update_styles`.
