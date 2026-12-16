import { DEEP, LAGOON, SEA, TIDE, type Tone } from '@rusu/ui/mark/colour';
import { type Form, form } from '@rusu/ui/mark/forms';
import { HOME } from '@rusu/ui/mark/geometry';

const home = HOME.shape;
const HOME_VALUES: [number, number, number, number, number] = [
  home.offset,
  home.swing,
  home.long,
  home.short,
  home.twist,
];

export const FINISHED_MARK = form(4, HOME_VALUES, SEA, [1, 0, 0]);

export const LADDER: Form[] = [
  form(2, [0.2, 0, 0.5, 0.44, 10], SEA, [0, 1, 0]),
  form(3, [0.3, -6, 0.56, 0.48, 12], SEA, [0, 1, 0]),
  form(4, HOME_VALUES, SEA, [0, 1, 0]),
  FINISHED_MARK,
  form(5, [0.34, -4, 0.64, 0.5, 22], SEA, [1, 0, 0]),
  form(6, [0.37, 0, 0.6, 0.42, 30], DEEP, [1, 0, 0]),
  form(7, [0.4, 4, 0.58, 0.34, 40], TIDE, [1, 0, 0]),
  form(8, [0.43, 8, 0.56, 0.3, 50], SEA, [1, 0, 0]),
];

export const LAYER_TONES: Tone[] = [DEEP, TIDE, SEA, DEEP, LAGOON, SEA, DEEP, TIDE, DEEP, SEA];
