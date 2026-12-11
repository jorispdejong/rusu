import type { Tone } from '#logo/draw/colour.ts';
import type { Look } from '#logo/draw/shaded.ts';
import { COLOURS as BRAND } from '#tokens/tokens.ts';

export const INK = BRAND.ink;
export const PAPER = BRAND.ground;
export const ACCENT = BRAND.coral;
export const DARK = BRAND.ink;

export const COLOURS: [string, string][] = [
  ['ink', INK],
  ['paper', PAPER],
  ['blue', BRAND.blue],
  ['cyan', BRAND.cyan],
  ['mint', BRAND.mint],
  ['coral', ACCENT],
];

export const SEA: Tone = [[0, INK], [0.3, BRAND.blue], [0.65, BRAND.cyan], [1, '#D6FBEC']];

export const CUT = [INK, BRAND.blue, BRAND.cyan, '#8FE6D9', '#D6FBEC'];

export const RING_INKS = [INK, BRAND.blue, BRAND.cyan, ACCENT, '#2F9FC4', '#7A6FF0', '#E8618C'];

export const LIGHT: Look = { tone: SEA, glow: '#ffffff', glowStrength: 0.3, bridge: ['#E3F6F4', '#D3EFEF'] };

export const ON_DARK: Look = { tone: SEA, glow: '#ffffff', glowStrength: 0.25, bridge: ['#16286a', INK] };
