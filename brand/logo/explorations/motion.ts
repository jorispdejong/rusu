import { r4 } from '#logo/geometry/format.ts';
import { GREY } from '#logo/draw/colour.ts';
import type { Tone } from '#logo/draw/colour.ts';
import type { Files } from '#logo/draw/files.ts';
import { assembling, drawingOn } from '#logo/draw/figures.ts';
import { strip, within } from '#logo/draw/part.ts';
import { shaded } from '#logo/draw/shaded.ts';
import { build } from '#logo/mark/build.ts';
import { HOME } from '#logo/mark/settings.ts';

import { INK, home } from './looks.ts';

const RESTING: Tone = [[0, '#cfcac2'], [1, '#f1eee8']];

export function motionFiles(): Files {
  return {
    'm-assemble.svg': strip(assembling(home, {}), 3.3, 1.75),
    'm-spinner.svg': strip([0, 1, 2, 3].map(i => shaded(home, 'q' + i, { tone: k => (k === i ? GREY : RESTING), glowStrength: 0, bridge: ['#f3f0ea', '#eeebe5'] })), 2.9, 1.4),
    'm-draw.svg': strip(drawingOn(home, INK), 2.9, 1.4),
    'm-breathe.svg': strip([0.22, 0.28, 0.337, 0.4, 0.46].map((offset, i) => shaded(build({ ...HOME, offset }), 'b' + i)), 2.9, 1.4),
    'm-turn.svg': strip([0, 0.2, 0.4, 0.6, 0.8, 1].map((t, i) => within(shaded(home, 'u' + i), `scale(${r4(Math.max(0.08, Math.abs(Math.cos(t * Math.PI))))} 1)`)), 2.9, 1.4),
    'm-twist.svg': strip([-30, -10, 15, 40, 65].map((twist, i) => shaded(build({ ...HOME, twist }), 'w' + i)), 2.9, 1.4),
  };
}
