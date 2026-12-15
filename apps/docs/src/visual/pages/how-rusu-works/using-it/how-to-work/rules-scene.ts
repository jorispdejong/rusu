import type { Leg } from '@/figure/agent/route';
import type { PoolColour } from '@/figure/drawings/pool';
import type { Point } from '@/figure/look/point';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

export type RulesScene = {
  width: number;
  height: number;
  work: { group: Box; chip: Point; task: Point };
  outline: Box;
  manual: { x: number; y: number; width: number };
  conventions: { x: number; width: number };
  reader: { from: Point; work: Leg; manual: Leg; moment: Leg; convention: Leg; exit: Point };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: RulesScene = {
  width: 940,
  height: 310,
  work: { group: { x: 36, y: 56, width: 192, height: 44 }, chip: { x: 128, y: 63 }, task: { x: 132, y: 128 } },
  outline: { x: 290, y: 36, width: 614, height: 250 },
  manual: { x: 346, y: 58, width: 250 },
  conventions: { x: 680, width: 140 },
  reader: {
    from: { x: -30, y: 78 },
    work: { to: { x: 252, y: 78 }, tag: 'above' },
    manual: { to: { x: 318, y: 83 }, tag: 'above' },
    moment: { to: { x: 318, y: 137.5 }, tag: 'above' },
    convention: { to: { x: 834, y: 137.5 }, via: { x: 600, y: 137.5 }, tag: 'above' },
    exit: { x: 970, y: 137.5 },
  },
  pools: [
    { at: { x: 600, y: 170 }, r: 280, colour: 'cyan' },
    { at: { x: 140, y: 90 }, r: 170, colour: 'mint' },
  ],
};

const TALL: RulesScene = {
  width: 360,
  height: 410,
  work: { group: { x: 20, y: 30, width: 192, height: 44 }, chip: { x: 112, y: 37 }, task: { x: 116, y: 102 } },
  outline: { x: 6, y: 130, width: 348, height: 260 },
  manual: { x: 34, y: 154, width: 182 },
  conventions: { x: 234, width: 110 },
  reader: {
    from: { x: -30, y: 52 },
    work: { to: { x: 236, y: 52 }, tag: 'right' },
    manual: { to: { x: 20, y: 179 }, tag: 'above' },
    moment: { to: { x: 20, y: 233.5 }, tag: 'below' },
    convention: { to: { x: 289, y: 196 }, via: { x: 160, y: 196 }, tag: 'right' },
    exit: { x: 390, y: 196 },
  },
  pools: [
    { at: { x: 180, y: 260 }, r: 260, colour: 'cyan' },
    { at: { x: 116, y: 60 }, r: 150, colour: 'mint' },
  ],
};

export const RULES_SCENES = { wide: WIDE, tall: TALL } as const;
