import { CONTOUR_STEPS } from '#logo/draw/contours.ts';
import type { Files } from '#logo/draw/files.ts';
import { flat } from '#logo/draw/flat.ts';
import { lines } from '#logo/draw/lines.ts';
import { join, raw, svg, within } from '#logo/draw/part.ts';
import type { Part } from '#logo/draw/part.ts';
import { shaded } from '#logo/draw/shaded.ts';

import { INK, LIGHT, PAPER, RING_INKS } from './palette.ts';
import { projects } from './projects.ts';
import type { Project } from './projects.ts';

const SHEET_STEP = 2.5;
const SHEET_CELL = 200;

const two = (i: number): string => String(i + 1).padStart(2, '0');

const lit = (p: Project, i: number, id: string): Part => shaded(p.mark, id + i, { ...LIGHT, bridge: null });
const line = (p: Project): Part => lines(p.mark, INK, 0.03);
const solid = (p: Project): Part => flat(p.mark, INK, 0.035, PAPER);
const rings = (p: Project): Part => raw(p.mark.loops.map((_, k) => `<path d="${p.mark.lobes[k]}" fill="${PAPER}"/>` + CONTOUR_STEPS.map(by => `<path d="${p.mark.contour(k, by)}" fill="none" stroke="${RING_INKS[k % RING_INKS.length]}" stroke-width="0.012"/>`).join('')).join(''));

function sheet(cells: Project[], cols: number, part: (p: Project, i: number) => Part): string {
  const rows = Math.ceil(cells.length / cols);
  const parts = cells.map((p, i) => within(part(p, i), `translate(${((i % cols) - (cols - 1) / 2) * SHEET_STEP} ${(Math.floor(i / cols) - (rows - 1) / 2) * SHEET_STEP}) scale(${1 / p.view})`));
  return svg(join(parts), { w: cols * SHEET_CELL, h: rows * SHEET_CELL, view: (rows * SHEET_STEP) / 2 });
}

export function projectFiles(): Files {
  const pool = projects();
  const files: Files = {};
  pool.forEach((p, i) => {
    const frame = { view: p.view };
    files[`var-${two(i)}.svg`] = svg(lit(p, i, 'v'), frame);
    files[`var-solid-${two(i)}.svg`] = svg(solid(p), frame);
    files[`var-solid-paper-${two(i)}.svg`] = svg(flat(p.mark, PAPER, 0), frame);
    files[`var-line-${two(i)}.svg`] = svg(line(p), frame);
    files[`var-rings-${two(i)}.svg`] = svg(rings(p), frame);
    files[`var-line-paper-${two(i)}.svg`] = svg(lines(p.mark, PAPER, 0.03), frame);
  });
  files['vars-grid.svg'] = sheet(pool, 5, (p, i) => lit(p, i, 'g'));
  files['vars-row.svg'] = sheet(pool.slice(0, 8), 8, (p, i) => lit(p, i, 'r'));
  files['vars-row-line.svg'] = sheet(pool.slice(8, 16), 8, line);
  files['vars-grid-line.svg'] = sheet(pool, 5, line);
  files['vars-grid-solid.svg'] = sheet(pool, 5, solid);
  return files;
}
