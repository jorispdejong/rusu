import { describe, expect, test } from 'bun:test';

import { tagPlace } from '@/figure/agent/name-tag';

const CANVAS = { width: 360, height: 700 };
const TAG_WIDTH = 4 * 12 * 0.6;

describe('the name tag of an actor', () => {
  test('stands to the upper right of the agent while the canvas has room for it', () => {
    expect(tagPlace({ x: 100, y: 200 }, 'right', 15, 'a7f2', CANVAS)).toEqual({ x: 15, y: -15, anchor: 'start' });
  });

  test('moves to the left of the agent when it would run past the right edge', () => {
    expect(tagPlace({ x: 320, y: 200 }, 'right', 15, 'a7f2', CANVAS)).toEqual({ x: -15, y: -15, anchor: 'end' });
  });

  test('keeps a few units clear of the right edge', () => {
    expect(tagPlace({ x: 360 - 15 - TAG_WIDTH, y: 200 }, 'right', 15, 'a7f2', CANVAS).anchor).toBe('end');
    expect(tagPlace({ x: 360 - 15 - TAG_WIDTH - 7, y: 200 }, 'right', 15, 'a7f2', CANVAS).anchor).toBe('start');
  });

  test('moves to the right of the agent when it would run past the left edge', () => {
    expect(tagPlace({ x: 20, y: 200 }, 'left', 15, 'a7f2', CANVAS)).toEqual({ x: 15, y: -15, anchor: 'start' });
  });

  test('stands on the side a stop asks for', () => {
    expect(tagPlace({ x: 100, y: 200 }, 'left', 15, 'a7f2', CANVAS).anchor).toBe('end');
    expect(tagPlace({ x: 100, y: 200 }, 'above', 15, 'a7f2', CANVAS)).toEqual({ x: 0, y: -22, anchor: 'middle' });
    expect(tagPlace({ x: 100, y: 200 }, 'below', 15, 'a7f2', CANVAS)).toEqual({ x: 0, y: 35, anchor: 'middle' });
  });

  test('slides a centred tag inside the canvas near either side', () => {
    const nearLeft = tagPlace({ x: 4, y: 200 }, 'above', 15, 'a7f2', CANVAS);
    expect(4 + nearLeft.x - TAG_WIDTH / 2).toBeCloseTo(6);
    const nearRight = tagPlace({ x: 358, y: 200 }, 'below', 15, 'a7f2', CANVAS);
    expect(358 + nearRight.x + TAG_WIDTH / 2).toBeCloseTo(354);
  });

  test('drops below the agent when it would run past the top edge, and rises above it near the bottom', () => {
    expect(tagPlace({ x: 100, y: 12 }, 'right', 15, 'a7f2', CANVAS).y).toBe(28);
    expect(tagPlace({ x: 100, y: 690 }, 'below', 15, 'a7f2', CANVAS).y).toBe(-15);
  });
});
