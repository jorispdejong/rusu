import { TAU, implicit, pointAt } from '#logo/geometry/ellipse.ts';

import type { Mark } from './build.ts';

const SAMPLES = 720;
const ON_EDGE = 1e-9;

export function holeRadius(mark: Mark): number {
  let best = Infinity;
  mark.loops.forEach(e => {
    for (let i = 0; i < SAMPLES; i++) {
      const q = pointAt(e, (i / SAMPLES) * TAU);
      const far = Math.hypot(q[0], q[1]);
      if (mark.loops.every(o => o === e || implicit(o, q) < ON_EDGE)) best = Math.min(best, far);
    }
  });
  return best;
}
