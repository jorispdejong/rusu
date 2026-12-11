import type { Files } from '#logo/draw/files.ts';
import { chain } from '#logo/draw/figures.ts';
import { flat } from '#logo/draw/flat.ts';
import { lines } from '#logo/draw/lines.ts';
import { grid, join, svg, within } from '#logo/draw/part.ts';
import { shaded } from '#logo/draw/shaded.ts';

import { EMBER, INK, LIGHT, NIGHT, PAPER, home, hue } from './looks.ts';

const isOdd = (x: number, y: number): boolean => (x + y) % 2 === 1;

export function patternFiles(): Files {
  return {
    't-grid.svg': svg(grid(4, 4, 1.9, () => flat(home, INK, 0.05, PAPER)), { view: 3.9 }),
    't-quarter.svg': svg(grid(4, 4, 1.72, (x, y) => within(flat(home, isOdd(x, y) ? '#d85a30' : INK, 0.05, PAPER), `rotate(${isOdd(x, y) ? 45 : 0})`)), { view: 3.5 }),
    't-lines.svg': svg(grid(5, 5, 1.36, () => lines(home, LIGHT, 0.02)), { view: 2.9, bg: INK }),
    't-chain.svg': svg(chain(home, {}), { w: 1000, h: 300, view: 1.2, vx: 4 }),
    't-shaded.svg': svg(grid(3, 3, 1.62, (x, y) => within(shaded(home, 'g' + x + y, { ...(isOdd(x, y) ? {} : hue(150, 30)), bridge: null }), `rotate(${isOdd(x, y) ? 45 : 0}) scale(0.98)`)), { view: 2.6 }),
    't-crop.svg': svg(within(shaded(home, 'a', NIGHT), 'translate(0.75 0.5) rotate(12) scale(1.9)'), { bg: INK, w: 600, h: 800, view: 1.6 }),
    't-crop-light.svg': svg(within(shaded(home, 'a', hue(EMBER, 78)), 'translate(-0.7 0.9) rotate(-20) scale(2.3)'), { bg: '#f3e6dc', w: 600, h: 800, view: 1.6 }),
    't-frieze.svg': svg(join(Array.from({ length: 9 }, (_, j) => within(lines(home, INK, 0.03), `translate(${(j - 4) * 1.48} 0)`))), { w: 1200, h: 160, view: 1.05, vx: 7.9 }),
  };
}
