import { TAU } from '#logo/geometry/ellipse.ts';
import type { Ellipse } from '#logo/geometry/ellipse.ts';

import type { Shape } from './settings.ts';

export function loopAt(shape: Shape, k: number, n: number): Ellipse {
  const a = (k * TAU) / n;
  const dir = -Math.PI / 2 + (shape.swing * Math.PI) / 180 + a;
  return { c: [shape.offset * Math.cos(dir), shape.offset * Math.sin(dir)], rx: shape.long, ry: shape.short, rot: -Math.PI / 2 + (shape.twist * Math.PI) / 180 + a };
}
