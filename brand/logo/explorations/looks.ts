import { hex, ramp } from '#logo/draw/colour.ts';
import type { Look } from '#logo/draw/shaded.ts';
import { build } from '#logo/mark/build.ts';
import { HOME } from '#logo/mark/settings.ts';

export const INK = '#0b0b0c';
export const PAPER = '#f7f4ef';
export const LIGHT = '#f4f1ea';
export const EMBER = 16;

export const home = build(HOME);

export const hue = (h: number, s: number): Look => ({ tone: ramp(h, s), glow: hex(h, s * 0.4, 95), bridge: [hex(h, s * 0.35, 93), hex(h, s * 0.35, 89)] });

export const NIGHT: Look = { tone: [[0, '#050506'], [0.3, '#2a2a2c'], [0.65, '#8c8983'], [1, '#f4f1ea']], glow: '#ffffff', glowStrength: 0.25, bridge: ['#1c1c1e', '#141415'] };

export const SOFT_BRIDGE: [string, string] = ['#f1eee8', '#e9e5df'];
