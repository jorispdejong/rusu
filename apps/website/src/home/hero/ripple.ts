import { CORAL, paint } from '@rusu/ui/mark/colour';
import { FULL_TURN } from '@rusu/ui/mark/geometry';
import type { Point } from '@rusu/ui/scene/scene';

const RIPPLE_SECONDS = 1.1;

export interface Ripple {
  at: Point;
  born: number;
}

export const isSpreading = (ripple: Ripple, seconds: number): boolean => seconds - ripple.born < RIPPLE_SECONDS;

export const paintRipple = (context: CanvasRenderingContext2D, ripple: Ripple, seconds: number, base: number): void => {
  const share = (seconds - ripple.born) / RIPPLE_SECONDS;
  context.beginPath();
  context.arc(ripple.at.x, ripple.at.y, 8 + share * base * 0.5, 0, FULL_TURN);
  context.strokeStyle = paint(CORAL, (1 - share) * 0.6);
  context.lineWidth = 2;
  context.stroke();
};
