import { implicit } from '#logo/geometry/ellipse.ts';
import type { Ellipse } from '#logo/geometry/ellipse.ts';
import { crossings, midpoint, splitArcs } from '#logo/geometry/arcs.ts';
import type { Arc } from '#logo/geometry/arcs.ts';

type Stretch = 'hole' | 'open' | 'hidden';

export function visibleArc(loops: Ellipse[], k: number, cover: Ellipse, trim: number): Arc {
  const e = loops[k];
  const others = loops.filter((_, j) => j !== k);
  const pieces = splitArcs(e, others.flatMap(o => crossings(e, o)));
  const state: Stretch[] = pieces.map(piece => {
    const m = midpoint(piece);
    if (others.every(o => implicit(o, m) < 0)) return 'hole';
    return implicit(cover, m) > 0 ? 'open' : 'hidden';
  });
  const n = pieces.length;
  const first = state.findIndex((v, i) => v !== 'hidden' && state[(i + n - 1) % n] === 'hidden');
  const run: number[] = [];
  for (let i = 0; i < n && state[(first + i) % n] !== 'hidden'; i++) run.push((first + i) % n);
  const start = pieces[run[0]].t0;
  let end = start;
  run.forEach(i => {
    end += pieces[i].t1 - pieces[i].t0;
  });
  const isHoleFirst = state[run[0]] === 'hole';
  return { e, t0: start + (isHoleFirst ? 0 : trim), t1: end - (isHoleFirst ? trim : 0) };
}
