import type { Point } from '@/figure/look/point';

const towards = (from: Point, to: Point, by: number): Point => {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  const share = length === 0 ? 0 : Math.min(by, length / 2) / length;
  return { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };
};

export const elbowPath = (points: Point[], radius: number): string => {
  const [first, ...rest] = points;
  if (!first) return '';
  const turns = rest.slice(0, -1).map((corner, index) => {
    const before = points[index] ?? corner;
    const after = rest[index + 1] ?? corner;
    const into = towards(corner, before, radius);
    const out = towards(corner, after, radius);
    return `L ${into.x} ${into.y} Q ${corner.x} ${corner.y} ${out.x} ${out.y}`;
  });
  const last = rest.at(-1) ?? first;
  return [`M ${first.x} ${first.y}`, ...turns, `L ${last.x} ${last.y}`].join(' ');
};
