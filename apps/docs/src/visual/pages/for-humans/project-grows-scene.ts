import type { Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';

import type { ExampleGroup, ExampleLeaf, ExamplePlanId } from './example';
import { type Row, blockBox } from './parts';
import type { Spot } from './project-grows-story';

export const PLACE_CORNER = 26;

type KeptPart = 'design' | 'issues' | 'project';

export type ToolSpot = { at: Point; flow: Bend };

export type Layout = {
  width: number;
  isCompact: boolean;
  height: number;
  project: Box;
  agents: Point;
  work: { box: Box } & Record<ExampleGroup, Box> & Record<ExampleLeaf, Point>;
  folder: Box;
  engine: { outline: Box; manuals: Row };
  ours: { outline: Box; project: Row; testing: Row; issues: Row };
  user: { outline: Box; design: Row };
  plans: { outline: Box };
  tree: Record<ExamplePlanId, Point>;
  outside: Box;
  paper: ToolSpot;
  linear: ToolSpot;
  upkeep: { box: Box; manual: Point; home: Point; kept: KeptPart[] };
  read: Box;
  door: Point;
  readAt: Point;
  entry: { from: Point; via: Point; readVia: Point };
  spots: Record<Spot, Point>;
  visitor: { exit: Point };
  pools: PoolSpot[];
};

export const WIDE: Layout = {
  width: 940,
  isCompact: false,
  height: 500,
  project: { x: 14, y: 14, width: 660, height: 470 },
  agents: { x: 34, y: 424 },
  work: {
    box: { x: 126, y: 22, width: 528, height: 64 },
    website: { x: 140, y: 32, width: 271, height: 44 },
    payments: { x: 423, y: 32, width: 188, height: 44 },
    signIn: { x: 227, y: 39 },
    account: { x: 318, y: 39 },
    refunds: { x: 518, y: 39 },
  },
  folder: { x: 34, y: 106, width: 620, height: 306 },
  user: { outline: { x: 362, y: 156, width: 278, height: 56 }, design: { x: 370, y: 166, width: 128 } },
  ours: {
    outline: { x: 362, y: 226, width: 278, height: 100 },
    testing: { x: 370, y: 236, width: 128 },
    issues: { x: 504, y: 236, width: 128 },
    project: { x: 370, y: 280, width: 262 },
  },
  engine: { outline: { x: 362, y: 340, width: 278, height: 56 }, manuals: { x: 370, y: 350, width: 262 } },
  plans: { outline: { x: 48, y: 156, width: 300, height: 240 } },
  tree: {
    root: { x: 198, y: 176 },
    website: { x: 148, y: 240 },
    payments: { x: 292, y: 240 },
    signIn: { x: 100, y: 306 },
    account: { x: 196, y: 306 },
    refunds: { x: 292, y: 306 },
  },
  outside: { x: 690, y: 14, width: 236, height: 256 },
  paper: {
    at: { x: 708, y: 74 },
    flow: { from: { x: 498, y: 184 }, to: { x: 708, y: 96 }, via: { x: 620, y: 112 } },
  },
  linear: {
    at: { x: 708, y: 144 },
    flow: { from: { x: 632, y: 254 }, to: { x: 708, y: 166 }, via: { x: 676, y: 244 } },
  },
  upkeep: {
    box: { x: 690, y: 290, width: 236, height: 194 },
    manual: { x: 704, y: 344 },
    home: { x: 808, y: 434 },
    kept: ['project', 'design', 'issues'],
  },
  read: { x: 40, y: 148, width: 604, height: 256 },
  door: { x: 180, y: 446 },
  readAt: { x: 355, y: 132 },
  entry: { from: { x: -40, y: 540 }, via: { x: 80, y: 520 }, readVia: { x: 355, y: 420 } },
  spots: {
    signIn: { x: 268, y: 92 },
    payments: { x: 463, y: 92 },
    design: { x: 516, y: 184 },
    refunds: { x: 559, y: 92 },
  },
  visitor: { exit: { x: 420, y: -40 } },
  pools: [
    { at: { x: 330, y: 260 }, r: 280, colour: 'mint' },
    { at: { x: 808, y: 120 }, r: 150, colour: 'cyan' },
    { at: { x: 808, y: 370 }, r: 150, colour: 'blue' },
  ],
};

export const TALL: Layout = {
  width: 360,
  height: 912,
  isCompact: true,
  project: { x: 6, y: 80, width: 348, height: 718 },
  agents: { x: 16, y: 612 },
  work: {
    box: { x: 16, y: 670, width: 328, height: 114 },
    website: { x: 26, y: 680, width: 308, height: 44 },
    payments: { x: 26, y: 730, width: 308, height: 44 },
    signIn: { x: 122, y: 687 },
    account: { x: 213, y: 687 },
    refunds: { x: 122, y: 737 },
  },
  folder: { x: 16, y: 130, width: 328, height: 470 },
  user: { outline: { x: 28, y: 180, width: 304, height: 56 }, design: { x: 36, y: 190, width: 144 } },
  ours: {
    outline: { x: 28, y: 250, width: 304, height: 100 },
    testing: { x: 36, y: 260, width: 140 },
    issues: { x: 184, y: 260, width: 140 },
    project: { x: 36, y: 304, width: 288 },
  },
  engine: { outline: { x: 28, y: 364, width: 304, height: 56 }, manuals: { x: 36, y: 374, width: 288 } },
  plans: { outline: { x: 28, y: 436, width: 304, height: 148 } },
  tree: {
    root: { x: 180, y: 448 },
    website: { x: 130, y: 496 },
    payments: { x: 274, y: 496 },
    signIn: { x: 82, y: 544 },
    account: { x: 178, y: 544 },
    refunds: { x: 274, y: 544 },
  },
  outside: { x: 6, y: 6, width: 348, height: 60 },
  paper: {
    at: { x: 110, y: 21 },
    flow: { from: { x: 170, y: 190 }, to: { x: 172, y: 51 }, via: { x: 171, y: 120 } },
  },
  linear: {
    at: { x: 239, y: 21 },
    flow: { from: { x: 318, y: 260 }, to: { x: 292, y: 51 }, via: { x: 352, y: 150 } },
  },
  upkeep: {
    box: { x: 6, y: 812, width: 348, height: 90 },
    manual: { x: 24, y: 858 },
    home: { x: 240, y: 873 },
    kept: ['issues', 'design', 'project'],
  },
  read: { x: 20, y: 172, width: 320, height: 420 },
  door: { x: 170, y: 634 },
  readAt: { x: 300, y: 160 },
  entry: { from: { x: -40, y: 700 }, via: { x: 40, y: 680 }, readVia: { x: 346, y: 400 } },
  spots: {
    signIn: { x: 312, y: 702 },
    payments: { x: 312, y: 752 },
    design: { x: 200, y: 208 },
    refunds: { x: 312, y: 752 },
  },
  visitor: { exit: { x: 420, y: 760 } },
  pools: [
    { at: { x: 180, y: 380 }, r: 300, colour: 'mint' },
    { at: { x: 180, y: 36 }, r: 160, colour: 'cyan' },
    { at: { x: 180, y: 856 }, r: 160, colour: 'blue' },
  ],
};

export const routeTo = (layout: Layout, work: Point, tail: Route['legs'] = []): Route => ({
  from: layout.entry.from,
  legs: [
    { to: layout.door, via: layout.entry.via, tag: 'right' },
    { to: layout.readAt, via: layout.entry.readVia },
    { to: work, tag: work.y < layout.folder.y ? 'below' : 'right' },
    ...tail,
  ],
});

export const visitorRoute = (layout: Layout): Route => ({
  ...routeTo(layout, layout.spots.payments),
  exit: layout.visitor.exit,
});

export const keptBoxOf = (layout: Layout, part: KeptPart): Box => {
  if (part === 'design') return blockBox(layout.user.design);
  if (part === 'issues') return blockBox(layout.ours.issues);
  return blockBox(layout.ours.project);
};
