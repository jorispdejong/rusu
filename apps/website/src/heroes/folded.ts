import type { Shape } from '@/mark/geometry';

const FOLDED_OFFSET_SHARE = 0.12;
const FOLDED_SIZE_SHARE = 0.42;
const FOLDED_TWIST_DEGREES = 60;

export const foldedOf = (shape: Shape): Shape => ({
  offset: shape.offset * FOLDED_OFFSET_SHARE,
  swing: shape.swing,
  long: shape.long * FOLDED_SIZE_SHARE,
  short: shape.long * FOLDED_SIZE_SHARE,
  twist: shape.twist + FOLDED_TWIST_DEGREES,
});
