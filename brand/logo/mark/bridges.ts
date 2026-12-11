import { TAU } from '#logo/geometry/ellipse.ts';
import type { Ellipse } from '#logo/geometry/ellipse.ts';
import { crossings } from '#logo/geometry/arcs.ts';
import { loopsToPath } from '#logo/geometry/path.ts';
import { rim } from '#logo/geometry/rim.ts';

const forward = (t: number): number => ((t % TAU) + TAU) % TAU;

export function bridges(loops: Ellipse[]): string[] {
  const arcs = rim(loops);
  return arcs.map((arc, i) => {
    const next = arcs[(i + 1) % arcs.length];
    const after = crossings(arc.e, next.e).map(t => forward(t - arc.t1)).sort((a, b) => a - b)[0];
    const before = crossings(next.e, arc.e).map(t => forward(next.t0 - t)).sort((a, b) => a - b)[0];
    return loopsToPath([[{ e: arc.e, t0: arc.t1, t1: arc.t1 + after }, { e: next.e, t0: next.t0 - before, t1: next.t0 }]]);
  });
}
