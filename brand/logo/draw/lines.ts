import type { Mark } from '#logo/mark/build.ts';

import type { Part } from './part.ts';
import { placed } from './place.ts';
import type { Place } from './place.ts';

export type LineSet = 'arcs' | 'lobes' | 'whole';

export type LineStyle = { set?: LineSet; dash?: string; place?: Place };

export function lines(mark: Mark, ink: string, width: number, style: LineStyle = {}): Part {
  const set = mark[style.set || 'arcs'];
  const place = style.place || ((): string => '');
  const dash = style.dash ? ` stroke-dasharray="${style.dash}"` : '';
  const body = set.map((d, k) => placed(`<path d="${d}" fill="none" stroke="${ink}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${dash}/>`, place(k, mark))).join('');
  return { defs: '', body };
}
