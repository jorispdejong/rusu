import { contourLines, terraces, CONTOUR_STEPS } from '#logo/draw/contours.ts';
import { hardEdged } from '#logo/draw/colour.ts';
import type { Files } from '#logo/draw/files.ts';
import { drawingOn } from '#logo/draw/figures.ts';
import { flat } from '#logo/draw/flat.ts';
import { lines } from '#logo/draw/lines.ts';
import { join, raw, strip, svg, within } from '#logo/draw/part.ts';
import { shaded } from '#logo/draw/shaded.ts';
import { build } from '#logo/mark/build.ts';
import { HOME } from '#logo/mark/settings.ts';

import { COLOURS, CUT, INK, LIGHT, ON_DARK, PAPER } from './palette.ts';

export const home = build(HOME);

const pairs = (): [string, string, string][] =>
  COLOURS.filter(([n]) => n !== 'paper').flatMap(([n, col]): [string, string, string][] => [[n + '-on-paper', col, PAPER], ['paper-on-' + n, PAPER, col], ...(n === 'ink' ? [] : [['ink-on-' + n, INK, col] as [string, string, string]])]);

export function markFiles(): Files {
  const files: Files = {
    'mark.svg': svg(shaded(home, 'a', LIGHT)),
    'mark-on-dark.svg': svg(shaded(home, 'a', ON_DARK)),
    'mark-clear.svg': svg(shaded(home, 'a', { ...LIGHT, bridge: null })),
  };
  COLOURS.forEach(([n, col]) => {
    files[`line-${n}.svg`] = svg(lines(home, col, 0.035));
    files[`hair-${n}.svg`] = svg(lines(home, col, 0.012));
    files[`heavy-${n}.svg`] = svg(lines(home, col, 0.075));
    files[`wire-${n}.svg`] = svg(lines(home, col, 0.012, { set: 'whole' }));
    files[`one-loop-${n}.svg`] = svg(raw(`<path d="${home.whole[0]}" fill="none" stroke="${col}" stroke-width="0.012"/>`));
    files[`contour-${n}.svg`] = svg(contourLines(home, () => col, 0.012));
    files[`frieze-${n}.svg`] = svg(join(Array.from({ length: 9 }, (_, j) => within(lines(home, col, 0.03), `translate(${(j - 4) * 1.48} 0)`))), { w: 1200, h: 160, view: 1.05, vx: 7.9 });
    files[`draw-${n}.svg`] = strip(drawingOn(home, col), 2.9, 1.4);
  });
  pairs().forEach(([n, fill, bg]) => {
    files[`mono-${n}.svg`] = svg(flat(home, fill, 0.05, bg));
    files[`stencil-${n}.svg`] = svg(flat(home, fill, 0.09, bg));
  });
  files['cut.svg'] = svg(shaded(home, 'a', { tone: hardEdged(CUT), glowStrength: 0, bridge: LIGHT.bridge }));
  files['terrace.svg'] = svg(terraces(home, i => CUT[Math.min(CUT.length - 1, Math.floor((i * CUT.length) / CONTOUR_STEPS.length))]));
  return files;
}
