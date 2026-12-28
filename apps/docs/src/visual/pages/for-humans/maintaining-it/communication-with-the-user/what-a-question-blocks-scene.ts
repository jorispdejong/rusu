import type { Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box } from '@/figure/look/point';

export type BlocksScene = {
  width: number;
  height: number;
  valueInset: number;
  outline: Box;
  blocking: Box;
  alone: Box;
  points: Bend;
  marker: Route;
  pools: PoolSpot[];
};

export const WIDE: BlocksScene = {
  width: 940,
  height: 380,
  valueInset: 80,
  outline: { x: 54, y: 40, width: 316, height: 186 },
  blocking: { x: 440, y: 24, width: 420, height: 128 },
  alone: { x: 440, y: 176, width: 420, height: 186 },
  points: { from: { x: 440, y: 130 }, to: { x: 354, y: 197 }, via: { x: 390, y: 190 } },
  marker: {
    from: { x: -40, y: 300 },
    legs: [
      { to: { x: 306, y: 250 }, via: { x: 160, y: 300 }, tag: 'right' },
      { to: { x: 210, y: 266 }, orbit: { x: 210, y: 250 }, tag: 'right' },
    ],
  },
  pools: [
    { at: { x: 210, y: 140 }, r: 220, colour: 'mint' },
    { at: { x: 650, y: 200 }, r: 260, colour: 'cyan' },
  ],
};

export const TALL: BlocksScene = {
  width: 360,
  height: 624,
  valueInset: 70,
  outline: { x: 22, y: 14, width: 316, height: 186 },
  blocking: { x: 6, y: 252, width: 348, height: 128 },
  alone: { x: 6, y: 404, width: 348, height: 186 },
  points: { from: { x: 274, y: 252 }, to: { x: 274, y: 188 }, via: { x: 274, y: 220 } },
  marker: {
    from: { x: 400, y: 226 },
    legs: [
      { to: { x: 318, y: 226 }, tag: 'below' },
      { to: { x: 178, y: 236 }, orbit: { x: 178, y: 220 }, tag: 'left' },
    ],
  },
  pools: [
    { at: { x: 180, y: 110 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 440 }, r: 240, colour: 'cyan' },
  ],
};
