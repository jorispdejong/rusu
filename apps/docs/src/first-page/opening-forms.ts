import { CYAN, INK, MINT, type Tone, WHITE, mixRgb } from '@rusu/ui/mark/colour';
import { type Form, form } from '@rusu/ui/mark/forms';

const toneOf = (depth: number, body: number, light: number): Tone => [
  { at: 0, colour: mixRgb(INK, CYAN, depth) },
  { at: 0.32, colour: mixRgb(CYAN, INK, body) },
  { at: 0.68, colour: mixRgb(CYAN, MINT, light) },
  { at: 1, colour: mixRgb(MINT, WHITE, 0.6) },
];

export const FORMS: Form[] = [
  form(3, [0.36, 8, 0.6, 0.4, 34], toneOf(0.3, 0.28, 0.55)),
  form(4, [0.38, 10, 0.6, 0.36, 38], toneOf(0.22, 0.42, 0.35)),
  form(5, [0.4, 12, 0.58, 0.33, 42], toneOf(0.4, 0.2, 0.75)),
  form(6, [0.42, 14, 0.56, 0.3, 46], toneOf(0.26, 0.36, 0.5)),
];
