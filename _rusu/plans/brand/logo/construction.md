# Construction

## What & why

The reconstruction of the logo, a design in Paper, shows how the mark is built and which versions of it exist. Its figures must be the mark itself and not a redrawing of it. This plan holds the files of that design, drawn from the settings of the mark. The rule that builds the mark belongs to [mark.md](mark.md), and the shading of the explorations and the kit to [drawing.md](drawing.md).

## Approach

Each file is a square `svg` element of 400 by 400 pixels whose view reaches `view` from the centre on every side. The mark is built with four loops from the settings. Ink is `#0b0b0c` and the ground `#f8f5f0`.

- **The steps.** `step1-loop.svg` strokes the first whole loop. `step2-four.svg` strokes all four. `step3-weave.svg` strokes the whole loops in the pale `#d6d1ca` and the lobes over them in ink. `step4-bridges.svg` strokes the lobes in ink and the bridges in `#d85a30`. The steps are stroked 0.014 wide.
- **The variations.** `shaded.svg` and `shaded-green.svg` carry the layered shading, in grey and in green. They are the filled and the duotone variation. `outline.svg` strokes the outlines in ink, 0.03 wide. `mono.svg` fills the lobes in `#1c1c1d` with gaps of `gap`. `flat.svg` fills the lobes in the greys `#c9c8c6`, `#8e8e8f`, `#9c9c9d` and `#8e8e8f` with gaps of half of `gap`.
- **The fit.** `fit-lines.svg` strokes the lobes and `fit-arcs.svg` the outlines, in `#e0245e` and 0.012 wide, to lay over a reference.
- **The geometry.** `geometry.json` holds the settings, the layered shading, the four loops as ellipses, and the paths of the whole loops, the lobes, the outlines, the open centre and the bridges. It is written as JSON indented by two spaces.

Strokes have round caps and joins, except the strokes of `step4-bridges.svg`, which have round joins only.

### The layered shading

The layered shading is read from a JSON file beside the code. It holds one style per name, `shaded` and `shaded-green`. A style holds the bridges and a list of layers. Each layer is laid over every lobe in order.

- **A sweep layer** is a linear gradient between two points, turned with the lobe by quarter turns, with its stops.
- **An over layer** is a radial gradient in the frame of the loop that covers the lobe, reaching `reach` times the size of that loop. Each stop gives a distance in sizes of the loop, a colour and an opacity.
- **The bridges** are filled with a radial gradient around the centre with the same kind of stops, in distances from the centre.

The gradient ids are the name of the style with its letters only, followed by the lobe and the layer, or by `br` for the bridges. The bridges lie under the lobes.

## Open threads

No open threads yet.
