import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

import type { ChatLayout } from './chat-layout';

export type MessageScene = {
  width: number;
  height: number;
  chat: ChatLayout;
  docs: { place: Box; pages: Row[]; agent: Point };
  machine: { place: Box; rusu: Row; rusuAgent: Point; tools: Box; toolRows: Row[]; toolsAgent: Point };
  project: { place: Box; chip: Point };
};

export const WIDE: MessageScene = {
  width: 940,
  height: 408,
  chat: { box: { x: 20, y: 14, width: 310, height: 380 }, gap: 24 },
  docs: {
    place: { x: 370, y: 14, width: 550, height: 110 },
    pages: [
      { x: 390, y: 68, width: 186 },
      { x: 586, y: 68, width: 142 },
      { x: 738, y: 68, width: 162 },
    ],
    agent: { x: 884, y: 40 },
  },
  machine: {
    place: { x: 370, y: 148, width: 550, height: 246 },
    rusu: { x: 394, y: 204, width: 190 },
    rusuAgent: { x: 606, y: 222 },
    tools: { x: 384, y: 284, width: 210, height: 86 },
    toolRows: [
      { x: 394, y: 310, width: 58 },
      { x: 460, y: 310, width: 58 },
      { x: 526, y: 310, width: 58 },
    ],
    toolsAgent: { x: 616, y: 328 },
  },
  project: { place: { x: 652, y: 190, width: 248, height: 180 }, chip: { x: 672, y: 262 } },
};

export const TALL: MessageScene = {
  width: 360,
  height: 914,
  chat: { box: { x: 6, y: 6, width: 348, height: 294 }, gap: 14 },
  docs: {
    place: { x: 6, y: 312, width: 348, height: 154 },
    pages: [
      { x: 22, y: 364, width: 316 },
      { x: 22, y: 410, width: 152 },
      { x: 182, y: 410, width: 156 },
    ],
    agent: { x: 326, y: 338 },
  },
  machine: {
    place: { x: 6, y: 488, width: 348, height: 418 },
    rusu: { x: 22, y: 542, width: 256 },
    rusuAgent: { x: 306, y: 560 },
    tools: { x: 22, y: 606, width: 256, height: 78 },
    toolRows: [
      { x: 34, y: 628, width: 70 },
      { x: 115, y: 628, width: 70 },
      { x: 196, y: 628, width: 70 },
    ],
    toolsAgent: { x: 306, y: 646 },
  },
  project: { place: { x: 22, y: 710, width: 316, height: 176 }, chip: { x: 46, y: 780 } },
};
