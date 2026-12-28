import type { Bend } from '@/figure/drawings/flow';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

export type ProjectScene = {
  place: Box;
  own: { outline: Box; rows: Row[] };
  engine: { outline: Box; rows: Row[]; version: Point; edited?: Point };
  arrives: Bend;
};

export type Scene = {
  width: number;
  height: number;
  first: ProjectScene;
  second: ProjectScene;
  release: Row;
};

export const WIDE: Scene = {
  width: 940,
  height: 380,
  first: {
    place: { x: 20, y: 14, width: 440, height: 282 },
    own: {
      outline: { x: 40, y: 100, width: 400, height: 56 },
      rows: [
        { x: 50, y: 110, width: 120 },
        { x: 180, y: 110, width: 120 },
        { x: 310, y: 110, width: 120 },
      ],
    },
    engine: {
      outline: { x: 40, y: 214, width: 400, height: 56 },
      rows: [
        { x: 50, y: 224, width: 120 },
        { x: 180, y: 224, width: 120 },
        { x: 310, y: 224, width: 120 },
      ],
      version: { x: 432, y: 204 },
    },
    arrives: { from: { x: 400, y: 326 }, to: { x: 240, y: 270 }, via: { x: 270, y: 326 } },
  },
  second: {
    place: { x: 480, y: 14, width: 440, height: 282 },
    own: {
      outline: { x: 500, y: 100, width: 400, height: 56 },
      rows: [
        { x: 510, y: 110, width: 120 },
        { x: 640, y: 110, width: 120 },
        { x: 770, y: 110, width: 120 },
      ],
    },
    engine: {
      outline: { x: 500, y: 214, width: 400, height: 56 },
      rows: [
        { x: 510, y: 224, width: 120 },
        { x: 640, y: 224, width: 120 },
        { x: 770, y: 224, width: 120 },
      ],
      version: { x: 892, y: 204 },
      edited: { x: 700, y: 204 },
    },
    arrives: { from: { x: 540, y: 326 }, to: { x: 700, y: 270 }, via: { x: 670, y: 326 } },
  },
  release: { x: 400, y: 318, width: 140 },
};

export const TALL: Scene = {
  width: 360,
  height: 800,
  first: {
    place: { x: 6, y: 6, width: 348, height: 330 },
    own: {
      outline: { x: 20, y: 76, width: 320, height: 100 },
      rows: [
        { x: 30, y: 88, width: 145 },
        { x: 185, y: 88, width: 145 },
        { x: 30, y: 132, width: 145 },
      ],
    },
    engine: {
      outline: { x: 20, y: 220, width: 320, height: 100 },
      rows: [
        { x: 30, y: 232, width: 145 },
        { x: 185, y: 232, width: 145 },
        { x: 30, y: 276, width: 145 },
      ],
      version: { x: 330, y: 300 },
    },
    arrives: { from: { x: 180, y: 372 }, to: { x: 180, y: 336 }, via: { x: 180, y: 354 } },
  },
  second: {
    place: { x: 6, y: 444, width: 348, height: 330 },
    own: {
      outline: { x: 20, y: 514, width: 320, height: 100 },
      rows: [
        { x: 30, y: 526, width: 145 },
        { x: 185, y: 526, width: 145 },
        { x: 30, y: 570, width: 145 },
      ],
    },
    engine: {
      outline: { x: 20, y: 658, width: 320, height: 100 },
      rows: [
        { x: 30, y: 670, width: 145 },
        { x: 185, y: 670, width: 145 },
        { x: 30, y: 714, width: 145 },
      ],
      version: { x: 330, y: 738 },
      edited: { x: 257, y: 650 },
    },
    arrives: { from: { x: 180, y: 408 }, to: { x: 180, y: 444 }, via: { x: 180, y: 426 } },
  },
  release: { x: 110, y: 372, width: 140 },
};
