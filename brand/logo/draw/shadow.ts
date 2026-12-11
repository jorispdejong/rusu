import { raw } from './part.ts';
import type { Part } from './part.ts';

export function shadow(y: number, rx: number, ry: number, colour: string, opacity: number): Part {
  return raw(`<ellipse cx="0" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#sh)"/>`, `<radialGradient id="sh" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${colour}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${colour}" stop-opacity="0"/></radialGradient>`);
}

export const lyingFlat = (squash: number): string => `scale(1 ${squash}) rotate(45)`;
