import { r4 } from '#logo/geometry/format.ts';
import type { Files } from '#logo/draw/files.ts';
import { lines } from '#logo/draw/lines.ts';
import { join, svg } from '#logo/draw/part.ts';
import { outward } from '#logo/draw/place.ts';
import { shaded } from '#logo/draw/shaded.ts';

import { home } from './looks.ts';

const SCATTER = [[-0.7, -0.5, 40], [0.75, -0.35, -65], [0.5, 0.7, 150], [-0.6, 0.55, 250]];
const isLeftHalf = (k: number): boolean => k === 0 || k === 3;

export function apartFiles(): Files {
  const files: Files = {};
  [0.08, 0.22, 0.45].forEach((d, i) => {
    files[`p-apart${i}.svg`] = svg(shaded(home, 'a', {}, { place: outward(d) }), { view: 1.28 + d });
  });
  files['p-iris.svg'] = svg(shaded(home, 'a', {}, { place: (k, m) => { const c = m.loops[k].c; return `translate(${r4(c[0] * 0.5)} ${r4(c[1] * 0.5)}) rotate(-24 ${r4(c[0])} ${r4(c[1])})`; } }), { view: 1.5 });
  files['p-halves.svg'] = svg(shaded(home, 'a', {}, { place: k => `translate(${isLeftHalf(k) ? -0.2 : 0.2} ${isLeftHalf(k) ? -0.12 : 0.12})` }), { view: 1.5 });
  files['p-one.svg'] = svg(shaded(home, 'a', { bridge: null }, { only: [0] }), { view: 0.75, cx: 0.05, cy: -0.45 });
  files['p-row.svg'] = svg(shaded(home, 'a', {}, { place: k => `translate(${r4(-2.1 + k * 1.4)} 0.42) rotate(${-90 * k})` }), { w: 1000, h: 400, view: 1.05, vx: 2.9 });
  files['p-loops.svg'] = svg(join([lines(home, '#b9b5ae', 0.02, { set: 'whole', place: outward(0.5) }), shaded(home, 'a', {}, { place: outward(0.5) })]), { view: 1.75 });
  files['p-scatter.svg'] = svg(shaded(home, 'a', {}, { place: k => { const s = SCATTER[k]; return `translate(${s[0]} ${s[1]}) rotate(${s[2]}) scale(0.8)`; } }), { view: 1.75 });
  return files;
}
