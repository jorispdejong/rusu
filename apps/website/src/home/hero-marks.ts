import type { StaticImageData } from 'next/image';

import ember from '@rusu/brand/logo/explorations/c-ember.svg';
import oneHuePerLoop from '@rusu/brand/logo/explorations/c-four.svg';
import plum from '@rusu/brand/logo/explorations/c-plum.svg';
import dusk from '@rusu/brand/logo/explorations/c-sunset.svg';
import threeLoops from '@rusu/brand/logo/explorations/f-n3.svg';
import eightLoops from '@rusu/brand/logo/explorations/f-n8.svg';
import slimLoops from '@rusu/brand/logo/explorations/f-twist0.svg';
import contours from '@rusu/brand/logo/explorations/l-contour.svg';
import cutPaper from '@rusu/brand/logo/explorations/l-cut-colour.svg';
import echo from '@rusu/brand/logo/explorations/l-echo.svg';
import projectThree from '@rusu/brand/logo/var-01.svg';
import projectFour from '@rusu/brand/logo/var-12.svg';
import projectRings from '@rusu/brand/logo/var-rings-09.svg';

export interface HeroMark {
  name: string;
  image: StaticImageData;
  left: number;
  top: number;
  size: number;
  degrees: number;
  isInkDrawing?: boolean;
}

export interface NarrowHeroMark {
  name: string;
  image: StaticImageData;
  leftPercent: number;
  topPercent: number;
  size: number;
  degrees: number;
  isInkDrawing?: boolean;
}

export const HERO_MARKS: HeroMark[] = [
  { name: 'slim loops', image: slimLoops, left: 1000, top: 133, size: 60, degrees: -10 },
  { name: 'beside the prompt', image: projectFour, left: 318, top: 528, size: 64, degrees: -8 },
  { name: 'three, shaded', image: projectThree, left: 1010, top: 730, size: 56, degrees: 40 },
  { name: 'contours', image: contours, left: -70, top: 640, size: 320, degrees: -12, isInkDrawing: true },
  { name: 'echo', image: echo, left: 1170, top: 120, size: 250, degrees: 18, isInkDrawing: true },
  { name: 'rings', image: projectRings, left: 120, top: 260, size: 160, degrees: 14, isInkDrawing: true },
  { name: 'ember', image: ember, left: 1200, top: 670, size: 120, degrees: -24 },
  { name: 'dusk', image: dusk, left: 330, top: 125, size: 84, degrees: -20 },
  { name: 'eight', image: eightLoops, left: 1290, top: 460, size: 70, degrees: 12 },
  { name: 'plum', image: plum, left: 70, top: 160, size: 52, degrees: 10 },
  { name: 'one hue per loop', image: oneHuePerLoop, left: 820, top: 815, size: 76, degrees: 22 },
  { name: 'three loops', image: threeLoops, left: 636, top: 118, size: 46, degrees: 25 },
  { name: 'cut paper', image: cutPaper, left: 470, top: 790, size: 58, degrees: -30 },
];

export const NARROW_HERO_MARKS: NarrowHeroMark[] = [
  { name: 'dusk', image: dusk, leftPercent: 7, topPercent: 12, size: 44, degrees: -20 },
  { name: 'three loops', image: threeLoops, leftPercent: 46, topPercent: 17, size: 30, degrees: 25 },
  { name: 'beside the prompt', image: projectFour, leftPercent: 80, topPercent: 11, size: 46, degrees: -8 },
  { name: 'ember', image: ember, leftPercent: 9, topPercent: 82, size: 52, degrees: -24 },
  { name: 'one hue per loop', image: oneHuePerLoop, leftPercent: 48, topPercent: 88, size: 38, degrees: 22 },
  { name: 'rings', image: projectRings, leftPercent: 72, topPercent: 77, size: 76, degrees: 14, isInkDrawing: true },
];
