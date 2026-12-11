# Intent

## What & why

The logo is the mark of Rusu. It is drawn many times over, as a filled mark, an outline, in one colour, flat, in two colours, as an app icon, and later in motion. Each of these is derived from the mark. A mark that is only a picture is redrawn by eye for every variation. The variations then drift apart. This plan ends at the mark, its variations, the ideas drawn from it and the files the boards place. The rest of the brand is held by [system.md](../system.md).

## Approach

The mark is a ribbon with four lobes around an open centre. It has four-fold rotational symmetry. The user sees it as a merge of a Penrose triangle and a Moebius strip with four loops. The mark is simple, with little going on. It reads as a ribbon, not as a mathematical figure.

Two boards on the page "brand" are the single source of truth for the logo.

- **"logo - reconstructions"** holds the mark under the heading "Rusu logo", in four sections. "Mark" draws the mark large beside a short description of it. "Construction" draws the steps that build the mark. "Variations" draws the filled, outline, monochrome, flat and duotone versions. "Scale and use" draws the mark at 128, 64, 32 and 16 pixels, as a dark and a light app icon, and in a lockup with the wordmark and the headline.
- **"logo — explorations"** holds ideas drawn from the mark, to inspire the user on what the mark can become. Its sections are colour, angles, pulled apart, family, line and texture, pattern and crop, recursion, motion, and in use. Each of them leaves the mark as it is.

The mark is understood in enough detail that every variation follows from it without guessing. That detail covers the geometry of the ribbon, the order in which it crosses over and under itself, and how the light falls on it to give the greys. The four-fold symmetry means one quarter of the ribbon, rotated, gives the whole. Later animations are derived from the same construction.

The mark is built from one ellipse, the loop, repeated at four quarter turns.

- **The loop.** The ellipse has a long radius of 0.628 and a short radius of 0.509. Its centre sits 0.337 from the centre of the mark, in a direction swung -5.7 degrees from straight up. Its long axis is twisted 15 degrees from upright. The loop is long enough to reach past the centre of the mark.
- **The open centre.** The area that all four loops share is the open centre of the mark.
- **The weave.** Each loop lies over the next loop clockwise and under the previous one. A lobe is a loop minus the loop above it.
- **The bridges.** Where two neighbouring loops meet on the outer rim, a bridge fills the notch between them. Its outer edge is a straight line that touches both loops. The four bridges lie under the lobes and join the loops. The bridges are pale, so on a coloured ground they show as a pale diamond behind the mark.
- **The shading.** Each lobe is shaded across its width. It is light where it comes out from under its neighbour and dark where it covers the next loop. A soft highlight runs along the edge of the loop that covers it. The light changes softly across each lobe, as on a real ribbon.

The mark has a family of variations. Each is built by the same rule from one loop, with three to seven loops in place of four and with its own offset, swing, radii and twist. In the brand a variation stands for a project. It does so in the figure "Every project its own" on the board "brand", described in [system.md](../system.md). It does so too in the hero of the home page, described in [pages.md](../../website/pages.md). The logo itself stays the one mark with four loops.

Every file the boards place is drawn by the TypeScript scripts in `brand/logo/`, from the settings of the mark. One run draws three sets of files into `brand/logo/files/`. The construction set holds the steps and the variations of the board "logo - reconstructions". The explorations set holds the ideas of the board "logo — explorations". The kit holds the mark in the palette of the brand, for the board "brand" and the pages of the website. The files are committed beside the scripts, and a run of the scripts reproduces them byte for byte.

# Plans

- [x] [geometry.md](geometry.md) -> the ellipses, the arcs and regions cut from them, and their writing as SVG paths
- [x] [mark.md](mark.md) -> the settings of the mark and the rule that builds its loops, lobes, outlines, centre, contours and bridges
- [x] [drawing.md](drawing.md) -> the run of the scripts and the parts every set draws with, among them the shading of the mark
- [x] [construction.md](construction.md) -> the steps and variations of the board "logo - reconstructions"
- [x] [explorations.md](explorations.md) -> the ideas of the board "logo — explorations"
- [x] [kit.md](kit.md) -> the mark and the project marks in the palette of the brand

# Cursor

The open thread on the shading of the filled variations waits for a look at the board "logo - reconstructions".

# Open threads

- `filled.svg`, `filled-on-dark.svg` and `duotone.svg` carry the ribbon shading of [construction.md](construction.md), which has a band of fixed width along each covering edge. [MEMORY.md](MEMORY.md) rules that kind of shading out. `shaded.svg` and `shaded-green.svg` carry the natural shading. Which of them the board "logo - reconstructions" places is to be checked in Paper.
