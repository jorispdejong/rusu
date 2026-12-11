# Mark

## What & why

The mark and every member of its family follow from one rule applied to a few numbers. The rule decides where the loops sit, which loop covers which, and what each drawing outlines. This plan holds the settings of the mark and that rule. The arithmetic on ellipses belongs to [geometry.md](geometry.md), and the drawing of what the rule builds to [drawing.md](drawing.md).

## Approach

The settings of the mark live in one JSON file beside the code, in the units in which the view of a mark reaches 1.2805 from its centre. They hold these values.

- **The shape of the loop.** `offset` 0.337 is the distance of the centre of a loop from the centre of the mark. `swing` -5.7 is the turn in degrees of that direction from straight up. `long` 0.628 and `short` 0.509 are the radii. `twist` 15 is the turn in degrees of the long axis from upright.
- **The weave.** `above` -1 names the loop that covers a loop, counted from it, so each loop lies under the previous one.
- **The lines.** `trim` 0.14 is the angle by which an outline stops short of the loop that covers it.
- **The construction.** `ribbon` 0.17, `gap` 0.035, `view` 1.2805 and `shade` serve the files of [construction.md](construction.md), which describes them.

The home shape is the shape of the loop, the weave and the trim from the settings. The explorations and the kit build their marks from it. A member of the family is the home shape with some values replaced and its own number of loops.

The rule builds a mark of `n` loops from a shape.

- **The loops.** Loop `k` is the loop of the shape turned by `k/n` of a full turn. Its centre lies `offset` from the centre, at an angle of -90 degrees plus `swing` plus the turn. Its rotation is -90 degrees plus `twist` plus the turn. Loop 0 points up and the count runs clockwise.
- **The cover.** The cover of loop `k` is loop `k + above`, counted round the `n` loops.
- **The lobes.** The lobe of a loop is the loop minus its cover.
- **The whole loops.** Each loop is also kept as a full ellipse.
- **The outlines.** The outline of a loop is the longest stretch of its edge that its cover does not hide. The edge is cut wherever another loop crosses it. Each piece lies in the open centre when it is inside all other loops, lies open when it is outside the cover, and is hidden otherwise. The outline is the run of pieces that are not hidden, starting after a hidden piece. When the run begins in the open centre, `trim` comes off its far end. Otherwise it comes off its start. So the outline stops short of the lobe it passes under.
- **The open centre.** The open centre is the region inside all loops.
- **The contours.** A contour of a lobe at a factor between 0 and 1 is the loop shrunk by that factor about its own centre, minus the cover. A contour that cannot be built is an empty path.
- **The bridges.** The rim of the loops, from [geometry.md](geometry.md), holds one arc per loop. A bridge joins one rim arc to the next. It runs from the end of the first arc along its loop to the nearest point where that loop crosses the next one. It then runs along the next loop from the crossing nearest before the next arc up to the start of that arc. It closes with a straight line, the line along which the rim touches both loops.
- **The radius of the open centre.** Each loop is sampled at 720 even angles. The radius is the smallest distance from the centre of the mark to a sample that lies inside or on all other loops.

## Open threads

No open threads yet.
