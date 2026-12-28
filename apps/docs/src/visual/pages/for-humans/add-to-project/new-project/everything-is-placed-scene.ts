import type { Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

import type { ChatLayout } from './chat-layout';
import { type FilesLayout, TALL_FILES, WIDE_FILES } from './project-files';

export type PlacedScene = {
  width: number;
  height: number;
  chat: ChatLayout;
  files: FilesLayout;
  conflict: Row[];
  agent: { atInstall: Point; atExisting: Point; atTemplates: Point };
};

export const WIDE: PlacedScene = {
  width: 940,
  height: 456,
  chat: { box: { x: 20, y: 14, width: 310, height: 428 }, gap: 16, earlierRoom: 108 },
  conflict: [
    { x: 576, y: 270, width: 230 },
    { x: 576, y: 324, width: 230 },
  ],
  files: WIDE_FILES,
  agent: {
    atInstall: { x: 844, y: 288 },
    atExisting: { x: 858, y: 126 },
    atTemplates: { x: 866, y: 196 },
  },
};

export const TALL: PlacedScene = {
  width: 360,
  height: 1086,
  chat: { box: { x: 6, y: 6, width: 348, height: 404 }, gap: 12, earlierRoom: 100 },
  conflict: [
    { x: 48, y: 862, width: 206 },
    { x: 48, y: 922, width: 206 },
  ],
  files: TALL_FILES,
  agent: {
    atInstall: { x: 290, y: 880 },
    atExisting: { x: 180, y: 536 },
    atTemplates: { x: 306, y: 680 },
  },
};
