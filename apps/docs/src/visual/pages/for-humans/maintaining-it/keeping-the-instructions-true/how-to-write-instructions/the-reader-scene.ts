import type { Leg } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { SheetSpot } from '@/figure/drawings/sheet-layout';
import type { Box, Point } from '@/figure/look/point';
import { cardBox } from '@/visual/pages/for-humans/parts';

export const TRASH = 'TRASH.md';

export type Layout = {
  width: number;
  height: number;
  sheet: SheetSpot;
  trash: Point;
  unread: Point[];
  unreadCaps: Point;
  unreadCapsAnchor: 'start' | 'end';
  caption: Point;
  captionAnchor: 'middle' | 'end';
  link: (box: Box, card: Point) => Bend;
  legs: (box: Box) => Leg[];
  from: Point;
  exit: Point;
  pools: PoolSpot[];
};

export const WIDE: Layout = {
  width: 940,
  height: 420,
  sheet: { x: 130, y: 40, width: 500 },
  trash: { x: 712, y: 300 },
  unread: [
    { x: 712, y: 64 },
    { x: 712, y: 128 },
    { x: 712, y: 192 },
  ],
  unreadCaps: { x: 712, y: 40 },
  unreadCapsAnchor: 'start',
  caption: { x: 380, y: 376 },
  captionAnchor: 'middle',
  link: (box, card) => ({
    from: { x: box.x + box.width + 14, y: box.y + box.height / 2 },
    to: { x: card.x - 10, y: card.y + cardBox(card, TRASH).height / 2 },
    via: { x: 676, y: box.y + box.height / 2 },
  }),
  legs: box => [
    { to: { x: 84, y: 170 }, via: { x: 10, y: 176 } },
    { to: { x: 112, y: 24 }, via: { x: 72, y: 90 } },
    { to: { x: 652, y: 24 }, via: { x: 382, y: -12 } },
    { to: { x: 652, y: box.y + box.height / 2 + 44 }, via: { x: 690, y: 200 } },
    { to: { x: 680, y: 372 }, via: { x: 640, y: 380 } },
  ],
  from: { x: -60, y: 170 },
  exit: { x: 560, y: 480 },
  pools: [
    { at: { x: 380, y: 170 }, r: 330, colour: 'mint', strength: 1 },
    { at: { x: 800, y: 200 }, r: 220, colour: 'cyan', strength: 0.4 },
  ],
};

export const TALL: Layout = {
  width: 360,
  height: 650,
  sheet: { x: 46, y: 50, width: 300 },
  trash: { x: 56, y: 468 },
  unread: [
    { x: 206, y: 468 },
    { x: 56, y: 530 },
    { x: 56, y: 592 },
  ],
  unreadCaps: { x: 346, y: 452 },
  unreadCapsAnchor: 'end',
  caption: { x: 346, y: 406 },
  captionAnchor: 'end',
  link: (box, card) => ({
    from: { x: box.x + 36, y: box.y + box.height + 22 },
    to: { x: card.x + cardBox(card, TRASH).width / 2, y: card.y - 10 },
    via: { x: 100, y: 420 },
  }),
  legs: box => [
    { to: { x: 24, y: 30 }, via: { x: 24, y: 0 } },
    { to: { x: 24, y: 100 }, via: { x: 10, y: 66 } },
    { to: { x: 24, y: 230 }, via: { x: 6, y: 165 } },
    { to: { x: 24, y: box.y + box.height / 2 }, via: { x: 6, y: 300 } },
    { to: { x: 24, y: 490 }, via: { x: 10, y: 430 } },
  ],
  from: { x: 24, y: -50 },
  exit: { x: -50, y: 560 },
  pools: [
    { at: { x: 180, y: 220 }, r: 300, colour: 'mint', strength: 1 },
    { at: { x: 200, y: 540 }, r: 160, colour: 'cyan', strength: 0.4 },
  ],
};
