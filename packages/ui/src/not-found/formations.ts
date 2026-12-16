import { FULL_TURN } from '#mark/geometry.ts';
import type { Point } from '#scene/scene.ts';

export interface Formation {
  points: Point[];
  width: number;
}

type Line = (share: number) => Point;

interface Stroke {
  line: Line;
  length: number;
}

const LANES = 3;
const LANE_GAP = 0.042;
const NORMAL_STEP = 0.001;

const distance = (from: Point, to: Point): number => Math.hypot(to.x - from.x, to.y - from.y);

const straight = (from: Point, to: Point): Stroke => ({
  line: share => ({ x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share }),
  length: distance(from, to),
});

const arc = (centre: Point, across: number, down: number, start: number, sweep: number): Stroke => ({
  line: share => ({
    x: centre.x + Math.cos(start + sweep * share) * across,
    y: centre.y + Math.sin(start + sweep * share) * down,
  }),
  length: Math.abs(sweep) * ((across + down) / 2),
});

const besideLine = (line: Line, share: number, aside: number): Point => {
  const before = line(share - NORMAL_STEP);
  const after = line(share + NORMAL_STEP);
  const span = distance(before, after);
  const at = line(share);

  return {
    x: at.x - ((after.y - before.y) / span) * aside,
    y: at.y + ((after.x - before.x) / span) * aside,
  };
};

const spread = (strokes: Stroke[], count: number): Point[] => {
  const total = strokes.reduce((sum, stroke) => sum + stroke.length, 0);
  let walked = 0;
  const ends = strokes.map(stroke => Math.round(((walked += stroke.length) / total) * count));

  return strokes.flatMap(({ line }, order) => {
    const size = ends[order]! - (ends[order - 1] ?? 0);
    const columns = Math.ceil(size / LANES);

    return Array.from({ length: size }, (_, index) => {
      const lane = (index % LANES) - (LANES - 1) / 2;

      return besideLine(line, (Math.floor(index / LANES) + 0.5) / columns, lane * LANE_GAP);
    });
  });
};

const four = (left: number): Stroke[] => [
  straight({ x: left + 0.5, y: -0.5 }, { x: left + 0.02, y: 0.2 }),
  straight({ x: left + 0.02, y: 0.2 }, { x: left + 0.74, y: 0.2 }),
  straight({ x: left + 0.55, y: -0.12 }, { x: left + 0.55, y: 0.5 }),
];

const NUMBER_STROKES: Stroke[] = [
  ...four(-1.42),
  arc({ x: 0, y: 0 }, 0.56, 0.56, -FULL_TURN / 4, FULL_TURN),
  ...four(0.68),
];

const raisedArm = (side: number): Stroke[] => [
  straight({ x: side * 2.12, y: -0.5 }, { x: side * 1.72, y: -0.5 }),
  straight({ x: side * 1.62, y: -0.42 }, { x: side * 1.32, y: 0.44 }),
  straight({ x: side * 1.24, y: 0.5 }, { x: side * 0.86, y: 0.5 }),
];

const cheek = (side: number): Stroke =>
  arc({ x: side * 0.34, y: 0 }, 0.34, 0.62, side > 0 ? -FULL_TURN / 5 : (FULL_TURN * 3) / 10, (FULL_TURN * 2) / 5);

const SHRUG_STROKES: Stroke[] = [...raisedArm(-1), cheek(-1), cheek(1), ...raisedArm(1)];

export const numberOf = (count: number): Formation => ({ points: spread(NUMBER_STROKES, count), width: 2.96 });

export const shrugOf = (count: number): Formation => ({ points: spread(SHRUG_STROKES, count), width: 4.4 });
