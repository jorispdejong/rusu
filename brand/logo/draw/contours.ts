import type { Mark } from '#logo/mark/build.ts';

import { raw } from './part.ts';
import type { Part } from './part.ts';

export const CONTOUR_STEPS = [0.34, 0.45, 0.56, 0.67, 0.78, 0.89, 1];

export function contourLines(mark: Mark, colour: (step: number) => string, width: number): Part {
  return raw(mark.loops.map((_, k) => CONTOUR_STEPS.map((s, i) => `<path d="${mark.contour(k, s)}" fill="none" stroke="${colour(i)}" stroke-width="${width}"/>`).join('')).join(''));
}

export function terraces(mark: Mark, fill: (step: number) => string): Part {
  return raw(mark.loops.map((_, k) => CONTOUR_STEPS.slice().reverse().map((s, i) => `<path d="${mark.contour(k, s)}" fill="${fill(i)}"/>`).join('')).join(''));
}
