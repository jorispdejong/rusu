import type { Tone } from '#logo/draw/colour.ts';
import type { Look } from '#logo/draw/shaded.ts';

export const INK = '#0E1B4D';
export const PAPER = '#F5F8FB';
export const ACCENT = '#FF6B4A';
export const DARK = '#0E1B4D';

export const COLOURS: [string, string][] = [
  ['ink', INK],
  ['paper', PAPER],
  ['blue', '#2452E0'],
  ['cyan', '#22C3D6'],
  ['mint', '#B8F5DD'],
  ['coral', ACCENT],
];

export const SEA: Tone = [[0, '#0E1B4D'], [0.3, '#2452E0'], [0.65, '#22C3D6'], [1, '#D6FBEC']];

export const CUT = ['#0E1B4D', '#2452E0', '#22C3D6', '#8FE6D9', '#D6FBEC'];

export const RING_INKS = ['#0E1B4D', '#2452E0', '#22C3D6', '#FF6B4A', '#2F9FC4', '#7A6FF0', '#E8618C'];

export const LIGHT: Look = { tone: SEA, glow: '#ffffff', glowStrength: 0.3, bridge: ['#E3F6F4', '#D3EFEF'] };

export const ON_DARK: Look = { tone: SEA, glow: '#ffffff', glowStrength: 0.25, bridge: ['#16286a', '#0E1B4D'] };
