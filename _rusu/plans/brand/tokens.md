# Tokens

## What & why

The website and the docs are built in code, and each needs the colours, the gradients, the typefaces and the text sizes of the brand. A value copied by hand into each of them drifts from the brand. This plan holds the tokens, the brand as files that code builds from. What the palette, the gradients, the typefaces and the text sizes are for belongs to [system.md](system.md). The mark is held by [logo/](logo/README.md).

## Approach

`packages/brand/tokens/tokens.json` is the single source of the values. Every other file that carries a colour, a gradient, a typeface or a text size of the brand reads it or is written from it. `bun run tokens`, run from `packages/brand/`, writes `packages/brand/tokens/tokens.css` from it. The stylesheet is committed beside the source, and a run writes it byte for byte the same.

### The values

- **Colours.** Ground `#FAFCFC`, ink `#0E1B4D`, blue `#2452E0`, cyan `#22C3D6`, mint `#B8F5DD`, coral `#FF6B4A`, white `#FFFFFF`, surface `#FFFFFF` and night `#0E1B4D`, in that order. Surface is the colour of a box that lifts off the page. Night is a ground that stays dark in both themes, for a block of code and a shadow. White stays white in both themes.
- **The dark theme.** It changes the values of some colours and adds none: ground `#0B0C10`, ink `#ECEEF3`, blue `#869FEA`, cyan `#5DB6C6`, mint `#1A3A38`, surface `#16181E` and night `#050609`. Its ground, surface and night are near black and its ink near white, each with a slight cool tint toward the blue. Its blue and cyan are softer than in the light theme. Coral and white keep their values.
- **The gradient of the brand.** Blue at 0, cyan at 50, mint at 85 and coral at 100. It is the thin rule of the footer of the website.
- **The sea gradient.** Ink at 0, blue at 30, cyan at 62, mint at 88 and the ground at 100. It is the gradient under Colour in the brand system.
- **Typefaces.** Display is Sora at weights 500 and 600, with `system-ui, sans-serif` behind it. Text is Manrope at weights 400, 600 and 700, with `system-ui, sans-serif` behind it. Code is JetBrains Mono at weights 400, 500 and 600, with `ui-monospace, monospace` behind it.
- **Text sizes.** Body is 17 pixels on a line of 28, small is 15 on 23, and label is 13 on 18, tracked 0.12em. What each is for is held by [system.md](system.md).

A gradient names its colours from the palette and places each at a percentage. So a colour changes in one place and every gradient follows. The weights are the ones a page loads for each typeface.

### The stylesheet

The stylesheet holds one `:root` rule of custom properties, in the order of the source.

- `--color-<name>` holds each colour as its hex value.
- `--gradient-<name>-stops` holds the stops of each gradient, each colour as its `--color-<name>` at its percentage.
- `--gradient-<name>` holds a linear gradient of those stops from left to right, blended in oklab, as in the designs. A use that needs another direction builds its own gradient from the stops.
- `--font-<role>` holds the quoted family of each typeface, followed by its fallback.
- `--text-<name>` holds each text size in pixels. `--text-<name>--line-height` holds its line as a ratio of that size, so text inside it that is smaller keeps its proportion. `--text-<name>--letter-spacing` holds the tracking of a size that has one.

The names follow the theme of Tailwind 4, so a site built with it can take the properties as they are.

A second rule, `:root[data-theme='dark']`, sets `--color-<name>` again for each colour of the dark theme. A site turns the dark theme on by setting `data-theme='dark'` on its root element, and every property built from a colour, a gradient included, follows.

A run stops with an error and writes nothing when a gradient has fewer than two stops, names a colour the palette lacks, places a stop outside 0 to 100, or places its stops out of order, or when the dark theme names a colour the palette lacks.

### The logo reads its palette from the tokens

The kit of [logo/kit.md](logo/kit.md) takes ink, ground, blue, cyan, mint and coral from the tokens. A change to one of them changes the files of the kit at the next `bun run draw`.

The scripts of the tokens run through Node like those of the logo, and share their type check, held by [drawing.md](logo/drawing.md).

## Open threads

No open threads yet.
