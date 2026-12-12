import { pointAt, tangentAt } from './ellipse.ts';
import type { Point } from './ellipse.ts';
import { pt } from './format.ts';
import type { Arc } from './arcs.ts';

type Cubic = [Point, Point, Point, Point];

const PEN_GAP = 1e-6;
const QUARTER_SLACK = 1e-9;

function arcToCubics(arc: Arc): Cubic[] {
  const span = arc.t1 - arc.t0;
  const n = Math.max(1, Math.ceil(Math.abs(span) / (Math.PI / 2) - QUARTER_SLACK));
  const step = span / n, k = (4 / 3) * Math.tan(step / 4);
  const out: Cubic[] = [];
  for (let i = 0; i < n; i++) {
    const a = arc.t0 + i * step, b = a + step;
    const p0 = pointAt(arc.e, a), p3 = pointAt(arc.e, b);
    const d0 = tangentAt(arc.e, a), d3 = tangentAt(arc.e, b);
    out.push([p0, [p0[0] + k * d0[0], p0[1] + k * d0[1]], [p3[0] - k * d3[0], p3[1] - k * d3[1]], p3]);
  }
  return out;
}

export function loopsToPath(loops: Arc[][]): string {
  return loops.map(loop => {
    let d = '';
    let pen: Point | null = null;
    loop.forEach(arc => {
      arcToCubics(arc).forEach(seg => {
        if (!pen) d += 'M' + pt(seg[0]);
        else if (Math.hypot(pen[0] - seg[0][0], pen[1] - seg[0][1]) > PEN_GAP) d += 'L' + pt(seg[0]);
        d += 'C' + pt(seg[1]) + ' ' + pt(seg[2]) + ' ' + pt(seg[3]);
        pen = seg[3];
      });
    });
    return d + 'Z';
  }).join('');
}

export function openPath(arc: Arc): string {
  let d = '';
  arcToCubics(arc).forEach((s, i) => {
    if (i === 0) d += 'M' + pt(s[0]);
    d += 'C' + pt(s[1]) + ' ' + pt(s[2]) + ' ' + pt(s[3]);
  });
  return d;
}
