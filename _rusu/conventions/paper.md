# Paper

Paper is where the look and the behavior of everything Rusu shows a person is designed. An agent works in it through the Paper MCP.

## A change to what a person sees is designed first

A UI change is a change to what a page looks like or how it behaves. It is designed in Paper before it is built, because a design is cheap to change and a built page is not. A code change that leaves every page looking and behaving the same is no UI change and needs no design.

A figure of For humans or of Ideas never goes through Paper. It is system design rather than UI design, so it is designed directly in its code in `apps/docs`, as [the plan of For humans](../plans/docs/for-humans/README.md) holds.

- **The design step needs the Paper MCP.** In a session without it, the step is skipped and the change goes straight to code. Its absence is no reason to stop the work.
- **The part is found before it is designed.** The file is searched for the part the work changes, through the page list and the boards of the likely pages. A part drawn twice has two truths.
- **A board is checked against the code before any design starts on it.** A board that no longer matches what the code renders is redrawn from the code first. A design on a stale board designs into a page that no longer exists.
- **A part that respected products already solve well is researched first.** Read [ux-research.md](ux-research.md) before you design such a part.
- **A finished design is reviewed once by its maker.** Every changed board is looked at as a screenshot and held against the review list of its guide, [website-ui.md](website-ui.md) or [docs-ui.md](docs-ui.md). What is wrong is corrected before any code is written.
- **Whether a design also needs a yes from the user is stated by the plan of the work.** A plan step such as "The user reviews the page" is that statement. Without one, the design is built once its maker has reviewed it.
- **The code takes its values from the design, never from a screenshot.** Sizes, colours and text are read through the tools that return them exactly.

## One file

Everything lives in one Paper file, `rusu`, in the `Projects` folder of the team. The website, the docs and the brand each have their pages in it. A new design goes onto a page of this file, never into a file of its own, because the brand, the mark and the tokens are shared by all of them.

## Pages

A page holds one part of one product. Its name is a path joined by `/`, from the product down to the part, such as `website/home` or `docs/page/outline`. Every part of the path is lowercase kebab-case.

- **The first part of the path is the product:** `website`, `docs` or `brand`. It takes the place a file per product would have.
- **The path is the only grouping the Paper MCP can read.** Pages that share a first part stand together in the page list. A divider separates one product from the next. A divider carries no name, so nothing depends on it.
- **A part with no page gets one at its path.** How deep a path goes is your call. A part gets its own page when its boards would crowd the page of its parent.

## Boards

A board shows one moment. Its name is `NN · subject · state`, all lowercase, such as `01 · header · resting` or `04 · prompt · copied`.

- `NN` is two digits and unique within the page. A board keeps its number for life. A new board takes the next free number, wherever it stands on the canvas.
- `subject` is the part on show. `state` is the moment it is in. The state of a part at rest is `resting`.
- A board that captures what exists today, drawn from the code, is named `ref · subject · state`.
- Competing directions are named `NN · subject · state · option a`, `option b` and so on. Once the user has chosen, the others are deleted and the chosen one drops its suffix.

**Every part of the UI is drawn on exactly one page.** A change to a part then makes only the boards of that part stale. The header of the website is drawn on `website/shell` and on no other page.

- The page of a part holds its resting state and every state it takes.
- A board shows one part, with what that part opens, such as a menu or a dialog.
- A dialog, a menu or a toast stands alone, with no page behind it.
- A state that one part causes in another is drawn on the page of that other part, and named after its cause.
- The layout of a screen is drawn once, on a shell board. Its regions are placeholders, each labelled with the region and the page that draws it. A placeholder is a layer named `placeholder · <region>`.
- A board is as wide as its part renders. A whole page is 1440 pixels wide at the desktop width.
- The boards show the light theme. The dark theme is held in the file only as tokens, and no board draws it.

## Tokens

The tokens of the file mirror `packages/brand/tokens/tokens.json`, and the code is their source. A value that changes there is changed in the file in the same session, and a token is never changed in the file alone. A colour of the palette is `--color-<name>`, and its value in the dark theme is `--color-dark-<name>`. A text size is `--text-<name>`, with its line height in `--leading-<name>` and its letter spacing in `--tracking-<name>`.

A board uses a token through `var(--…)` and not a raw value. A raw value that equals a token is bound to the token when its board is next changed.

## A screenshot that is black all over

A board can be right in the file and still come back from `get_screenshot` fully black. This was seen in the desktop app of Paper for every board of `rusu` while its tab stood behind the tab of another file. `export` gave an empty image, and the boards of the file in front rendered. Such an image says nothing about the design, so no board is redrawn because of it.

- **The tab of `rusu` is brought to the front with `open -g "paper://file/<fileId>"`.** `open_file` leaves a tab that is already open where it stands.
- **Once is enough.** The boards keep rendering after another file is put in front again. The command also brings the Paper app in front of what the user is doing, even with `-g`, so it is run only when the screenshots are black.

## SVG on a board

Paper reads SVG with gaps of its own. A write can succeed and still leave a board that looks wrong, so the screenshot is where a gap shows.

- **A shape is added to an SVG by writing the whole SVG again, in one call.** `write_jsx` does not add an SVG element to an existing SVG node. It refuses a `<circle>` with "Nothing was written, as none of the elements would show on the canvas".
- **A shape already in an SVG is restyled in place.** `update_styles` changes its `fill`, `stroke` and `strokeWidth`.
- **`fill-opacity` and `stroke-opacity` are ignored.** The shape renders solid.
- **`color-mix()` of a `var(--…)` token renders black in an SVG.** It does so mixed with `transparent` or with a second token, with or without a colour space, and as an attribute or through `style`. A tint in an SVG is the token as the fill, with the element attribute `opacity`, which renders correctly. On an HTML frame, `color-mix()` of a token with `transparent` renders correctly.

## The mark

The mark on a board is always a file the scripts of `packages/brand` draw, placed at its own proportions. The mark of Rusu is a file of the kit in `packages/brand/logo/files/kit/`. A project's mark is a file of the kit or of the explorations in `packages/brand/logo/files/explorations/`. A mark is never drawn by hand on a board, because a mark drawn by hand drifts from the mark.

## The guides of Paper give way to the guides here

The Paper MCP comes with a style guide of its own, with moods and palettes for a new design. Rusu has a brand, so that guide does not choose a colour, a typeface or a mood here. The brand and the UI guide of the product do. Its rules on how to work in the file still hold: build a board in small pieces, look at a screenshot after each change, and release the boards when done.

## Plans

**A plan never names a Paper file, a page or a board.** A design changes without a commit. Nothing flags a plan that names a board when the board is renamed or moved, so the reference goes wrong in silence. A plan states what a part is and why. The design shows how it looks.
