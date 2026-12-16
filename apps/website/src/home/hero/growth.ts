import { formBetween, mix } from '@rusu/ui/mark/blend';
import type { Form } from '@rusu/ui/mark/forms';
import { reachOf } from '@rusu/ui/mark/geometry';
import { clamp, smooth } from '@rusu/ui/scene/scene';

import { FINISHED_MARK, LADDER, LAYER_TONES } from '@/home/hero/ladder';
import { BUILD_MILESTONES, SCALE_MILESTONES, SEED_MILESTONE } from '@/home/hero/milestones';

const MORPH_SECONDS = 2.2;
const SEED_SECONDS = 3.4;
const PEAK_HOLD_SECONDS = 5;

export interface GrowthMoment {
  form: Form;
  formReach: number;
  layerShares: number[];
  seedShare: number;
}

export interface Growth {
  finish: () => void;
  startOverOnceSeeded: (seconds: number) => boolean;
  isSeeding: () => boolean;
  canTakeStep: (seconds: number) => boolean;
  takeStep: (seconds: number) => string;
  momentAt: (seconds: number) => GrowthMoment;
}

export const createGrowth = (): Growth => {
  let steps = 0;
  let from: Form = LADDER[0]!;
  let to: Form = LADDER[0]!;
  let morphStarted = -Infinity;
  let layersStarted = LAYER_TONES.map(() => Infinity);
  let seedStarted = Infinity;
  let busyUntil = 0;

  const isSeeding = (): boolean => seedStarted !== Infinity;

  return {
    finish: () => {
      from = FINISHED_MARK;
      to = FINISHED_MARK;
    },

    startOverOnceSeeded: seconds => {
      if (seconds - seedStarted < SEED_SECONDS) return false;
      steps = 0;
      from = LADDER[0]!;
      to = LADDER[0]!;
      morphStarted = -Infinity;
      layersStarted = LAYER_TONES.map(() => Infinity);
      seedStarted = Infinity;
      busyUntil = seconds;

      return true;
    },

    isSeeding,

    canTakeStep: seconds => seconds > busyUntil && !isSeeding(),

    takeStep: seconds => {
      steps += 1;
      busyUntil = seconds + MORPH_SECONDS;
      const layer = steps - LADDER.length;

      if (layer < 0) {
        from = to;
        to = LADDER[steps]!;
        morphStarted = seconds;

        return BUILD_MILESTONES[steps - 1]!;
      }
      if (layer < LAYER_TONES.length) {
        layersStarted[layer] = seconds;
        if (layer === LAYER_TONES.length - 1) busyUntil = seconds + PEAK_HOLD_SECONDS;

        return SCALE_MILESTONES[layer]!;
      }
      seedStarted = seconds;

      return SEED_MILESTONE;
    },

    momentAt: seconds => {
      const share = smooth(clamp((seconds - morphStarted) / MORPH_SECONDS));

      return {
        form: formBetween(from, to, share, seconds),
        formReach: mix(reachOf(from.member.shape), reachOf(to.member.shape), share),
        layerShares: layersStarted.map(started => smooth(clamp((seconds - started) / MORPH_SECONDS))),
        seedShare: smooth(clamp((seconds - seedStarted) / SEED_SECONDS)),
      };
    },
  };
};
