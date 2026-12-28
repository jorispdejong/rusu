import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/canvas-width';

import { MONTH, YEAR } from './month-grid';
import { DAYS, type Day } from './week';

const FIRST_HOUR = 7;
const LAST_HOUR = 19;
const HOURS = [8, 12, 16];
const hourShare = (hour: number): number => (hour - FIRST_HOUR) / (LAST_HOUR - FIRST_HOUR);

export type Crumb = { text: string; x: number };

export type Grid = { columns: number; cell: Point; dot: number; nameDrop: number };

export type WeekPlaces = {
  days: Box[];
  names: Point[];
  moment: (day: Day, hour: number) => Point;
  block: (day: Day, from: number, to: number) => Box;
  hours: { hour: number; label: Point; line: { x1: number; x2: number; y1: number; y2: number } }[];
  eventLabel: (box: Box) => Point;
  isLabelInside: boolean;
  checkLabels: readonly Day[];
};

export type Layout = {
  width: number;
  height: number;
  card: Box;
  stage: Box;
  crumbs: Crumb[];
  crumbY: number;
  database: Box;
  year: Grid;
  week: WeekPlaces;
  pools: PoolSpot[];
};

const crumbsAt = (places: [number, number, number, number]): Crumb[] =>
  ['Data model', `${YEAR}`, MONTH.name, `8 to 14 ${MONTH.name}`].map((text, index) => ({
    text,
    x: places[index] ?? 0,
  }));

const DAY_GAP = 6;

const wideWeek = (stage: Box): WeekPlaces => {
  const left = stage.x + 54;
  const step = (stage.x + stage.width - left) / DAYS.length;
  const top = stage.y + 32;
  const high = stage.height - 32;
  const columnOf = (day: Day): number => left + DAYS.indexOf(day) * step;
  const yOf = (hour: number): number => top + hourShare(hour) * high;

  return {
    days: DAYS.map(day => ({ x: columnOf(day), y: top, width: step - DAY_GAP, height: high })),
    names: DAYS.map(day => ({ x: columnOf(day) + 4, y: stage.y + 20 })),
    moment: (day, hour) => ({ x: columnOf(day) + 10, y: yOf(hour) }),
    block: (day, from, to) => ({
      x: columnOf(day) + 4,
      y: yOf(from),
      width: step - DAY_GAP - 8,
      height: yOf(to) - yOf(from),
    }),
    hours: HOURS.map(hour => ({
      hour,
      label: { x: stage.x + 22, y: yOf(hour) + 5 },
      line: { x1: left, x2: stage.x + stage.width - DAY_GAP, y1: yOf(hour), y2: yOf(hour) },
    })),
    eventLabel: ({ x, y }) => ({ x: x + 10, y: y + 20 }),
    isLabelInside: true,
    checkLabels: DAYS,
  };
};

const tallWeek = (stage: Box): WeekPlaces => {
  const left = stage.x + 64;
  const wide = stage.x + stage.width - left;
  const high = (stage.height - 28) / DAYS.length;
  const rowOf = (day: Day): number => stage.y + 28 + DAYS.indexOf(day) * high;
  const middleOf = (day: Day): number => rowOf(day) + (high - DAY_GAP) / 2;
  const xOf = (hour: number): number => left + hourShare(hour) * wide;

  return {
    days: DAYS.map(day => ({ x: left, y: rowOf(day), width: wide, height: high - DAY_GAP })),
    names: DAYS.map(day => ({ x: stage.x, y: middleOf(day) + 5 })),
    moment: (day, hour) => ({ x: xOf(hour), y: middleOf(day) }),
    block: (day, from, to) => ({
      x: xOf(from),
      y: rowOf(day) + 6,
      width: xOf(to) - xOf(from),
      height: high - DAY_GAP - 12,
    }),
    hours: HOURS.map(hour => ({
      hour,
      label: { x: xOf(hour), y: stage.y + 16 },
      line: { x1: xOf(hour), x2: xOf(hour), y1: stage.y + 28, y2: stage.y + stage.height - DAY_GAP },
    })),
    eventLabel: ({ x, y, width, height }) => ({ x: x + width + 8, y: y + height / 2 + 5 }),
    isLabelInside: false,
    checkLabels: ['Mon'],
  };
};

const widePlaces = (): Layout => {
  const card = { x: 16, y: 16, width: WIDE_WIDTH - 32, height: 450 };
  const stage = { x: 40, y: 76, width: 860, height: 372 };

  return {
    width: WIDE_WIDTH,
    height: 482,
    card,
    stage,
    crumbs: crumbsAt([40, 150, 218, 296]),
    crumbY: 50,
    database: { x: 320, y: 180, width: 300, height: 130 },
    year: { columns: 6, cell: { x: 860 / 6, y: 186 }, dot: 17, nameDrop: 46 },
    week: wideWeek(stage),
    pools: [
      { at: { x: 640, y: 260 }, r: 290, colour: 'mint' },
      { at: { x: 200, y: 160 }, r: 250, colour: 'cyan' },
    ],
  };
};

const tallPlaces = (): Layout => {
  const card = { x: 6, y: 16, width: TALL_WIDTH - 12, height: 560 };
  const stage = { x: 22, y: 72, width: 316, height: 488 };

  return {
    width: TALL_WIDTH,
    height: 592,
    card,
    stage,
    crumbs: crumbsAt([22, 122, 178, 240]),
    crumbY: 48,
    database: { x: 60, y: 260, width: 240, height: 110 },
    year: { columns: 3, cell: { x: 316 / 3, y: 122 }, dot: 12.5, nameDrop: 40 },
    week: tallWeek(stage),
    pools: [
      { at: { x: 180, y: 380 }, r: 220, colour: 'mint' },
      { at: { x: 180, y: 120 }, r: 200, colour: 'cyan' },
    ],
  };
};

export const WIDE = widePlaces();
export const TALL = tallPlaces();
