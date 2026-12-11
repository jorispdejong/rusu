# Logo

## What & why

The logo is the mark of Rusu. It is drawn many times over, as a filled mark, an outline, in one colour, flat, in two colours, as an app icon, and later in motion. Each of these is derived from the mark. A mark that is only a picture is redrawn by eye for every variation. The variations then drift apart. This plan ends at the mark, its variations and the ideas drawn from it. The rest of the brand is held by [system.md](system.md).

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

The mark has a family of variations. Each is built by the same rule from one loop, with three to seven loops in place of four and with its own offset, swing, radii and twist. In the brand a variation stands for a project. It does so in the figure "Every project its own" on the board "brand", described in [system.md](system.md). It does so too in the hero of the home page, described in [pages.md](../website/pages.md). The logo itself stays the one mark with four loops.

The scripts that draw the mark, its variations and the explorations live in this repository, in a folder of their own.

The lengths are in the units of the script that draws the mark, in which the view reaches 1.2805 from the centre. The script also holds the colours of the shading and the bridges, and the gaps between the lobes in the monochrome and flat versions. The filled and duotone versions carry the shading. The outline, monochrome and flat versions carry none.

## Steps

- [x] Work out the construction of the mark in Paper, so its geometry, its crossings and its shading are explicit.
- [x] Derive the variations from the construction, namely filled, outline, monochrome, flat and duotone.
- [x] Draw ideas from the mark on the board "logo — explorations", such as other colours, angles, the mark pulled apart, and the mark in motion and in use.
- [ ] Move the scripts that draw the mark and the explorations into a folder of their own in this repository.

## Open threads

No open threads yet.
