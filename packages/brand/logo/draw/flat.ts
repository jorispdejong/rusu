import type { Mark } from '#logo/mark/build.ts';

import type { Part } from './part.ts';

const GAP = 0.035;
const PAPER = '#f8f5f0';

export function flat(mark: Mark, fill: string, gap = GAP, paper = PAPER): Part {
  const edge = gap ? ` stroke="${paper}" stroke-width="${gap}" stroke-linejoin="round"` : '';
  return { defs: '', body: mark.lobes.map(d => `<path d="${d}" fill="${fill}"${edge}/>`).join('') };
}
