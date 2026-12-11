import { r4 } from '#logo/geometry/format.ts';
import type { Files } from '#logo/draw/files.ts';
import { flat } from '#logo/draw/flat.ts';
import { lines } from '#logo/draw/lines.ts';
import { join, svg, within } from '#logo/draw/part.ts';
import { lyingFlat, shadow } from '#logo/draw/shadow.ts';
import { shaded } from '#logo/draw/shaded.ts';

import { EMBER, INK, home, hue } from './looks.ts';

const SHADOW_OPACITY = 0.22;

const plane = (yaw: number, squash: number): string => `rotate(${yaw}) ${lyingFlat(squash)}`;
const ground = (y: number, rx: number, ry: number) => shadow(y, rx, ry, INK, SHADOW_OPACITY);
const level = (i: number, n: number, gap: number): string => `translate(0 ${r4(((n - 1) * gap) / 2 - i * gap)}) ` + plane(0, 0.42);

export function angleFiles(): Files {
  const files: Files = {};
  [0, 15, 30, 45].forEach(a => {
    files[`a-spin${a}.svg`] = svg(within(shaded(home, 'a'), `rotate(${a})`));
  });
  files['a-lying.svg'] = svg(join([ground(0.28, 1.15, 0.42), within(shaded(home, 'a'), 'translate(0 -0.05) ' + plane(0, 0.42))]));
  files['a-iso-left.svg'] = svg(within(shaded(home, 'a'), 'matrix(0.866 0.5 0 1 0 0) scale(0.9)'));
  files['a-iso-right.svg'] = svg(within(shaded(home, 'a'), 'matrix(0.866 -0.5 0 1 0 0) scale(0.9)'));
  files['a-edge.svg'] = svg(join([ground(0.2, 1.2, 0.2), within(shaded(home, 'a'), plane(0, 0.16))]));
  files['a-stack.svg'] = svg(join([ground(0.95, 1.0, 0.32), ...[0, 1, 2, 3, 4].map(i => within(shaded(home, 's' + i, i % 2 ? hue(EMBER, 78) : {}), level(i, 5, 0.3) + ' scale(0.8)'))]), { view: 1.5 });
  files['a-layers.svg'] = svg(join([ground(1.05, 0.9, 0.3), ...[0, 1, 2, 3].map(i => within(join([flat(home, '#e9e5df', 0), lines(home, '#c9c4bc', 0.008, { set: 'lobes' }), shaded(home, 'l' + i, { bridge: null }, { only: [i] })]), level(i, 4, 0.5) + ' scale(0.85)'))]), { view: 1.7 });
  files['a-tumble.svg'] = svg(join([-1, 0, 1].map((i, j) => within(shaded(home, 't' + j), `translate(${i * 1.75} 0) ` + plane(i * 25, [0.3, 0.6, 0.9][j]) + ' scale(0.62)'))), { w: 800, h: 400, view: 1.25, vx: 2.5 });
  return files;
}
