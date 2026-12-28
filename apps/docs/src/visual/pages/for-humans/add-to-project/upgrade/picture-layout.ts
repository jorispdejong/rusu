import type { Point } from '@/figure/look/point';
import type { EngineLayout } from '@/visual/pages/for-humans/add-to-project/source-and-project/engine';
import type { SourceLayout } from '@/visual/pages/for-humans/add-to-project/source-and-project/source';

export type PictureLayout = { source: SourceLayout; chip: Point; engine: EngineLayout };

export const WIDE_PICTURE: PictureLayout = {
  source: {
    place: { x: 20, y: 14, width: 260, height: 236 },
    outline: { x: 36, y: 62, width: 228, height: 172 },
    rows: {
      1: { x: 48, y: 184, width: 204 },
      2: { x: 48, y: 138, width: 204 },
      3: { x: 48, y: 92, width: 204 },
    },
  },
  chip: { x: 20, y: 268 },
  engine: {
    band: { x: 330, y: 64, width: 370, height: 58 },
    blocks: [
      { x: 340, y: 75, width: 110 },
      { x: 460, y: 75, width: 110 },
      { x: 580, y: 75, width: 110 },
    ],
    versionAt: { x: 614, y: 68 },
    editedAt: { x: 492, y: 127 },
  },
};

export const TALL_PICTURE: PictureLayout = {
  source: {
    place: { x: 6, y: 6, width: 348, height: 126 },
    outline: { x: 20, y: 56, width: 320, height: 66 },
    rows: {
      1: { x: 30, y: 71, width: 96 },
      2: { x: 132, y: 71, width: 96 },
      3: { x: 234, y: 71, width: 96 },
    },
  },
  chip: { x: 6, y: 146 },
  engine: {
    band: { x: 20, y: 252, width: 320, height: 58 },
    blocks: [
      { x: 30, y: 263, width: 96 },
      { x: 132, y: 263, width: 96 },
      { x: 234, y: 263, width: 96 },
    ],
    versionAt: { x: 262, y: 256 },
    editedAt: { x: 164, y: 315 },
  },
};
