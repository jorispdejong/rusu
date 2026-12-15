import { describe, expect, test } from 'bun:test';

import { SOFT_EDGE, edgeFade } from '@/figure/frame/canvas-edge';

const CANVAS = { width: 940, height: 470 };

describe('the soft edge of a canvas', () => {
  test('leaves a point inside the edge at full strength', () => {
    expect(edgeFade({ x: 470, y: 235 }, CANVAS)).toBe(1);
    expect(edgeFade({ x: SOFT_EDGE, y: CANVAS.height - SOFT_EDGE }, CANVAS)).toBe(1);
  });

  test('fades a point within the edge, on every side', () => {
    expect(edgeFade({ x: SOFT_EDGE / 2, y: 235 }, CANVAS)).toBeCloseTo(0.5);
    expect(edgeFade({ x: CANVAS.width - SOFT_EDGE / 2, y: 235 }, CANVAS)).toBeCloseTo(0.5);
    expect(edgeFade({ x: 470, y: SOFT_EDGE / 2 }, CANVAS)).toBeCloseTo(0.5);
    expect(edgeFade({ x: 470, y: CANVAS.height - SOFT_EDGE / 2 }, CANVAS)).toBeCloseTo(0.5);
  });

  test('fades a corner along both sides at once', () => {
    expect(edgeFade({ x: SOFT_EDGE / 2, y: SOFT_EDGE / 2 }, CANVAS)).toBeCloseTo(0.25);
  });

  test('hides a point outside the canvas, far beyond its height on a wide canvas too', () => {
    expect(edgeFade({ x: -10, y: 235 }, CANVAS)).toBe(0);
    expect(edgeFade({ x: 900, y: 235 }, CANVAS)).toBeCloseTo(1);
    expect(edgeFade({ x: 470, y: CANVAS.height + 10 }, CANVAS)).toBe(0);
  });
});
