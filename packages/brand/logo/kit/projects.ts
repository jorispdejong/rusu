import { build } from '#logo/mark/build.ts';
import type { Mark } from '#logo/mark/build.ts';
import type { Shape } from '#logo/mark/settings.ts';

export type Project = { mark: Mark; view: number };

const SEED = 7;
const COUNT = 20;
const ATTEMPTS = 600;
const LOOP_COUNTS = [3, 4, 4, 5, 5, 6, 7];
const VIEW_MARGIN = 1.1;

function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function isWellFormed(mark: Mark): boolean {
  return mark.lobes.every(d => d.length > 20) && mark.hole.length > 20 && mark.arcs.every(d => d.length > 10);
}

export function projects(): Project[] {
  const rnd = seeded(SEED);
  const between = (a: number, b: number): number => a + (b - a) * rnd();
  const out: Project[] = [];
  let attempts = 0;
  while (out.length < COUNT && attempts++ < ATTEMPTS) {
    const n = LOOP_COUNTS[Math.floor(rnd() * LOOP_COUNTS.length)];
    const long = between(0.5, 0.72);
    const shape: Shape = { offset: between(0.24, 0.42), swing: between(-15, 15), long, short: long * between(0.62, 0.92), twist: between(-10, 50), above: -1, trim: 0.14 };
    try {
      const mark = build(shape, n);
      if (isWellFormed(mark)) {
        out.push({ mark, view: (shape.offset + shape.long) * VIEW_MARGIN });
        for (let i = 0; i < 1 + n; i++) rnd();
      }
    } catch {
      continue;
    }
  }
  return out;
}
