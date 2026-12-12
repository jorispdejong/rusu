import { type Form, form } from '@/heroes/morph/forms';
import { DEEP, SEA, TIDE } from '@/mark/colour';
import { FULL_TURN, HOME } from '@/mark/geometry';

const home = HOME.shape;
const HOME_VALUES: [number, number, number, number, number] = [
  home.offset,
  home.swing,
  home.long,
  home.short,
  home.twist,
];

export const LADDER: Form[] = [
  form(2, [0.2, 0, 0.5, 0.44, 10], SEA, [0, 1, 0]),
  form(3, [0.3, -6, 0.56, 0.48, 12], SEA, [0, 1, 0]),
  form(4, HOME_VALUES, SEA, [0, 1, 0]),
  form(4, HOME_VALUES, SEA, [1, 0, 0]),
  form(5, [0.34, -4, 0.64, 0.5, 22], SEA, [1, 0, 0]),
  form(6, [0.37, 0, 0.6, 0.42, 30], DEEP, [1, 1, 1]),
  form(7, [0.4, 4, 0.58, 0.34, 40], TIDE, [1, 1, 1]),
  form(8, [0.43, 8, 0.56, 0.3, 50], SEA, [1, 1, 1]),
];

export interface Layer {
  form: Form;
  turn: number;
}

export const LAYERS: Layer[] = [
  { form: form(8, [0.66, 8, 0.5, 0.24, 50], TIDE, [0.9, 0.6, 0]), turn: FULL_TURN / 16 },
  { form: form(8, [0.88, 8, 0.48, 0.2, 50], DEEP, [0.85, 0.6, 0]), turn: 0 },
];
