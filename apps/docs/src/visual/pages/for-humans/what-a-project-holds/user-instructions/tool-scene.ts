import type { Leg, Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';
import type { Note } from '@/visual/pages/for-humans/scope-note';
import type { UserLayout } from '@/visual/pages/for-humans/user-outline';

export type ToolUser = UserLayout & { answer: Row; holds: Bend };

export type ToolScene = {
  width: number;
  height: number;
  project: Box;
  outside: Box;
  tool: Point;
  reaches: Bend;
  convention: { outline: Box; withTool: Row; withoutTool: Row; note: Note };
  userA: ToolUser;
  userB: ToolUser;
  agentOfA: { from: Point; user: Leg; tool: Leg };
  agentOfB: { from: Point; user: Leg };
  pools: PoolSpot[];
};

const WIDE: ToolScene = {
  width: 940,
  height: 400,
  project: { x: 240, y: 14, width: 680, height: 372 },
  outside: { x: 20, y: 84, width: 190, height: 160 },
  tool: { x: 38, y: 136 },
  reaches: { from: { x: 274, y: 158 }, to: { x: 188, y: 158 }, via: { x: 231, y: 158 } },
  convention: {
    outline: { x: 262, y: 276, width: 638, height: 56 },
    withTool: { x: 274, y: 286, width: 270 },
    withoutTool: { x: 618, y: 286, width: 270 },
    note: { at: { x: 892, y: 360 }, anchor: 'end' },
  },
  userA: {
    outline: { x: 262, y: 130, width: 310, height: 56 },
    face: { x: 544, y: 158 },
    file: { x: 408, y: 140, width: 108 },
    answer: { x: 274, y: 140, width: 124 },
    note: { at: { x: 564, y: 210 }, anchor: 'end' },
    holds: { from: { x: 384, y: 176 }, to: { x: 440, y: 286 }, via: { x: 436, y: 224 } },
  },
  userB: {
    outline: { x: 590, y: 130, width: 310, height: 56 },
    face: { x: 618, y: 158 },
    file: { x: 646, y: 140, width: 108 },
    answer: { x: 764, y: 140, width: 124 },
    note: { at: { x: 598, y: 210 }, anchor: 'start' },
    holds: { from: { x: 826, y: 176 }, to: { x: 826, y: 286 }, via: { x: 826, y: 231 } },
  },
  agentOfA: {
    from: { x: -40, y: 40 },
    user: { to: { x: 420, y: 90 }, via: { x: 200, y: 30 }, tag: 'right' },
    tool: { to: { x: 90, y: 212 }, via: { x: 226, y: 100 }, tag: 'right' },
  },
  agentOfB: { from: { x: 980, y: 90 }, user: { to: { x: 740, y: 90 }, tag: 'right' } },
  pools: [
    { at: { x: 580, y: 290 }, r: 270, colour: 'cyan' },
    { at: { x: 115, y: 160 }, r: 170, colour: 'blue' },
  ],
};

const TALL: ToolScene = {
  width: 360,
  height: 560,
  project: { x: 6, y: 112, width: 348, height: 442 },
  outside: { x: 6, y: 6, width: 348, height: 92 },
  tool: { x: 186, y: 26 },
  reaches: { from: { x: 95, y: 224 }, to: { x: 214, y: 70 }, via: { x: 104, y: 122 } },
  convention: {
    outline: { x: 16, y: 392, width: 328, height: 100 },
    withTool: { x: 26, y: 402, width: 238 },
    withoutTool: { x: 96, y: 446, width: 238 },
    note: { at: { x: 180, y: 522 }, anchor: 'middle' },
  },
  userA: {
    outline: { x: 16, y: 214, width: 158, height: 128 },
    face: { x: 146, y: 178 },
    file: { x: 26, y: 268, width: 138 },
    answer: { x: 26, y: 224, width: 138 },
    note: { at: { x: 95, y: 328 }, anchor: 'middle' },
    holds: { from: { x: 150, y: 342 }, to: { x: 200, y: 402 }, via: { x: 196, y: 366 } },
  },
  userB: {
    outline: { x: 186, y: 214, width: 158, height: 128 },
    face: { x: 316, y: 178 },
    file: { x: 196, y: 268, width: 138 },
    answer: { x: 196, y: 224, width: 138 },
    note: { at: { x: 265, y: 328 }, anchor: 'middle' },
    holds: { from: { x: 300, y: 342 }, to: { x: 300, y: 446 }, via: { x: 300, y: 394 } },
  },
  agentOfA: {
    from: { x: -40, y: 178 },
    user: { to: { x: 34, y: 178 }, tag: 'right' },
    tool: { to: { x: 156, y: 48 }, via: { x: 70, y: 100 }, tag: 'below' },
  },
  agentOfB: { from: { x: 400, y: 150 }, user: { to: { x: 220, y: 178 }, via: { x: 300, y: 140 }, tag: 'right' } },
  pools: [
    { at: { x: 180, y: 400 }, r: 240, colour: 'cyan' },
    { at: { x: 180, y: 60 }, r: 160, colour: 'blue' },
  ],
};

export const TOOL_SCENES = { wide: WIDE, tall: TALL } as const;

export const routeOfA = ({ agentOfA }: ToolScene): Route => ({
  from: agentOfA.from,
  legs: [agentOfA.user, agentOfA.tool],
});

export const routeOfB = ({ agentOfB }: ToolScene): Route => ({ from: agentOfB.from, legs: [agentOfB.user] });
