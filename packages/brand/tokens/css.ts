import { COLOURS, DARK_COLOURS, GRADIENTS, TEXT_SIZES, TYPEFACES } from './tokens.ts';
import type { Colour, Stop, TextSize } from './tokens.ts';

const GRADIENT_SPACE = 'in oklab';
const GRADIENT_DIRECTION = '90deg';
const DARK_SELECTOR = ":root[data-theme='dark']";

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

function darkColours(): string[] {
  return Object.entries(DARK_COLOURS).map(([name, value]) => {
    if (!isColour(name)) throw new Error(`the dark theme names an unknown colour ${name}`);
    return `  --color-${name}: ${value};`;
  });
}

function quoted(family: string): string {
  return `"${family}"`;
}

function textSize(name: string, { size, line, tracking }: TextSize): string[] {
  const declarations = [`  --text-${name}: ${size}px;`, `  --text-${name}--line-height: calc(${line} / ${size});`];
  if (tracking !== undefined) declarations.push(`  --text-${name}--letter-spacing: ${tracking}em;`);
  return declarations;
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
  const textSizes = Object.entries(TEXT_SIZES).flatMap(([name, textStyle]) => textSize(name, textStyle));
  return [
    ':root {',
    ...colours,
    ...gradients,
    ...typefaces,
    ...textSizes,
    '}',
    `${DARK_SELECTOR} {`,
    ...darkColours(),
    '}',
    '',
  ].join('\n');
}
