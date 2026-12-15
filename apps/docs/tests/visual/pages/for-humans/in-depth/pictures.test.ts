import { describe, expect, test } from 'bun:test';

import { pictureOf, picturedRoutes } from '@/visual/pages/for-humans/in-depth/pictures';

describe('pictureOf', () => {
  test('refuses an address without a picture, with the address', () => {
    expect(() => pictureOf('/for-humans/gone')).toThrow(
      'An In depth list names /for-humans/gone, which has no picture',
    );
  });

  test('gives every pictured address a picture', () => {
    const routes = picturedRoutes();

    expect(routes).toHaveLength(30);
    expect(routes.map(pictureOf).every(Boolean)).toBe(true);
  });
});
