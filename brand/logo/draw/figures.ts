import { r4 } from '#logo/geometry/format.ts';
import type { Mark } from '#logo/mark/build.ts';
import { holeRadius } from '#logo/mark/hole-radius.ts';

import { join, raw, within } from './part.ts';
import type { Part } from './part.ts';
import { shaded } from './shaded.ts';
import type { Look } from './shaded.ts';

const NEST_MARGIN = 1.02;
const SPIRAL_SHRINK = 0.74;
const ASSEMBLY_TIMES = [1, 0.8, 0.6, 0.4, 0.2, 0];
const DRAW_ON_TIMES = [0.2, 0.4, 0.6, 0.8, 1];

const ease = (t: number): number => t * t * (3 - 2 * t);

export function nest(mark: Mark, depth: number, id: string, look: (level: number) => Look): Part {
  const sc = holeRadius(mark) / NEST_MARGIN;
  return join(Array.from({ length: depth }, (_, i) => within(shaded(mark, id + i, look(i)), `scale(${r4(sc ** i)}) rotate(${i * 45})`)));
}

export function spiral(mark: Mark, count: number, look: Look): Part {
  return join(Array.from({ length: count }, (_, i) => within(shaded(mark, 'z' + i, look), `rotate(${i * 52}) translate(${r4(1.75 * SPIRAL_SHRINK ** i)} 0) scale(${r4(0.95 * SPIRAL_SHRINK ** i)})`)));
}

export function chain(mark: Mark, look: Look): Part {
  return join([-2, -1, 0, 1, 2].map((i, j) => within(shaded(mark, 'c' + j, look), `translate(${i * 1.42} 0) rotate(${j * 18})`)));
}

export function orbit(mark: Mark, look: Look): Part {
  return join(mark.loops.map((e, k) => within(shaded(mark, 'o' + k, look), `translate(${r4(e.c[0] * 2.15)} ${r4(e.c[1] * 2.15)}) rotate(${k * 90}) scale(0.52)`)));
}

export function assembling(mark: Mark, look: Look): Part[] {
  return ASSEMBLY_TIMES.map((t, i) =>
    shaded(mark, 'm' + i, look, {
      place: (k, m) => {
        const c = m.loops[k].c, far = Math.hypot(c[0], c[1]);
        const d = 0.75 * ease(t);
        return `translate(${r4((c[0] / far) * d)} ${r4((c[1] / far) * d)}) rotate(${r4(-70 * ease(t))} ${r4(c[0])} ${r4(c[1])})`;
      },
    }),
  );
}

export function drawingOn(mark: Mark, ink: string): Part[] {
  return DRAW_ON_TIMES.map(t => raw(mark.arcs.map(d => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="0.03" stroke-linecap="round" stroke-dasharray="${r4(2.6 * t)} 9"/>`).join('')));
}
