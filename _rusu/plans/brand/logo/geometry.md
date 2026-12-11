# Geometry

## What & why

Every shape of the mark is cut from ellipses. A lobe is one ellipse minus another, the open centre is where all of them overlap, and the rim runs along their outer edges. A drawing program could cut these shapes by eye, but the cut then changes from one variation to the next. This plan holds the exact arithmetic of ellipses, arcs and regions, and the writing of a region as an SVG path. Which ellipses make the mark belongs to [mark.md](mark.md).

## Approach

An ellipse has a centre, a long radius `rx`, a short radius `ry` and a rotation in radians. A point on it is given by an angle `t`, as the point `(rx cos t, ry sin t)` rotated and moved to the centre. Its tangent at `t` is the derivative of that point. Its implicit value at a point is negative inside the ellipse, zero on it and positive outside.

A point is turned by a quarter turn as `(x, y)` to `(-y, x)`, as many times as asked. In the coordinates of SVG, where y points down, a quarter turn goes clockwise. A point is also turned by any angle.

An arc is a piece of one ellipse between two angles. Its end angle is greater than its start angle, or smaller for an arc that runs backwards.

- **Crossings.** The angles at which ellipse `a` crosses ellipse `b` are found by sampling `a` at 2880 even steps and looking for a change of sign of the implicit value of `b`. Each change is narrowed down by 60 halvings. Two ellipses that only touch, with no change of sign, have no crossing.
- **Splitting.** An ellipse is cut at a list of angles into arcs. The angles are brought into one turn, stripped of repeats and sorted, and the last arc runs on past a full turn to the first angle. With no angles the arc is the whole ellipse.
- **Chaining.** Arcs are joined into closed loops, each arc starting where the previous one ends, within a millionth. A lone arc that is less than a full turn does not close on itself while another arc starts at its end.
- **Difference.** One ellipse minus a list of others is bounded by the arcs of the first ellipse outside all the others, and by the arcs of each other ellipse inside the first and outside the rest. The second kind runs backwards, so the boundary runs one way round.
- **Intersection.** The region inside all of a list of ellipses is bounded by the arc of each ellipse that lies inside all the others.
- **Rim.** The outer rim of a set of ellipses is the edge of their convex hull. For each of 1440 even directions, the ellipse that reaches furthest in that direction owns the rim there. Each change of owner is narrowed down by 60 halvings. The rim is the list of arcs, one per stretch of an owner, from the change into the stretch to the change out of it. Between two arcs the hull runs along a straight line that touches both ellipses.

An arc is written as cubic Bezier curves, each spanning at most a quarter turn. A curve from angle `a` to angle `b` has its control points along the tangents, at `4/3 tan((b - a) / 4)` of the tangent. A region is written as one closed subpath per loop. Each subpath opens with `M`, continues with `C` for each curve, inserts an `L` where a curve does not start at the end of the previous one, and closes with `Z`. An open arc is written with `M` and `C` and no `Z`. Every coordinate is rounded to four decimals with trailing zeros dropped, and a pair is written as `x y`. This rounding is part of every file the scripts write, so the bytes of the files depend on it.

## Open threads

No open threads yet.
