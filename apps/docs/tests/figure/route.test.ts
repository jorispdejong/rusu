import { describe, expect, test } from 'bun:test';

import { ABSENT, type Route, exitPath, legPaths, orbitPath, routeLine, softBend, stopPoint } from '@/figure/route';

const ROUTE: Route = {
  from: { x: 0, y: 0 },
  legs: [{ to: { x: 100, y: 0 }, via: { x: 50, y: -40 } }, { to: { x: 100, y: 100 } }],
  exit: { x: 200, y: 100 },
  exitVia: { x: 150, y: 140 },
};

describe('a route', () => {
  test('places each stop at the end of its leg, and the absent stop at the start', () => {
    expect(stopPoint(ROUTE, ABSENT)).toEqual({ x: 0, y: 0 });
    expect(stopPoint(ROUTE, 0)).toEqual({ x: 100, y: 0 });
    expect(stopPoint(ROUTE, 1)).toEqual({ x: 100, y: 100 });
  });

  test('draws each leg from the stop before it, bending softly where no bend is given', () => {
    const bend = softBend({ x: 100, y: 0 }, { x: 100, y: 100 });
    expect(legPaths(ROUTE)).toEqual(['M 0 0 Q 50 -40 100 0', `M 100 0 Q ${bend.x} ${bend.y} 100 100`]);
  });

  test('bends to one side of the straight line between two points', () => {
    expect(softBend({ x: 0, y: 0 }, { x: 100, y: 0 })).toEqual({ x: 50, y: 20 });
  });

  test('leaves from the last stop, and has no exit when none is given', () => {
    expect(exitPath(ROUTE)).toBe('M 100 100 Q 150 140 200 100');
    expect(exitPath({ ...ROUTE, exit: undefined })).toBeNull();
  });

  test('joins the legs and the exit into one line', () => {
    const line = routeLine(ROUTE);
    expect(line.startsWith('M 0 0 Q 50 -40 100 0 Q ')).toBe(true);
    expect(line.endsWith('Q 150 140 200 100')).toBe(true);
    expect(line.match(/M /g)).toHaveLength(1);
  });

  test('orbits a centre through the point it starts from, and closes there', () => {
    expect(orbitPath({ x: 10, y: 0 }, { x: 0, y: 0 })).toBe('M 10 0 A 10 10 0 1 1 -10 0 A 10 10 0 1 1 10 0');
  });
});
