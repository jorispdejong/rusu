import type { Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import { capsuleBox } from '@/figure/drawings/plan-tree';
import type { PoolSpot } from '@/figure/drawings/pool';
import { type SheetSpot, lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { middleY } from '@/figure/look/point';
import type { Box, Point } from '@/figure/look/point';
import { BLOCK_HEIGHT } from '@/visual/pages/for-humans/block';
import { exampleLabel } from '@/visual/pages/for-humans/example';
import { type Row, openPlan } from '@/visual/pages/for-humans/parts';

import { CONVENTION_LINES, LINES, ROOT_LINK, RUNBOOK_LINK } from './project-md-story';

const ENGINE_HEIGHT = 62;
const ENGINE_PART_DROP = 15;

export type ProjectMdScene = {
  width: number;
  height: number;
  sheet: SheetSpot;
  committed: Point;
  engine: { outline: Box; rows: Row[]; note: Point };
  plans: { outline: Box; root: Point; link: Bend };
  runbook: { row: Row; link: Bend; note: Point };
  conventions: { outline: Box; rows: Row[]; links: Bend[] };
  reader: Route;
  pools: PoolSpot[];
};

export const rootPlanAt = (at: Point) => openPlan('root', exampleLabel('root'), at);

const wideScene = (): ProjectMdScene => {
  const sheet = { x: 70, y: 46, width: 480 };
  const boxes = lineBoxes(sheet, LINES);
  const engineTop = sheet.y + sheetHeight(sheet, LINES) + 40;
  const link = boxes[ROOT_LINK]!;
  const runbookLink = boxes[RUNBOOK_LINK]!;
  const conventionBoxes = CONVENTION_LINES.map(index => boxes[index]!);
  const root = { x: 770, y: 100 };
  const rootLeft = capsuleBox(rootPlanAt(root)).x;
  const rowX = 650;
  const rows = conventionBoxes.map(box => ({ x: rowX, y: middleY(box) - BLOCK_HEIGHT / 2, width: 240 }));
  return {
    width: 940,
    height: engineTop + ENGINE_HEIGHT + 24,
    sheet,
    committed: { x: 88, y: 32 },
    engine: {
      outline: { x: 70, y: engineTop, width: 480, height: ENGINE_HEIGHT },
      rows: [86, 316].map(x => ({ x, y: engineTop + ENGINE_PART_DROP, width: 218 })),
      note: { x: 566, y: engineTop + 38 },
    },
    plans: {
      outline: { x: 630, y: 70, width: 280, height: 80 },
      root,
      link: {
        from: { x: link.x + link.width, y: middleY(link) },
        to: { x: rootLeft, y: root.y + 15 },
        via: { x: 640, y: middleY(link) },
      },
    },
    runbook: {
      row: { x: rowX, y: middleY(runbookLink) - BLOCK_HEIGHT / 2, width: 240 },
      link: {
        from: { x: runbookLink.x + runbookLink.width, y: middleY(runbookLink) },
        to: { x: rowX, y: middleY(runbookLink) },
        via: { x: (runbookLink.x + runbookLink.width + rowX) / 2, y: middleY(runbookLink) },
      },
      note: { x: rowX + 12, y: middleY(runbookLink) + 42 },
    },
    conventions: {
      outline: { x: 630, y: (rows[0]?.y ?? 0) - 22, width: 280, height: 124 },
      rows,
      links: conventionBoxes.map((box, index) => ({
        from: { x: box.x + box.width, y: middleY(box) },
        to: { x: rowX, y: middleY(box) },
        via: { x: (box.x + box.width + rowX) / 2, y: middleY(box) + (index === 0 ? -1 : 1) },
      })),
    },
    reader: { from: { x: -40, y: 260 }, legs: [{ to: { x: 40, y: 90 }, tag: 'below' }], exit: { x: -40, y: 420 } },
    pools: [
      { at: { x: 310, y: 210 }, r: 280, colour: 'cyan' },
      { at: { x: 770, y: 250 }, r: 220, colour: 'mint' },
    ],
  };
};

const tallScene = (): ProjectMdScene => {
  const sheet = { x: 12, y: 216, width: 336 };
  const sheetBottom = sheet.y + sheetHeight(sheet, LINES);
  const outlineTop = sheetBottom + 34;
  const engineTop = outlineTop + 124 + 34;
  const root = { x: 290, y: 32 };
  const runbookX = 60;
  return {
    width: 360,
    height: engineTop + ENGINE_HEIGHT + 40,
    sheet,
    committed: { x: 96, y: 200 },
    engine: {
      outline: { x: 12, y: engineTop, width: 336, height: ENGINE_HEIGHT },
      rows: [24, 184].map(x => ({ x, y: engineTop + ENGINE_PART_DROP, width: 152 })),
      note: { x: 30, y: engineTop + ENGINE_HEIGHT + 22 },
    },
    plans: {
      outline: { x: 12, y: 14, width: 336, height: 66 },
      root,
      link: { from: { x: root.x, y: sheet.y }, to: { x: root.x, y: 62 }, via: { x: root.x, y: 139 } },
    },
    runbook: {
      row: { x: 12, y: 98, width: 214 },
      link: { from: { x: runbookX, y: sheet.y }, to: { x: runbookX, y: 134 }, via: { x: runbookX, y: 175 } },
      note: { x: 96, y: 158 },
    },
    conventions: {
      outline: { x: 12, y: outlineTop, width: 336, height: 124 },
      rows: [
        { x: 24, y: outlineTop + 22, width: 312 },
        { x: 24, y: outlineTop + 68, width: 312 },
      ],
      links: [{ from: { x: 180, y: sheetBottom }, to: { x: 180, y: outlineTop + 22 }, via: { x: 180, y: outlineTop } }],
    },
    reader: { from: { x: 400, y: 140 }, legs: [{ to: { x: 326, y: 184 }, tag: 'above' }], exit: { x: 400, y: 340 } },
    pools: [
      { at: { x: 180, y: 300 }, r: 280, colour: 'cyan' },
      { at: { x: 180, y: 600 }, r: 200, colour: 'mint' },
    ],
  };
};

export const PROJECT_MD_SCENES = { wide: wideScene(), tall: tallScene() } as const;
