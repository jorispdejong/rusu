import { TAU, implicit, pointAt } from './ellipse.ts';
import type { Ellipse, Point } from './ellipse.ts';

export type Arc = { e: Ellipse; t0: number; t1: number };

const CROSSING_SAMPLES = 2880;
const BISECTIONS = 60;
const SAME_POINT = 1e-6;
const FULL_TURN_SLACK = 1e-9;

export function crossings(a: Ellipse, b: Ellipse): number[] {
  const out: number[] = [];
  let prev = implicit(b, pointAt(a, 0));
  for (let i = 1; i <= CROSSING_SAMPLES; i++) {
    const t = (i / CROSSING_SAMPLES) * TAU;
    const cur = implicit(b, pointAt(a, t));
    if (prev === 0 || prev * cur < 0) {
      let lo = ((i - 1) / CROSSING_SAMPLES) * TAU, hi = t, flo = prev;
      for (let n = 0; n < BISECTIONS; n++) {
        const mid = (lo + hi) / 2, fm = implicit(b, pointAt(a, mid));
        if (flo * fm <= 0) hi = mid;
        else {
          lo = mid;
          flo = fm;
        }
      }
      out.push((lo + hi) / 2);
    }
    prev = cur;
  }
  return out;
}

export function splitArcs(e: Ellipse, cuts: number[]): Arc[] {
  const sorted = [...new Set(cuts.map(t => ((t % TAU) + TAU) % TAU))].sort((p, q) => p - q);
  if (sorted.length === 0) return [{ e, t0: 0, t1: TAU }];
  return sorted.map((t, i) => ({ e, t0: t, t1: i + 1 < sorted.length ? sorted[i + 1] : sorted[0] + TAU }));
}

export function midpoint(arc: Arc): Point {
  return pointAt(arc.e, (arc.t0 + arc.t1) / 2);
}

const close = (p: Point, q: Point): boolean => Math.hypot(p[0] - q[0], p[1] - q[1]) < SAME_POINT;

export function chain(arcs: Arc[]): Arc[][] {
  const loops: Arc[][] = [];
  const pool = arcs.slice();
  while (pool.length) {
    const loop = [pool.shift() as Arc];
    for (;;) {
      const last = loop[loop.length - 1];
      const end = pointAt(last.e, last.t1);
      const isLoneOpenArc = loop.length === 1 && Math.abs(loop[0].t1 - loop[0].t0) < TAU - FULL_TURN_SLACK && pool.some(a => close(pointAt(a.e, a.t0), end));
      if (close(end, pointAt(loop[0].e, loop[0].t0)) && !isLoneOpenArc) break;
      const i = pool.findIndex(a => close(pointAt(a.e, a.t0), end));
      if (i < 0) break;
      loop.push(pool.splice(i, 1)[0]);
    }
    loops.push(loop);
  }
  return loops;
}
