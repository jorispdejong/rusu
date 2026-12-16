import { describe, expect, test } from 'bun:test';

import { numberOf, shrugOf } from '#not-found/formations.ts';

describe.each([
  ['the number', numberOf],
  ['the shrug', shrugOf],
])('%s', (_, formationOf) => {
  test.each([401, 805, 1613, 3229])('gives each of %i agents a place inside its width', count => {
    const { points, width } = formationOf(count);

    expect(points).toHaveLength(count);
    for (const { x, y } of points) {
      expect(Math.abs(x)).toBeLessThanOrEqual(width / 2);
      expect(Number.isFinite(y)).toBe(true);
    }
  });
});
