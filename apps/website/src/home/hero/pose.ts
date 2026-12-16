import { FULL_TURN, HOME, loopsOf, pointOn, reachOf } from '@rusu/ui/mark/geometry';
import type { Point } from '@rusu/ui/scene/scene';

import type { GrowthMoment } from '@/home/hero/growth';
import { LAYER_TONES } from '@/home/hero/ladder';

export const HOME_REACH = reachOf(HOME.shape);
export const LAYER_RATIO = 1.3;
export const LAYER_TURN = FULL_TURN / 16;
const SIZE_GAIN = 0.22;
const MARK_SHARE = 0.24;
const MARK_HEIGHT_SHARE = 0.46;
const FAR_SHARE = 0.52;
const TURNS_PER_SECOND = 0.02;
const BOB_PER_SECOND = 1.1;
const ORBIT_SCALE = 1.16;
const SPREAD_DISTANCE = 0.07;

export interface Pose {
  base: number;
  bob: number;
  gain: number;
  unit: number;
  angle: number;
  centre: Point;
  pushOf: (lobe: number) => Point;
  orbit: (lobe: number, along: number) => Point;
  edge: (direction: number) => Point;
}

export const poseOf = (
  moment: GrowthMoment,
  spread: readonly number[],
  width: number,
  height: number,
  seconds: number,
): Pose => {
  const loops = loopsOf(moment.form.member);
  const { count } = moment.form.member;
  const depth = moment.layerShares.reduce((sum, share) => sum + share, 0);
  const outerScale = LAYER_RATIO ** depth;
  const base = (Math.min(width, height) * MARK_SHARE) / HOME_REACH;
  const gain = 1 + (SIZE_GAIN * depth * (1 - moment.seedShare)) / LAYER_TONES.length;
  const unit = ((base * HOME_REACH) / (moment.formReach * outerScale)) * gain;
  const outerUnit = unit * outerScale;
  const bob = Math.sin(seconds * BOB_PER_SECOND);
  const centre = { x: width / 2, y: height * MARK_HEIGHT_SHARE + bob * base * 0.05 };
  const angle = seconds * TURNS_PER_SECOND * FULL_TURN;
  const outerAngle = angle + LAYER_TURN * depth;
  const far = Math.max(width, height) * FAR_SHARE;

  const pushOf = (lobe: number): Point => {
    const loop = loops[lobe]!;
    const length = Math.hypot(loop.x, loop.y) || 1;
    const distance = spread[lobe]! * SPREAD_DISTANCE;

    return { x: (loop.x / length) * distance, y: (loop.y / length) * distance };
  };

  const orbit = (lobe: number, along: number): Point => {
    const point = pointOn(loops[lobe % count]!, along, ORBIT_SCALE);
    const push = pushOf(lobe % count);
    const x = point.x + push.x;
    const y = point.y + push.y;

    return {
      x: centre.x + (x * Math.cos(outerAngle) - y * Math.sin(outerAngle)) * outerUnit,
      y: centre.y + (x * Math.sin(outerAngle) + y * Math.cos(outerAngle)) * outerUnit,
    };
  };

  const edge = (direction: number): Point => ({
    x: centre.x + far * Math.cos(direction),
    y: centre.y + far * Math.sin(direction),
  });

  return { base, bob, gain, unit, angle, centre, pushOf, orbit, edge };
};
