import { implicit } from './ellipse.ts';
import type { Ellipse } from './ellipse.ts';
import { chain, crossings, midpoint, splitArcs } from './arcs.ts';
import type { Arc } from './arcs.ts';

export function difference(minuend: Ellipse, subtrahends: Ellipse[]): Arc[][] {
  const kept: Arc[] = [];
  const own = splitArcs(minuend, subtrahends.flatMap(s => crossings(minuend, s)));
  for (const arc of own) {
    if (subtrahends.every(s => implicit(s, midpoint(arc)) > 0)) kept.push(arc);
  }
  subtrahends.forEach((s, i) => {
    const others = subtrahends.filter((_, j) => j !== i);
    const cuts = crossings(s, minuend).concat(others.flatMap(o => crossings(s, o)));
    for (const arc of splitArcs(s, cuts)) {
      const m = midpoint(arc);
      if (implicit(minuend, m) < 0 && others.every(o => implicit(o, m) > 0)) kept.push({ e: s, t0: arc.t1, t1: arc.t0 });
    }
  });
  return chain(kept);
}

export function intersection(ellipses: Ellipse[]): Arc[][] {
  const kept: Arc[] = [];
  ellipses.forEach((e, i) => {
    const others = ellipses.filter((_, j) => j !== i);
    for (const arc of splitArcs(e, others.flatMap(o => crossings(e, o)))) {
      if (others.every(o => implicit(o, midpoint(arc)) < 0)) kept.push(arc);
    }
  });
  return chain(kept);
}
