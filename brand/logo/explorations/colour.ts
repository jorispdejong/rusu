import { GREY, hex, ramp } from '#logo/draw/colour.ts';
import type { Files } from '#logo/draw/files.ts';
import { svg } from '#logo/draw/part.ts';
import { shaded } from '#logo/draw/shaded.ts';

import { EMBER, INK, NIGHT, SOFT_BRIDGE, home, hue } from './looks.ts';

const HUES = { moss: [150, 30], cobalt: [222, 62], ember: [EMBER, 78], plum: [292, 34], gold: [42, 70], teal: [186, 55] };
const ONE_PER_LOOP = [16, 42, 150, 222];

export function colourFiles(): Files {
  const files: Files = { 'c-ink.svg': svg(shaded(home, 'a')) };
  Object.entries(HUES).forEach(([name, [h, s]]) => {
    files[`c-${name}.svg`] = svg(shaded(home, 'a', hue(h, s)));
  });
  files['c-night.svg'] = svg(shaded(home, 'a', NIGHT), { bg: INK });
  files['c-neon.svg'] = svg(shaded(home, 'a', { tone: [[0, '#06121a'], [0.35, '#0d4a5c'], [0.7, '#24c3c9'], [1, '#d6fff6']], glow: '#d6fff6', glowStrength: 0.3, bridge: ['#0b2530', '#081a22'] }), { bg: '#050a0e' });
  files['c-four.svg'] = svg(shaded(home, 'a', { tone: k => ramp(ONE_PER_LOOP[k], 70), glow: k => hex(ONE_PER_LOOP[k], 30, 95), bridge: SOFT_BRIDGE }));
  files['c-spectrum.svg'] = svg(shaded(home, 'a', { tone: k => [[0, hex(k * 90 + 240, 45, 20)], [0.5, hex(k * 90 + 205, 50, 50)], [1, hex(k * 90 + 170, 55, 84)]], glow: '#ffffff', glowStrength: 0.2, bridge: SOFT_BRIDGE }));
  files['c-two.svg'] = svg(shaded(home, 'a', { tone: k => (k % 2 ? ramp(EMBER, 78) : GREY), bridge: SOFT_BRIDGE }));
  files['c-sunset.svg'] = svg(shaded(home, 'a', { tone: [[0, '#2a0f3d'], [0.3, '#8a1f5c'], [0.6, '#e8552d'], [1, '#ffd98a']], glow: '#fff3cf', glowStrength: 0.3, bridge: ['#fbe9c8', '#f6dcae'] }));
  files['c-ghost.svg'] = svg(shaded(home, 'a', { tone: [[0, '#cfcac2'], [0.5, '#e6e2db'], [1, '#f7f4ef']], glow: '#ffffff', glowStrength: 0.5, bridge: ['#f3f0ea', '#eeebe5'] }));
  files['c-ink-reverse.svg'] = svg(shaded(home, 'a', { tone: [[0, '#ebe7e1'], [0.3, '#bcb8b1'], [0.6, '#5f5d5a'], [1, '#111112']], glow: '#000000', glowStrength: 0.25, bridge: ['#2a2a2c', '#1c1c1e'] }), { bg: '#e9e5df' });
  return files;
}
