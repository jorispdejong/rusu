import { TAU } from '#logo/geometry/ellipse.ts';
import type { Ellipse } from '#logo/geometry/ellipse.ts';
import { loopsToPath, openPath } from '#logo/geometry/path.ts';
import { difference, intersection } from '#logo/geometry/regions.ts';

import { loopAt } from './loops.ts';
import type { Shape } from './settings.ts';
import { visibleArc } from './visible-arc.ts';

export type Mark = {
  shape: Shape;
  n: number;
  loops: Ellipse[];
  cover: (k: number) => Ellipse;
  whole: string[];
  lobes: string[];
  arcs: string[];
  hole: string;
  contour: (k: number, by: number) => string;
};

const shrunk = (e: Ellipse, by: number): Ellipse => ({ c: e.c, rx: e.rx * by, ry: e.ry * by, rot: e.rot });

const wholeLoop = (e: Ellipse): string => loopsToPath([[{ e, t0: 0, t1: TAU }]]);

export function build(shape: Shape, n = 4): Mark {
  const loops = Array.from({ length: n }, (_, k) => loopAt(shape, k, n));
  const cover = (k: number): Ellipse => loops[(k + n + shape.above) % n];
  return {
    shape,
    n,
    loops,
    cover,
    whole: loops.map(wholeLoop),
    lobes: loops.map((e, k) => loopsToPath(difference(e, [cover(k)]))),
    arcs: loops.map((e, k) => openPath(visibleArc(loops, k, cover(k), shape.trim))),
    hole: loopsToPath(intersection(loops)),
    contour: (k, by) => {
      try {
        return loopsToPath(difference(shrunk(loops[k], by), [cover(k)]));
      } catch {
        return '';
      }
    },
  };
}
