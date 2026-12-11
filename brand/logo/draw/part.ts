import { r4 } from '#logo/geometry/format.ts';
import { SETTINGS } from '#logo/mark/settings.ts';

export type Part = { defs: string; body: string };

export type Frame = { view?: number; w?: number; h?: number; vx?: number; cx?: number; cy?: number; bg?: string };

const SIDE = 400;

export function within(part: Part, transform: string): Part {
  return { defs: part.defs, body: `<g transform="${transform}">${part.body}</g>` };
}

export function join(parts: Part[]): Part {
  return { defs: parts.map(q => q.defs).join(''), body: parts.map(q => q.body).join('') };
}

export function raw(body: string, defs = ''): Part {
  return { defs, body };
}

export function svg(part: Part, frame: Frame = {}): string {
  const v = frame.view || SETTINGS.view, w = frame.w || SIDE, h = frame.h || SIDE;
  const vx = frame.vx === undefined ? v * (w / h) : frame.vx;
  const cx = frame.cx || 0, cy = frame.cy || 0;
  const bg = frame.bg ? `<rect x="${r4(cx - vx)}" y="${r4(cy - v)}" width="${r4(2 * vx)}" height="${r4(2 * v)}" fill="${frame.bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${r4(cx - vx)} ${r4(cy - v)} ${r4(2 * vx)} ${r4(2 * v)}"><defs>${part.defs}</defs>${bg}${part.body}</svg>`;
}

export function strip(frames: Part[], step: number, view: number, h = 260): string {
  return svg(join(frames.map((f, i) => within(f, `translate(${r4((i - (frames.length - 1) / 2) * step)} 0)`))), { w: Math.round((h * frames.length * step) / (2 * view)), h, view });
}

export function grid(cols: number, rows: number, step: number, cell: (x: number, y: number) => Part): Part {
  const out: Part[] = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) out.push(within(cell(x, y), `translate(${r4((x - (cols - 1) / 2) * step)} ${r4((y - (rows - 1) / 2) * step)})`));
  return join(out);
}
