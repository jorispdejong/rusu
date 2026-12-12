import type { Files } from '#logo/draw/files.ts';
import { svg } from '#logo/draw/part.ts';
import { shaded } from '#logo/draw/shaded.ts';
import { build } from '#logo/mark/build.ts';
import { HOME } from '#logo/mark/settings.ts';
import type { Shape } from '#logo/mark/settings.ts';

const COUNTS: [number, Partial<Shape>][] = [
  [3, { offset: 0.36, long: 0.66, short: 0.54, twist: 18, swing: -6 }],
  [5, { offset: 0.42, long: 0.56, short: 0.42, twist: 15, swing: -5 }],
  [6, { offset: 0.48, long: 0.5, short: 0.36, twist: 15, swing: -4 }],
  [8, { offset: 0.56, long: 0.44, short: 0.28, twist: 15, swing: -3 }],
];

const FOUR: [string, Partial<Shape>][] = [
  ['tight', { offset: 0.27 }],
  ['wide', { offset: 0.42, long: 0.6 }],
  ['round', { long: 0.57, short: 0.57 }],
  ['slim', { long: 0.7, short: 0.4, offset: 0.36 }],
  ['twist0', { twist: 0, swing: 0 }],
  ['twist40', { twist: 40 }],
  ['twistneg', { twist: -25, swing: 10 }],
];

export function familyFiles(): Files {
  const files: Files = {};
  COUNTS.forEach(([n, shape]) => {
    files[`f-n${n}.svg`] = svg(shaded(build({ ...HOME, ...shape }, n), 'a'));
  });
  FOUR.forEach(([name, shape]) => {
    files[`f-${name}.svg`] = svg(shaded(build({ ...HOME, ...shape }), 'a'));
  });
  return files;
}
