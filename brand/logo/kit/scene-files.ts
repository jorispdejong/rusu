import { r4 } from '#logo/geometry/format.ts';
import type { Files } from '#logo/draw/files.ts';
import { assembling, chain, nest, orbit, spiral } from '#logo/draw/figures.ts';
import { flat } from '#logo/draw/flat.ts';
import { lines } from '#logo/draw/lines.ts';
import { grid, join, strip, svg, within } from '#logo/draw/part.ts';
import { outward } from '#logo/draw/place.ts';
import { lyingFlat, shadow } from '#logo/draw/shadow.ts';
import { shaded } from '#logo/draw/shaded.ts';
import type { Look } from '#logo/draw/shaded.ts';

import { home } from './mark-files.ts';
import { ACCENT, COLOURS, DARK, INK, LIGHT, ON_DARK, PAPER } from './palette.ts';

const SHADOW = '#000000';
const SHADOW_OPACITY = 0.22;
const ground = (y: number, rx: number, ry: number) => shadow(y, rx, ry, SHADOW, SHADOW_OPACITY);
const stack = (look: Look) => [0, 1, 2, 3, 4].map(i => within(shaded(home, 's' + i, look), `translate(0 ${r4(0.6 - i * 0.3)}) ` + lyingFlat(0.42) + ' scale(0.8)'));
const lineField = (cols: number, ink: string) => grid(cols, 5, 1.36, () => lines(home, ink, 0.02));

function cropFiles(): Files {
  return {
    'crop-tall.svg': svg(within(shaded(home, 'a', LIGHT), 'translate(-0.7 0.9) rotate(-20) scale(2.3)'), { bg: PAPER, w: 600, h: 800, view: 1.6 }),
    'crop-tall-dark.svg': svg(within(shaded(home, 'a', ON_DARK), 'translate(0.75 0.5) rotate(12) scale(1.9)'), { bg: DARK, w: 600, h: 800, view: 1.6 }),
    'crop-wide.svg': svg(within(shaded(home, 'a', LIGHT), 'translate(1.5 0.55) rotate(-14) scale(2.1)'), { bg: PAPER, w: 1600, h: 800, view: 1.3 }),
    'crop-wide-dark.svg': svg(within(shaded(home, 'a', ON_DARK), 'translate(1.5 0.55) rotate(-14) scale(2.1)'), { bg: DARK, w: 1600, h: 800, view: 1.3 }),
    'crop-square.svg': svg(within(shaded(home, 'a', LIGHT), 'translate(0.5 0.6) rotate(10) scale(2)'), { bg: PAPER, view: 1.2 }),
    'crop-square-dark.svg': svg(within(shaded(home, 'a', ON_DARK), 'translate(0.5 0.6) rotate(10) scale(2)'), { bg: DARK, view: 1.2 }),
  };
}

function fieldFiles(): Files {
  const files: Files = {
    'field-lines-dark.svg': svg(lineField(5, PAPER), { view: 2.9, bg: DARK }),
    'field-lines-light.svg': svg(lineField(5, INK), { view: 2.9, bg: PAPER }),
    'field-lines-accent.svg': svg(lineField(5, PAPER), { view: 2.9, bg: ACCENT }),
    'field-grid.svg': svg(grid(4, 4, 1.9, () => flat(home, INK, 0.05, PAPER)), { view: 3.9, bg: PAPER }),
    'field-checker.svg': svg(grid(4, 4, 1.72, (x, y) => within(flat(home, (x + y) % 2 ? ACCENT : INK, 0.05, PAPER), `rotate(${(x + y) % 2 ? 45 : 0})`)), { view: 3.5, bg: PAPER }),
  };
  COLOURS.filter(([n]) => n !== 'paper' && n !== 'ink').forEach(([n, col]) => {
    files[`field-lines-on-${n}.svg`] = svg(lineField(5, PAPER), { view: 2.9, bg: col });
    files[`field-wide-on-${n}.svg`] = svg(lineField(12, PAPER), { w: 1600, h: 660, view: 3.3, bg: col });
    files[`field-lines-${n}.svg`] = svg(lineField(5, col), { view: 2.9 });
    files[`field-wide-${n}.svg`] = svg(lineField(12, col), { w: 1600, h: 660, view: 3.3 });
    files[`field-grid-${n}.svg`] = svg(grid(4, 4, 1.9, () => flat(home, col, 0.05, PAPER)), { view: 3.9 });
  });
  files['field-woven.svg'] = svg(grid(3, 3, 1.62, (x, y) => within(shaded(home, 'g' + x + y, { ...LIGHT, bridge: null }), `rotate(${(x + y) % 2 ? 45 : 0}) scale(0.98)`)), { view: 2.6 });
  files['field-wide-dark.svg'] = svg(lineField(12, PAPER), { w: 1600, h: 660, view: 3.3, bg: DARK });
  files['field-wide-light.svg'] = svg(lineField(12, INK), { w: 1600, h: 660, view: 3.3, bg: PAPER });
  return files;
}

function angleFiles(): Files {
  return {
    'lying.svg': svg(join([ground(0.28, 1.15, 0.42), within(shaded(home, 'a', LIGHT), 'translate(0 -0.05) ' + lyingFlat(0.42))])),
    'edge.svg': svg(join([ground(0.2, 1.2, 0.2), within(shaded(home, 'a', LIGHT), lyingFlat(0.16))])),
    'leaning.svg': svg(within(shaded(home, 'a', LIGHT), 'matrix(0.866 0.5 0 1 0 0) scale(0.9)')),
    'stack.svg': svg(join([ground(0.95, 1.0, 0.32), ...stack(LIGHT)]), { view: 1.5 }),
    'lying-on-dark.svg': svg(within(shaded(home, 'a', ON_DARK), 'translate(0 -0.05) ' + lyingFlat(0.42))),
    'stack-on-dark.svg': svg(join(stack(ON_DARK)), { view: 1.5 }),
  };
}

function apartFiles(): Files {
  return {
    'apart.svg': svg(shaded(home, 'a', LIGHT, { place: outward(0.22) }), { view: 1.5 }),
    'far-apart.svg': svg(shaded(home, 'a', LIGHT, { place: outward(0.45) }), { view: 1.73 }),
    'one-lobe.svg': svg(shaded(home, 'a', { ...LIGHT, bridge: null }, { only: [0] }), { view: 0.75, cx: 0.05, cy: -0.45 }),
    'row.svg': svg(shaded(home, 'a', LIGHT, { place: k => `translate(${r4(-2.1 + k * 1.4)} 0.42) rotate(${-90 * k})` }), { w: 1000, h: 400, view: 1.05, vx: 2.9 }),
    'four-loops.svg': svg(join([lines(home, INK, 0.02, { set: 'whole', place: outward(0.5) }), shaded(home, 'a', LIGHT, { place: outward(0.5) })]), { view: 1.75 }),
    'assemble.svg': strip(assembling(home, LIGHT), 3.3, 1.75),
    'assemble-on-dark.svg': strip(assembling(home, ON_DARK), 3.3, 1.75),
  };
}

function recursionFiles(): Files {
  return {
    'nest.svg': svg(nest(home, 4, 'n', () => LIGHT)),
    'nest-on-dark.svg': svg(nest(home, 4, 'n', () => ON_DARK)),
    'zoom.svg': svg(nest(home, 5, 'n', () => LIGHT), { view: 0.42 }),
    'zoom-dark.svg': svg(nest(home, 5, 'n', () => ON_DARK), { view: 0.42, bg: DARK }),
    'spiral.svg': svg(spiral(home, 9, LIGHT), { view: 1.95, cx: 0.85, cy: 0.4 }),
    'spiral-on-dark.svg': svg(spiral(home, 9, ON_DARK), { view: 1.95, cx: 0.85, cy: 0.4 }),
    'chain.svg': svg(chain(home, LIGHT), { w: 1000, h: 300, view: 1.2, vx: 4 }),
    'orbit.svg': svg(orbit(home, LIGHT), { view: 1.45 }),
  };
}

export function sceneFiles(): Files {
  return { ...cropFiles(), ...fieldFiles(), ...angleFiles(), ...apartFiles(), ...recursionFiles() };
}
