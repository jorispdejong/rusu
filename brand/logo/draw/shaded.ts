import { TAU, turn } from '#logo/geometry/ellipse.ts';
import type { Point } from '#logo/geometry/ellipse.ts';
import { degrees, r4 } from '#logo/geometry/format.ts';
import { bridges } from '#logo/mark/bridges.ts';
import type { Mark } from '#logo/mark/build.ts';

import { GREY, stops } from './colour.ts';
import type { Tone } from './colour.ts';
import type { Part } from './part.ts';
import { placed } from './place.ts';
import type { Place } from './place.ts';

export type Look = {
  tone?: Tone | ((k: number) => Tone);
  glow?: string | ((k: number) => string);
  glowStrength?: number;
  bridge?: [string, string] | null;
};

export type Layout = { place?: Place; only?: number[] };

const SWEEP_FROM: Point = [0.5, -0.3];
const SWEEP_TO: Point = [-0.52, -0.42];
const GLOW = '#f3f0ea';
const GLOW_STRENGTH = 0.4;
const BRIDGE: [string, string] = ['#efebe5', '#e6e2db'];

export function shaded(mark: Mark, id: string, look: Look = {}, layout: Layout = {}): Part {
  const n = mark.n;
  const tone = (k: number): Tone => (typeof look.tone === 'function' ? look.tone(k) : look.tone || GREY);
  const glow = (k: number): string => (typeof look.glow === 'function' ? look.glow(k) : look.glow === undefined ? GLOW : look.glow);
  const strength = look.glowStrength === undefined ? GLOW_STRENGTH : look.glowStrength;
  const place = layout.place || ((): string => '');
  const only = layout.only || mark.loops.map((_, k) => k);
  let defs = '', body = '';
  if (look.bridge !== null && !layout.place) {
    const b = look.bridge || BRIDGE;
    defs += `<radialGradient id="${id}br" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1.3"><stop offset="0.46" stop-color="${b[0]}"/><stop offset="1" stop-color="${b[1]}"/></radialGradient>`;
    body += bridges(mark.loops).map(d => `<path d="${d}" fill="url(#${id}br)"/>`).join('');
  }
  only.forEach(k => {
    const a = (k * TAU) / n;
    const from = turn(SWEEP_FROM, a), to = turn(SWEEP_TO, a);
    defs += `<linearGradient id="${id}s${k}" gradientUnits="userSpaceOnUse" x1="${r4(from[0])}" y1="${r4(from[1])}" x2="${r4(to[0])}" y2="${r4(to[1])}">${stops(tone(k))}</linearGradient>`;
    let layers = `<path d="${mark.lobes[k]}" fill="url(#${id}s${k})"/>`;
    if (glow(k) && strength > 0) {
      const e = mark.cover(k), c = glow(k);
      defs += `<radialGradient id="${id}g${k}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1.6" gradientTransform="translate(${r4(e.c[0])} ${r4(e.c[1])}) rotate(${r4(degrees(e.rot))}) scale(${r4(e.rx)} ${r4(e.ry)})">${stops([[0.625, c, strength], [0.7, c, strength * 0.6], [0.875, c, 0]])}</radialGradient>`;
      layers += `<path d="${mark.lobes[k]}" fill="url(#${id}g${k})"/>`;
    }
    body += placed(layers, place(k, mark));
  });
  return { defs, body };
}
