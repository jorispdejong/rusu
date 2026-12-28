import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';
import {
  type LanePlace,
  tallLane,
  wideLane,
} from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/canvas-width';

import { onCard } from './talk';

export type Layout = {
  width: number;
  height: number;
  cards: Box[];
  lane: LanePlace;
  laneSpots: Point[];
  pools: PoolSpot[];
};

const PLACES = [0, 1, 2];
const TOP = 16;
const GAP = 10;
const LANE_GAP = 34;
const CARD_HIGH = 100;
const WIDE_CARD = (WIDE_WIDTH - 32 - GAP * 2) / 3;
const WIDE_LANE_HIGH = 124;
const TALL_LANE_HIGH = 150;
const TALL_TRACK_DROP = 18;
const LANE_SPOT_DROP = 18;

const widePlaces = (): Layout => {
  const laneTop = TOP + CARD_HIGH + LANE_GAP;
  const cards = PLACES.map(index => ({
    x: 16 + index * (WIDE_CARD + GAP),
    y: TOP,
    width: WIDE_CARD,
    height: CARD_HIGH,
  }));
  const lane = wideLane(0, WIDE_LANE_HIGH, laneTop);

  return {
    width: WIDE_WIDTH,
    height: laneTop + WIDE_LANE_HIGH + 16,
    cards,
    lane: { ...lane, track: { ...lane.track, y: lane.track.y + 14 } },
    laneSpots: cards.map(card => ({ x: onCard(card).x, y: laneTop + LANE_SPOT_DROP })),
    pools: [
      { at: { x: 640, y: 200 }, r: 260, colour: 'mint' },
      { at: { x: 220, y: 70 }, r: 220, colour: 'cyan' },
    ],
  };
};

const tallPlaces = (): Layout => {
  const laneTop = TOP + (CARD_HIGH + GAP) * PLACES.length - GAP + LANE_GAP;
  const lane = tallLane(0, TALL_LANE_HIGH, laneTop);

  return {
    width: TALL_WIDTH,
    height: laneTop + TALL_LANE_HIGH + 16,
    cards: PLACES.map(index => ({
      x: 6,
      y: TOP + index * (CARD_HIGH + GAP),
      width: TALL_WIDTH - 12,
      height: CARD_HIGH,
    })),
    lane: { ...lane, track: { ...lane.track, y: lane.track.y + TALL_TRACK_DROP } },
    laneSpots: [192, 258, 324].map(x => ({ x, y: laneTop + LANE_SPOT_DROP + 10 })),
    pools: [
      { at: { x: 180, y: 420 }, r: 210, colour: 'mint' },
      { at: { x: 180, y: 120 }, r: 200, colour: 'cyan' },
    ],
  };
};

export const WIDE = widePlaces();
export const TALL = tallPlaces();
