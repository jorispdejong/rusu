import { quarterTurns } from '#logo/geometry/ellipse.ts';
import { r4 } from '#logo/geometry/format.ts';
import { SETTINGS } from '#logo/mark/settings.ts';
import type { GradientLine } from '#logo/mark/settings.ts';

export type RibbonTones = { band: string[]; mouth: string[] };

export const RIBBON_TONES = {
  grey: { band: ['#f4f1ea', '#e4e0d9', '#b9b5ae'], mouth: ['#0b0b0c', '#5f5f62', '#c8c4bd'] },
  onDark: { band: ['#f4f1ea', '#d9d5ce', '#9c9892'], mouth: ['#1a1a1b', '#6a6a6c', '#d2cec7'] },
  green: { band: ['#eef3ef', '#d3e0d8', '#a9c0b3'], mouth: ['#4f6f62', '#86a597', '#c9d9d0'] },
} satisfies Record<string, RibbonTones>;

function gradients(id: string, line: GradientLine, colours: string[]): string {
  let defs = '';
  for (let k = 0; k < 4; k++) {
    const a = quarterTurns(line.from, k), b = quarterTurns(line.to, k);
    defs += `<linearGradient id="${id}${k}" gradientUnits="userSpaceOnUse" x1="${r4(a[0])}" y1="${r4(a[1])}" x2="${r4(b[0])}" y2="${r4(b[1])}">${colours.map((c, i) => `<stop offset="${line.at[i]}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  }
  return defs;
}

export function ribbonShaded(lobes: string[], mouths: string[], tones: RibbonTones, id: string): string {
  const defs = `<defs>${gradients(id + 'b', SETTINGS.shade.band, tones.band)}${gradients(id + 'm', SETTINGS.shade.mouth, tones.mouth)}</defs>`;
  return defs + lobes.map((d, k) => `<path d="${d}" fill="url(#${id}b${k})"/><path d="${mouths[k]}" fill="url(#${id}m${k})"/>`).join('');
}
