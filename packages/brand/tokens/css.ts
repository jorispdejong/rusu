import { COLOURS, GRADIENTS, TYPEFACES } from './tokens.ts';
import type { Colour, Stop } from './tokens.ts';

const GRADIENT_SPACE = 'in oklab';
const GRADIENT_DIRECTION = '90deg';

function isColour(name: string): name is Colour {
  return Object.hasOwn(COLOURS, name);
}

function checkStops(name: string, stops: Stop[]): void {
  if (stops.length < 2) throw new Error(`gradient ${name} needs at least two stops`);
  stops.forEach((stop, i) => {
    if (!isColour(stop.colour)) throw new Error(`gradient ${name} names an unknown colour ${stop.colour}`);
    if (stop.at < 0 || stop.at > 100) throw new Error(`gradient ${name} has a stop outside 0 to 100`);
    if (i > 0 && stop.at < stops[i - 1].at) throw new Error(`gradient ${name} has stops out of order`);
  });
}

function quoted(family: string): string {
  return `"${family}"`;
}

export function css(): string {
  const colours = Object.entries(COLOURS).map(([name, value]) => `  --color-${name}: ${value};`);
  const gradients = Object.entries(GRADIENTS).flatMap(([name, stops]) => {
    checkStops(name, stops);
    const list = stops.map(stop => `var(--color-${stop.colour}) ${stop.at}%`).join(', ');
    return [
      `  --gradient-${name}-stops: ${list};`,
      `  --gradient-${name}: linear-gradient(${GRADIENT_SPACE} ${GRADIENT_DIRECTION}, var(--gradient-${name}-stops));`,
    ];
  });
  const typefaces = Object.entries(TYPEFACES).map(([role, face]) => `  --font-${role}: ${quoted(face.family)}, ${face.fallback};`);
  return [':root {', ...colours, ...gradients, ...typefaces, '}', ''].join('\n');
}
