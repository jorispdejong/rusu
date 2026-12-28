import type { Route } from '@/figure/agent/route';
import type { Point } from '@/figure/look/point';

import {
  CHANGED,
  EDITED,
  type Layout,
  RESTAMPED,
  TALL_BASE,
  WIDE_BASE,
  beside,
  overBead,
  underPlanLine,
} from './scene';

export type ChangeScene = Layout & { keeper: Route; editor: Route; note: Point };

const keeperOf = (layout: Layout, from: Point, exit: Point): Route => ({
  from,
  legs: [
    { to: beside(layout.codeLine), tag: 'below' },
    { to: overBead(layout, CHANGED), tag: 'right' },
    { to: underPlanLine(layout), tag: 'below' },
    { to: beside(layout.codeLine, 22), tag: 'below' },
    { to: underPlanLine(layout, -24), tag: 'below' },
    { to: overBead(layout, RESTAMPED), tag: 'right' },
  ],
  exit,
});

export const WIDE: ChangeScene = {
  ...WIDE_BASE,
  keeper: keeperOf(WIDE_BASE, { x: -40, y: 300 }, { x: 980, y: 390 }),
  note: { x: 790, y: 56 },
  editor: {
    from: { x: 980, y: 60 },
    legs: [
      { to: { x: 752, y: 110 }, tag: 'right' },
      { to: overBead(WIDE_BASE, EDITED), tag: 'right', via: { x: 400, y: 280 } },
    ],
    exit: { x: 980, y: 390 },
  },
};

export const TALL: ChangeScene = {
  ...TALL_BASE,
  keeper: keeperOf(TALL_BASE, { x: 400, y: 171 }, { x: 400, y: 700 }),
  note: { x: 180, y: 582 },
  editor: {
    from: { x: 400, y: 335 },
    legs: [
      { to: { x: 265, y: 335 }, tag: 'right' },
      { to: overBead(TALL_BASE, EDITED), tag: 'right', via: { x: 380, y: 520 } },
    ],
    exit: { x: 400, y: 700 },
  },
};
