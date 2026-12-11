import { TAU, pointAt } from './ellipse.ts';
import type { Ellipse } from './ellipse.ts';
import type { Arc } from './arcs.ts';

const RIM_SAMPLES = 1440;
const BISECTIONS = 60;

function support(e: Ellipse, theta: number): { t: number; h: number } {
  const c = Math.cos(e.rot), s = Math.sin(e.rot);
  const nx = Math.cos(theta) * c + Math.sin(theta) * s, ny = -Math.cos(theta) * s + Math.sin(theta) * c;
  const t = Math.atan2(e.ry * ny, e.rx * nx);
  const p = pointAt(e, t);
  return { t, h: p[0] * Math.cos(theta) + p[1] * Math.sin(theta) };
}

export function rim(ellipses: Ellipse[]): Arc[] {
  const owner = (theta: number): number => {
    let best = 0, bh = -Infinity;
    ellipses.forEach((e, i) => {
      const h = support(e, theta).h;
      if (h > bh) {
        bh = h;
        best = i;
      }
    });
    return best;
  };
  const switches: { theta: number; to: number }[] = [];
  let prev = owner(0);
  for (let i = 1; i <= RIM_SAMPLES; i++) {
    const theta = (i / RIM_SAMPLES) * TAU, cur = owner(theta);
    if (cur !== prev) {
      let lo = ((i - 1) / RIM_SAMPLES) * TAU, hi = theta;
      for (let n = 0; n < BISECTIONS; n++) {
        const mid = (lo + hi) / 2;
        if (owner(mid) === prev) lo = mid;
        else hi = mid;
      }
      switches.push({ theta: (lo + hi) / 2, to: cur });
    }
    prev = cur;
  }
  return switches.map((sw, i) => {
    const next = switches[(i + 1) % switches.length];
    const e = ellipses[sw.to];
    const t0 = support(e, sw.theta).t;
    let t1 = support(e, next.theta).t;
    while (t1 < t0) t1 += TAU;
    return { e, t0, t1 };
  });
}
