import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';
import { straight } from '@/visual/pages/ideas/orchestration/parts';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/canvas-width';

export const DUE_STEP = 1;
export const HAND_STEP = 2;
export const SECOND_STEP = 3;
export const DONE_STEP = 4;
export const BACK_STEP = 5;

type Line = { line: Bend; step: number; owner: 'user' | 'agent' | 'engine' };

export type Layout = {
  width: number;
  height: number;
  calendar: Box;
  actions: Box;
  agents: Box[];
  item: Box;
  user: Point;
  lines: Line[];
  pools: PoolSpot[];
};

const AGENT_HIGH = 76;

const widePlaces = (): Layout => {
  const high = 264;
  const calendar = { x: 16, y: 16, width: 290, height: high };
  const actions = { x: 646, y: 16, width: 278, height: high };
  const agents = [0, 1, 2].map(index => ({ x: 368, y: 16 + index * 94, width: 216, height: AGENT_HIGH }));
  const middle = (index: number): number => (agents[index]?.y ?? 0) + AGENT_HIGH / 2;
  const [calendarEdge, agentLeft, agentRight, turnEdge] = [306, 368, 584, 646];

  return {
    width: WIDE_WIDTH,
    height: high + 32,
    calendar,
    actions,
    agents,
    item: { x: 662, y: 92, width: 246, height: 90 },
    user: { x: 886, y: 46 },
    lines: [
      {
        line: straight({ x: calendarEdge + 5, y: middle(0) }, { x: agentLeft - 8, y: middle(0) }),
        step: HAND_STEP,
        owner: 'agent',
      },
      {
        line: straight({ x: agentRight + 5, y: middle(0) }, { x: turnEdge - 8, y: middle(0) }),
        step: HAND_STEP,
        owner: 'agent',
      },
      {
        line: straight({ x: agentLeft - 5, y: middle(1) }, { x: calendarEdge + 8, y: middle(1) }),
        step: SECOND_STEP,
        owner: 'engine',
      },
      {
        line: straight({ x: turnEdge - 5, y: middle(2) }, { x: agentRight + 8, y: middle(2) }),
        step: BACK_STEP,
        owner: 'user',
      },
      {
        line: straight({ x: agentLeft - 5, y: middle(2) }, { x: calendarEdge + 8, y: middle(2) }),
        step: BACK_STEP,
        owner: 'agent',
      },
    ],
    pools: [
      { at: { x: 760, y: 150 }, r: 250, colour: 'mint' },
      { at: { x: 180, y: 120 }, r: 230, colour: 'cyan' },
    ],
  };
};

const tallPlaces = (): Layout => {
  const size = { x: 6, width: TALL_WIDTH - 12 };
  const calendar = { ...size, y: 16, height: 218 };
  const agents = [0, 1, 2].map(index => ({ ...size, y: 276 + index * 86, height: AGENT_HIGH }));
  const actions = { ...size, y: 566, height: 186 };
  const [calendarEnd, agentsTop, agentsEnd, turnTop] = [234, 276, 524, 566];
  const down = (x: number, from: number, to: number): Bend => straight({ x, y: from + 5 }, { x, y: to - 7 });
  const up = (x: number, from: number, to: number): Bend => straight({ x, y: from - 5 }, { x, y: to + 7 });

  return {
    width: TALL_WIDTH,
    height: 768,
    calendar,
    actions,
    agents,
    item: { x: 24, y: 644, width: 312, height: 90 },
    user: { x: 316, y: 598 },
    lines: [
      { line: down(110, calendarEnd, agentsTop), step: HAND_STEP, owner: 'agent' },
      { line: down(110, agentsEnd, turnTop), step: HAND_STEP, owner: 'agent' },
      { line: up(180, agentsTop, calendarEnd), step: SECOND_STEP, owner: 'engine' },
      { line: up(250, turnTop, agentsEnd), step: BACK_STEP, owner: 'user' },
      { line: up(250, agentsTop, calendarEnd), step: BACK_STEP, owner: 'agent' },
    ],
    pools: [
      { at: { x: 180, y: 640 }, r: 220, colour: 'mint' },
      { at: { x: 180, y: 130 }, r: 210, colour: 'cyan' },
    ],
  };
};

export const WIDE = widePlaces();
export const TALL = tallPlaces();
