import type { Leg } from '@/figure/agent/route';
import { chipWidth } from '@/figure/drawings/command-chip';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { SheetSpot } from '@/figure/drawings/sheet-layout';
import type { Box, Point } from '@/figure/look/point';

export const SEARCH = 'grep "trashed file is kept"';

export type Layout = {
  width: number;
  height: number;
  uploads: SheetSpot;
  trash: SheetSpot;
  search: Point;
  homeCaps: { at: Point; anchor: 'middle' | 'start' };
  flow: (link: Box, home: Box) => Bend;
  stops: (copy: Box, home: Box) => Leg[];
  from: Point;
  exit: Point;
  exitVia: Point;
  pools: PoolSpot[];
};

export const middleOf = (box: Box): Point => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

export const WIDE: Layout = {
  width: 940,
  height: 380,
  uploads: { x: 16, y: 104, width: 400 },
  trash: { x: 524, y: 104, width: 400 },
  search: { x: 440 - chipWidth(SEARCH) / 2, y: 20 },
  homeCaps: { at: { x: 724, y: 62 }, anchor: 'middle' },
  flow: (link, home) => ({
    from: { x: link.x + link.width + 8, y: middleOf(link).y },
    to: { x: home.x - 8, y: middleOf(home).y },
    via: { x: 492, y: middleOf(link).y + 6 },
  }),
  stops: (copy, home) => [
    { to: { x: 440 - chipWidth(SEARCH) / 2 - 44, y: 46 }, via: { x: 250, y: 0 } },
    { to: { x: home.x - 34, y: middleOf(home).y }, via: { x: 470, y: 96 } },
    { to: { x: copy.x + copy.width + 34, y: middleOf(copy).y }, via: { x: 474, y: 196 } },
    { to: { x: 470, y: middleOf(copy).y + 62 }, via: { x: 500, y: middleOf(copy).y + 40 } },
  ],
  from: { x: 250, y: -50 },
  exit: { x: 470, y: 440 },
  exitVia: { x: 470, y: 400 },
  pools: [
    { at: { x: 216, y: 230 }, r: 270, colour: 'cyan', strength: 0.6 },
    { at: { x: 724, y: 210 }, r: 290, colour: 'mint', strength: 1 },
  ],
};

export const TALL: Layout = {
  width: 360,
  height: 668,
  uploads: { x: 44, y: 96, width: 302 },
  trash: { x: 44, y: 430, width: 302 },
  search: { x: 44, y: 30 },
  homeCaps: { at: { x: 44, y: 390 }, anchor: 'start' },
  flow: (link, home) => ({
    from: { x: link.x + link.width + 6, y: middleOf(link).y },
    to: { x: home.x + home.width + 6, y: middleOf(home).y },
    via: { x: 384, y: (middleOf(link).y + middleOf(home).y) / 2 },
  }),
  stops: (copy, home) => [
    { to: { x: 22, y: 50 }, via: { x: 22, y: 0 } },
    { to: { x: 22, y: middleOf(home).y }, via: { x: 10, y: (50 + middleOf(home).y) / 2 } },
    { to: { x: 22, y: middleOf(copy).y }, via: { x: 34, y: (middleOf(copy).y + middleOf(home).y) / 2 } },
    { to: { x: 22, y: (middleOf(copy).y + middleOf(home).y) / 2 }, via: { x: 8, y: middleOf(copy).y + 60 } },
  ],
  from: { x: 22, y: -50 },
  exit: { x: -50, y: 648 },
  exitVia: { x: 22, y: 648 },
  pools: [
    { at: { x: 190, y: 216 }, r: 240, colour: 'cyan', strength: 0.6 },
    { at: { x: 190, y: 528 }, r: 250, colour: 'mint', strength: 1 },
  ],
};
