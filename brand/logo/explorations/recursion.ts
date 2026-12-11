import { r4 } from '#logo/geometry/format.ts';
import type { Files } from '#logo/draw/files.ts';
import { nest, orbit, spiral } from '#logo/draw/figures.ts';
import { lines } from '#logo/draw/lines.ts';
import { join, svg, within } from '#logo/draw/part.ts';

import { INK, home, hue } from './looks.ts';

const LEVEL_HUES = [222, 186, 150, 42];

export function recursionFiles(): Files {
  return {
    'r-nest.svg': svg(nest(home, 4, 'n', () => ({}))),
    'r-nest-colour.svg': svg(nest(home, 4, 'n', i => hue(LEVEL_HUES[i], 60))),
    'r-zoom.svg': svg(nest(home, 5, 'n', () => ({})), { view: 0.42 }),
    'r-orbit.svg': svg(orbit(home, {}), { view: 1.45 }),
    'r-rings.svg': svg(join([1, 0.62, 0.385].map((s, i) => within(lines(home, INK, 0.03 / s), `scale(${s}) rotate(${i * 30})`)))),
    'r-spiral.svg': svg(spiral(home, 7, {}), { view: 2.75, cx: 0.3 }),
    'r-nest-near.svg': svg(nest(home, 4, 'n', () => ({})), { view: 0.7 }),
  };
}
