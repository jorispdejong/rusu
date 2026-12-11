import { readFileSync } from 'node:fs';

import { quarterTurns } from '#logo/geometry/ellipse.ts';
import type { Ellipse, Point } from '#logo/geometry/ellipse.ts';
import { degrees, r4 } from '#logo/geometry/format.ts';
import { bridges } from '#logo/mark/bridges.ts';
import type { Mark } from '#logo/mark/build.ts';

import { frame } from './frame.ts';

type RingStop = [number, string, number];

type Sweep = { kind: 'sweep'; from: Point; to: Point; stops: ([number, string] | RingStop)[] };

type Over = { kind: 'over'; reach: number; stops: RingStop[] };

export type LayeredStyle = { bridge: { reach: number; stops: RingStop[] }; layers: (Sweep | Over)[] };

export const SHADING = JSON.parse(readFileSync(new URL('./shading.json', import.meta.url), 'utf8')) as Record<string, LayeredStyle>;

const CENTRE: Ellipse = { c: [0, 0], rx: 1, ry: 1, rot: 0 };

function ring(id: string, e: Ellipse, reach: number, stops: RingStop[]): string {
  const body = stops.map(s => `<stop offset="${r4(s[0] / reach)}" stop-color="${s[1]}" stop-opacity="${s[2]}"/>`).join('');
  return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${reach}" gradientTransform="translate(${r4(e.c[0])} ${r4(e.c[1])}) rotate(${r4(degrees(e.rot))}) scale(${r4(e.rx)} ${r4(e.ry)})">${body}</radialGradient>`;
}

function sweep(id: string, k: number, layer: Sweep): string {
  const a = quarterTurns(layer.from, k), b = quarterTurns(layer.to, k);
  const body = layer.stops.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2] === undefined ? 1 : s[2]}"/>`).join('');
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${r4(a[0])}" y1="${r4(a[1])}" x2="${r4(b[0])}" y2="${r4(b[1])}">${body}</linearGradient>`;
}

export function layeredShaded(mark: Mark, style: LayeredStyle, id: string): string {
  let defs = '', body = '';
  mark.loops.forEach((_, k) => {
    style.layers.forEach((layer, i) => {
      const name = `${id}${k}_${i}`;
      defs += layer.kind === 'sweep' ? sweep(name, k, layer) : ring(name, mark.cover(k), layer.reach, layer.stops);
      body += `<path d="${mark.lobes[k]}" fill="url(#${name})"/>`;
    });
  });
  defs += ring(id + 'br', CENTRE, style.bridge.reach, style.bridge.stops);
  const under = bridges(mark.loops).map(d => `<path d="${d}" fill="url(#${id}br)"/>`).join('');
  return frame(`<defs>${defs}</defs>${under}${body}`);
}
