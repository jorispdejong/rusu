import { contourLines, terraces } from '#logo/draw/contours.ts';
import { hardEdged, hex } from '#logo/draw/colour.ts';
import type { Files } from '#logo/draw/files.ts';
import { flat } from '#logo/draw/flat.ts';
import { lines } from '#logo/draw/lines.ts';
import { join, svg, within } from '#logo/draw/part.ts';
import { shaded } from '#logo/draw/shaded.ts';

import { INK, PAPER, home } from './looks.ts';

const CUT_GREYS = ['#0b0b0c', '#3a3a3c', '#77746f', '#b3afa8', '#e4e0d9'];
const CUT_DUSK = ['#1b1035', '#5a1d6b', '#c2355a', '#f08a3c', '#ffd98a'];
const ECHO_INKS = ['#d6d1ca', '#8f8c88', INK];

export function lineFiles(): Files {
  return {
    'l-thin.svg': svg(lines(home, INK, 0.012)),
    'l-heavy.svg': svg(lines(home, INK, 0.075)),
    'l-wire.svg': svg(lines(home, INK, 0.012, { set: 'whole' })),
    'l-dash.svg': svg(lines(home, INK, 0.03, { dash: '0.001 0.07' })),
    'l-cells.svg': svg(lines(home, INK, 0.02, { set: 'lobes' })),
    'l-contour.svg': svg(contourLines(home, () => INK, 0.012)),
    'l-contour-dark.svg': svg(contourLines(home, i => hex(186 - i * 6, 60, 30 + i * 9), 0.014), { bg: '#061014' }),
    'l-terrace.svg': svg(terraces(home, i => hex(30, 6, 90 - i * 12))),
    'l-cut.svg': svg(shaded(home, 'a', { tone: hardEdged(CUT_GREYS), glowStrength: 0 })),
    'l-cut-colour.svg': svg(shaded(home, 'a', { tone: hardEdged(CUT_DUSK), glowStrength: 0, bridge: ['#fbe9c8', '#f6dcae'] })),
    'l-mono.svg': svg(flat(home, '#1c1c1d')),
    'l-stencil.svg': svg(flat(home, INK, 0.09, PAPER)),
    'l-echo.svg': svg(join([1.5, 1.25, 1].map((s, i) => within(lines(home, ECHO_INKS[i], 0.016 / s), `scale(${s}) rotate(${(2 - i) * -9})`))), { view: 1.9 }),
  };
}
