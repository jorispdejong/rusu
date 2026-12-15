import { describe, expect, test } from 'bun:test';

import { isInViewEnough } from '@/figure/player/view-share';

describe('whether enough of a figure is in view', () => {
  test('needs the given share of a figure shorter than the screen', () => {
    expect(isInViewEnough({ shownHeight: 199, height: 500, screenHeight: 900 }, 0.4)).toBe(false);
    expect(isInViewEnough({ shownHeight: 200, height: 500, screenHeight: 900 }, 0.4)).toBe(true);
  });

  test('settles for a part of the screen when the figure is taller than it', () => {
    expect(isInViewEnough({ shownHeight: 360, height: 2000, screenHeight: 600 }, 0.4)).toBe(true);
    expect(isInViewEnough({ shownHeight: 300, height: 2000, screenHeight: 600 }, 0.4)).toBe(false);
  });

  test('is never in view when nothing of it shows', () => {
    expect(isInViewEnough({ shownHeight: 0, height: 500, screenHeight: 900 }, 0)).toBe(false);
  });
});
