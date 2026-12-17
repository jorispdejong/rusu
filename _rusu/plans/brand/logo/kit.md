# Kit

## What & why

The brand system and the pages of the website place the mark in the palette of the brand, in many treatments and as the marks of projects. A mark drawn by hand drifts from the mark. This plan holds the kit, the files those designs place. The brand system that chooses the palette belongs to [system.md](../system.md), and the pages that place the files to [pages.md](../../website/pages.md).

## Approach

The kit reads the palette of the brand from the [tokens](../tokens.md), and names its colours ink, paper, blue, cyan, mint and coral, in that order. Paper is the ground of the tokens. Ink is also the dark ground, and coral the accent. It adds these colours.

- **The sea** is the tone of the shaded mark, from ink through blue and cyan to `#D6FBEC`.
- **The light look** takes the sea, a white glow at 0.3, and bridges of `#E3F6F4` and `#D3EFEF`.
- **The dark look** takes the sea, a white glow at 0.25, and bridges of `#16286a` and ink.
- **The cut** is ink, blue, cyan, `#8FE6D9` and `#D6FBEC`, for cut paper and terraces.
- **The ring inks** are ink, blue, cyan, coral, `#2F9FC4`, `#7A6FF0` and `#E8618C`, one per loop of a project mark.

### The mark

`mark.svg` and `mark-on-dark.svg` are the shaded mark in the light and the dark look. `mark-clear.svg` is the mark in the light look without bridges, so the ground shows between its lobes. Both sites show this file, because the pale bridges of the light look stand out as white corners on a dark ground. The user expects these corners to be transparent. `files/icon/apple-icon.png` is `mark-clear.svg` at 148 pixels in the middle of a square of 180 in the ground colour, for the home screen of a phone. The `favicon.ico` of each site holds the same mark at 16, 32, 48 and 96 pixels, and lies in the app because Next.js reads it only there. The scripts draw vector files only, so a change to the mark means making these files again. For each colour of the palette the kit holds outlines at 0.035 (`line-`), 0.012 (`hair-`) and 0.075 (`heavy-`), the whole loops (`wire-`), one whole loop (`one-loop-`), the contour lines (`contour-`), a frieze of nine outlines (`frieze-`) and a strip of drawing on (`draw-`). For each colour but the ground there are solid marks with gaps of 0.05 (`mono-`) and 0.09 (`stencil-`), in that colour on the ground, in the ground colour on that colour, and in ink on that colour unless it is ink. `cut.svg` shades the mark with the cut, and `terrace.svg` fills its terraces with it.

### Scenes

- **Crops.** The mark cropped tall, wide and square, each on the ground in the light look and on ink in the dark look.
- **Fields.** Fields of outlines in the ground colour on ink and on each of blue, cyan, mint and coral, in ink on the ground, and in each of those four colours on no ground, square and wide. A square field of outlines in the ground colour on coral as the accent. A grid of solid marks in ink and in each colour, a checker of ink and turned coral marks, and a woven field of shaded marks.
- **Angles.** The mark lying flat, almost edge-on and leaning, and a stack of five, with shadows in black, and the mark lying flat and stacked in the dark look.
- **Apart.** The lobes moved apart by 0.22 and 0.45, one lobe, the same lobe four times in a row, the four whole loops behind lobes moved apart, and strips of assembly in both looks.
- **Recursion.** A nest of four, a closer nest of five, a spiral of nine, a chain and an orbit, in the light look, and the nest, zoom and spiral in the dark look too.

### The project marks

A project mark is a member of the family of the mark, in the figure "Every project its own" of the brand system and in the figure of "How it works" on the home page. Twenty of them are drawn from a seeded sequence of random numbers, the generator mulberry32 with seed 7, so they are the same on every run.

For each attempt, a number of loops is picked from 3, 4, 4, 5, 5, 6 and 7. Then the long radius between 0.5 and 0.72, the offset between 0.24 and 0.42, the swing between -15 and 15, the short radius between 0.62 and 0.92 of the long one, and the twist between -10 and 50 are drawn, in that order. The trim is 0.14 and each loop lies under the previous one. A shape is kept when it builds, when each lobe path is longer than 20 characters, the open centre longer than 20 and each outline longer than 10. A kept shape draws one more number and one per loop, which nothing reads. Attempts stop at twenty shapes or after 600 attempts. The view of a project mark reaches 1.1 times its offset plus its long radius.

For each project mark the kit holds the mark shaded in the light look without bridges (`var-`), solid ink with gaps (`var-solid-`), solid ground without gaps (`var-solid-paper-`), outlines in ink (`var-line-`) and in the ground colour (`var-line-paper-`), and rings (`var-rings-`). Rings fill each lobe with the ground colour and draw its contour lines in the ring ink of its loop. Sheets lay project marks in cells of 200 pixels, each scaled to its view, 2.5 apart. `vars-grid` holds all twenty shaded, five to a row, and also as outlines and as solid ink. `vars-row` holds the first eight shaded in a row, and `vars-row-line` the next eight as outlines.

### The wordmark

`wordmark-` followed by a colour of the palette is the [wordmark](wordmark.md) in that colour, on no ground, at its own proportions.

## Open threads

No open threads yet.
