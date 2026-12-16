import { mix } from '@rusu/ui/mark/blend';
import { type ThemeColours, paint } from '@rusu/ui/mark/colour';
import { FULL_TURN, reachOf } from '@rusu/ui/mark/geometry';
import { paintLines, paintMark } from '@rusu/ui/mark/paint-mark';
import { clamp } from '@rusu/ui/scene/scene';

import type { GrowthMoment } from '@/home/hero/growth';
import { LADDER, LAYER_TONES } from '@/home/hero/ladder';
import { HOME_REACH, LAYER_RATIO, LAYER_TURN, type Pose } from '@/home/hero/pose';

const SHADOW_HEIGHT_SHARE = 0.78;
const LAYER_APPEARS_BY = 0.4;
const SEED_SWELL = 0.3;
const SMALLEST_DRAWN_PIXELS = 5;
const LINE_WIDTH = 0.024;

export const paintShadow = (
  context: CanvasRenderingContext2D,
  { base, bob, gain }: Pose,
  theme: ThemeColours,
  width: number,
  height: number,
): void => {
  context.save();
  context.translate(width / 2, height * SHADOW_HEIGHT_SHARE);
  context.scale(base * gain * (0.8 - bob * 0.06), base * 0.1);
  const shadow = context.createRadialGradient(0, 0, 0, 0, 0, 1);
  shadow.addColorStop(0, paint(theme.shadow, theme.shadowStrength * (1 - bob * 0.2)));
  shadow.addColorStop(1, paint(theme.shadow, 0));
  context.fillStyle = shadow;
  context.beginPath();
  context.arc(0, 0, 1, 0, FULL_TURN);
  context.fill();
  context.restore();
};

const paintLayeredMark = (
  context: CanvasRenderingContext2D,
  { form, layerShares, seedShare }: GrowthMoment,
  { unit, pushOf }: Pose,
  spread: readonly number[],
): void => {
  const layers = layerShares.filter(share => share > 0).length;
  const glowOf = (lobe: number): number => 0.3 + spread[lobe]! * 0.35;
  context.save();
  context.globalAlpha = 1 - seedShare;
  context.scale(unit * (1 + seedShare * SEED_SWELL), unit * (1 + seedShare * SEED_SWELL));
  for (let layer = LAYER_TONES.length - 1; layer >= 0; layer--) {
    const share = layerShares[layer]!;
    if (share <= 0) continue;
    const scale = LAYER_RATIO ** (layer + share);
    if (scale * unit < SMALLEST_DRAWN_PIXELS) break;
    const isOutermost = layer === layers - 1;
    context.save();
    context.rotate(LAYER_TURN * (layer + share));
    context.scale(scale, scale);
    paintMark(context, form.member, {
      tone: LAYER_TONES[layer]!,
      opacity: clamp(share / LAYER_APPEARS_BY),
      placeOf: isOutermost ? pushOf : undefined,
      glowOf: isOutermost ? glowOf : undefined,
    });
    context.restore();
  }
  if (unit >= SMALLEST_DRAWN_PIXELS) {
    paintMark(context, form.member, {
      tone: form.tone,
      opacity: form.fill,
      placeOf: layers === 0 ? pushOf : undefined,
      glowOf: layers === 0 ? glowOf : undefined,
    });
    paintLines(context, form.member, { tone: form.tone, rings: form.rings, echo: form.echo, width: LINE_WIDTH });
  }
  context.restore();
};

const paintSeed = (context: CanvasRenderingContext2D, base: number, seedShare: number): void => {
  if (seedShare <= 0) return;
  const first = LADDER[0]!;
  const unit = ((base * HOME_REACH) / reachOf(first.member.shape)) * mix(0.12, 1, seedShare);
  context.globalAlpha = seedShare;
  context.scale(unit, unit);
  paintLines(context, first.member, { tone: first.tone, rings: first.rings, echo: 0, width: LINE_WIDTH });
};

export const paintGrowth = (
  context: CanvasRenderingContext2D,
  moment: GrowthMoment,
  pose: Pose,
  spread: readonly number[],
): void => {
  context.save();
  context.translate(pose.centre.x, pose.centre.y);
  context.rotate(pose.angle);
  paintLayeredMark(context, moment, pose, spread);
  paintSeed(context, pose.base, moment.seedShare);
  context.restore();
};
