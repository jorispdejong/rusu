import { type Point, clamp } from '#scene/scene.ts';

const CENTRE_SHARE = 0.34;
const WIDTH_SHARE = 0.9;
const HEIGHT_SHARE = 0.36;
const TALLEST = 340;

export interface Stage {
  width: number;
  height: number;
  centre: Point;
}

export const stageOf = (width: number, height: number): Stage => ({
  width,
  height,
  centre: { x: width / 2, y: height * CENTRE_SHARE },
});

export const formationScale = ({ width, height }: Stage, formationWidth: number): number =>
  clamp((width * WIDTH_SHARE) / formationWidth, 0, Math.min(height * HEIGHT_SHARE, TALLEST));
