# Drawing

## What & why

The construction, the explorations and the kit draw the same mark in many ways, as shading, flat fills, lines, contours, patterns and frames of motion. Each set needs the same few parts, and the files must come out the same on every run. This plan holds the run of the scripts and the parts the sets draw with. What each set draws belongs to [construction.md](construction.md), [explorations.md](explorations.md) and [kit.md](kit.md).

## Approach

### The run

`bun run draw`, run from `packages/brand/`, runs `node logo/draw.ts`. The script runs from any directory and finds its folders from its own location. Node strips the types and runs the TypeScript directly, so a run needs no install. The imports name each module through the alias `#logo/`, which `packages/brand/package.json` maps onto `packages/brand/logo/`, and the [tokens](../tokens.md) through `#tokens/`.

`packages/brand/` holds `typescript` and `@types/node` as its only dependencies, for the type check, at the versions of the catalog of the workspace. `bun run check-types` runs `tsc` over the scripts of the logo and of the tokens with the strict settings of `packages/brand/tsconfig.json`, and writes nothing. A fresh clone runs `bun install` at the root of the repository once before it.

A run draws three sets, into `construction/`, `explorations/` and `kit/` under `packages/brand/logo/files/`. Each set folder is removed and written again whole. So a file that no script draws leaves the folder, and a file edited by hand is overwritten. A run draws the same bytes every time, and the committed files are a run of the committed scripts.

The package `@rusu/brand` offers the files of the kit to the apps as `@rusu/brand/logo/<name>.svg`, and those of the explorations as `@rusu/brand/logo/explorations/<name>.svg`. The construction is offered to no app. The website imports files of the kit and of the explorations by name, so a file that a run no longer draws, or draws under another name, breaks the build of the website.

### A drawing

A part is a pair of SVG strings, the definitions such as gradients and the body. Parts are wrapped in a transform, joined in order, or written raw.

A file is a part inside an `svg` element of 400 by 400 pixels by default. Its view is centred on a point, the centre of the mark by default. Its half height is the `view` of the settings by default, and its half width follows from the width and height unless given. A ground colour fills the whole view with a rectangle under the body. The element holds the definitions in a `defs` element, then the ground, then the body. A strip lays frames side by side at a fixed step, 260 pixels high by default and as wide as the frames need. A grid lays a number of columns and rows of cells around the centre at a fixed step.

### Colour

A hue, a saturation and a lightness give a colour in hex, as in CSS, with each channel rounded. A ramp of a hue runs from dark to light in five stops, at 0, 0.18, 0.45, 0.72 and 1. Their lightness lies at 0, 0.17, 0.5, 0.8 and 1 of the way from 6 to 91 by default. Their saturation falls from the full value at the first two stops to 0.85, 0.7 and 0.55 of it. The grey ramp runs `#0b0b0c`, `#2e2e30`, `#77746f`, `#bcb8b1` and `#ebe7e1` at the same offsets. A hard-edged tone gives each of a list of colours an equal share, with no blending between them. A stop without an opacity is opaque.

### The shading

The shading draws the mark lit as a ribbon. A look gives the tone of the lobes, one for all or one per loop, and the grey ramp by default. It gives the colour of the glow, `#f3f0ea` by default, and its strength, 0.4 by default. It gives the two colours of the bridges, `#efebe5` and `#e6e2db` by default, or no bridges. A layout places each lobe with its own transform, or draws only some lobes.

- **The bridges** of [mark.md](mark.md) come first. They are filled with a radial gradient around the centre of radius 1.3, from the first colour at 0.46 to the second at the rim. A mark whose lobes are placed has no bridges, since a moved lobe leaves its bridge behind.
- **The tone** of each lobe runs along a straight line from `(0.5, -0.3)` to `(-0.52, -0.42)`, turned with the loop by `k/n` of a turn. It is dark where the lobe covers the next loop and light where it comes out from under the previous one.
- **The glow** is a radial gradient laid over each lobe in the frame of the loop that covers it. It holds the glow colour at the full strength at the edge of that loop, at 0.6 of the strength at 1.12 of its size, and nothing at 1.4 of its size. A strength of 0 draws no glow.

The gradients of a mark carry ids built from an id the caller gives, so two marks in one file take two ids.

### Other parts

- **Flat.** The lobes are filled with one colour and stroked in the colour of the ground, 0.035 wide by default, which opens a gap between the lobes. A width of 0 draws no stroke.
- **Lines.** The outlines, the lobes or the whole loops are stroked in one colour with round caps and joins, with a dash pattern and a placement when given.
- **Contours.** Each lobe is drawn at seven contours, at 0.34, 0.45, 0.56, 0.67, 0.78, 0.89 and 1. Contour lines stroke them, each in a colour chosen by its place in that list. Terraces fill them from the largest to the smallest, so each smaller one lies on the larger one.
- **A shadow** is a soft ellipse on the ground, from a colour at an opacity in its middle to nothing at its edge. A mark laid flat is squashed in height after a turn of 45 degrees.

### Figures of many marks

- **A nest** puts the mark inside the open centre of the previous one. Level `i` is scaled by the radius of the open centre over 1.02, to the power `i`, and turned by 45 degrees for each level.
- **A spiral** turns mark `i` by 52 degrees per step, moves it 1.75 times 0.74 to the power `i` from the centre and scales it 0.95 times the same power.
- **A chain** sets five marks 1.42 apart, each turned 18 degrees further than the last.
- **An orbit** sets four marks at 2.15 times the centres of the loops, each turned a quarter turn further and scaled to 0.52.
- **Assembly** is six frames at the times 1, 0.8, 0.6, 0.4, 0.2 and 0. In each frame every lobe moves outward by 0.75 and turns by -70 degrees about the centre of its loop, both eased by `t * t * (3 - 2t)`.
- **Drawing on** is five frames at the times 0.2, 0.4, 0.6, 0.8 and 1. The outlines are stroked 0.03 wide with a dash of `2.6 t` and a gap of 9, so each frame shows more of each line.

## Open threads

No open threads yet.
