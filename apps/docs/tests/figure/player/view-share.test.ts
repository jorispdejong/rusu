import { describe, expect, test } from 'bun:test';

import { isInViewEnough, isScrolledPast } from '@/figure/player/view-share';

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

describe('whether the reader has scrolled past a figure', () => {
  test('is past a figure that has not begun once too little of it is left to begin', () => {
    expect(isScrolledPast(-300, 200, 900, 64, false)).toBe(false);
    expect(isScrolledPast(-301, 199, 900, 64, false)).toBe(true);
    expect(isScrolledPast(-800, -300, 900, 64, false)).toBe(true);
  });

  test('is past a figure that has begun only once all of it is behind the header', () => {
    expect(isScrolledPast(-435, 65, 900, 64, true)).toBe(false);
    expect(isScrolledPast(-436, 64, 900, 64, true)).toBe(true);
  });

  test('is not past a figure that stands below, however little of it shows', () => {
    expect(isScrolledPast(850, 1350, 900, 64, false)).toBe(false);
    expect(isScrolledPast(1200, 1700, 900, 64, true)).toBe(false);
  });

  test('is not past a figure that fills the screen from above its top to below its foot', () => {
    expect(isScrolledPast(-200, 1800, 600, 64, false)).toBe(false);
  });
});
