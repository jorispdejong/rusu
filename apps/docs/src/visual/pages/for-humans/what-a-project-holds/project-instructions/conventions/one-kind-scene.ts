import type { Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import { SHEET_HEAD, type SheetSpot, lineBoxes, sheetBox, sheetHeight } from '@/figure/drawings/sheet-layout';
import { middleY } from '@/figure/look/point';
import type { Box, Point } from '@/figure/look/point';

import { ISSUES_LINE, ISSUES_RULES, MANUAL_LINES, TESTING_LINE, TESTING_RULES } from './one-kind-story';

const CONVENTION_WIDTH = 300;

export type OneKindScene = {
  width: number;
  height: number;
  moment: SheetSpot;
  manual: SheetSpot;
  outline: Box;
  testing: SheetSpot;
  issues: SheetSpot;
  outside: Box;
  tool: Point;
  links: Bend[];
  toTool: Bend;
  reader: Route;
  pools: PoolSpot[];
};

const wideScene = (): OneKindScene => {
  const manual = { x: 40, y: 106, width: 330 };
  const boxes = lineBoxes(manual, MANUAL_LINES);
  const testing = { x: 436, y: 52, width: CONVENTION_WIDTH };
  const issues = { x: 436, y: 228, width: CONVENTION_WIDTH };
  const testingLine = boxes[TESTING_LINE]!;
  const issuesLine = boxes[ISSUES_LINE]!;
  const firstRule = lineBoxes(issues, ISSUES_RULES)[0]!;
  const tool = { x: 790, y: middleY(firstRule) - 22 };
  return {
    width: 940,
    height: 424,
    moment: { x: 70, y: 16, width: 300, isNote: true },
    manual,
    outline: { x: 420, y: 30, width: 332, height: 376 },
    testing,
    issues,
    outside: { x: 774, y: tool.y - 52, width: 152, height: 118 },
    tool,
    links: [
      {
        from: { x: testingLine.x + testingLine.width, y: middleY(testingLine) },
        to: { x: testing.x, y: testing.y + SHEET_HEAD / 2 },
        via: { x: 410, y: middleY(testingLine) },
      },
      {
        from: { x: issuesLine.x + issuesLine.width, y: middleY(issuesLine) },
        to: { x: issues.x, y: issues.y + SHEET_HEAD / 2 },
        via: { x: 410, y: middleY(issuesLine) },
      },
    ],
    toTool: {
      from: { x: firstRule.x + firstRule.width, y: middleY(firstRule) },
      to: { x: tool.x, y: middleY(firstRule) },
      via: { x: (firstRule.x + firstRule.width + tool.x) / 2, y: middleY(firstRule) + 1 },
    },
    reader: {
      from: { x: -40, y: 49 },
      legs: [
        { to: { x: 42, y: 49 }, tag: 'below' },
        { to: { x: 776, y: 112 }, via: { x: 560, y: 4 }, tag: 'right' },
      ],
      exit: { x: 990, y: 40 },
    },
    pools: [
      { at: { x: 200, y: 200 }, r: 240, colour: 'cyan' },
      { at: { x: 600, y: 220 }, r: 280, colour: 'mint' },
    ],
  };
};

const tallScene = (): OneKindScene => {
  const manual = { x: 12, y: 96, width: 336 };
  const manualBottom = manual.y + sheetHeight(manual, MANUAL_LINES);
  const outlineTop = manualBottom + 26;
  const testing = { x: 30, y: outlineTop + 22, width: CONVENTION_WIDTH };
  const testingBox = sheetBox(testing, TESTING_RULES);
  const issues = { x: 30, y: testingBox.y + testingBox.height + 16, width: CONVENTION_WIDTH };
  const issuesBox = sheetBox(issues, ISSUES_RULES);
  const outlineBottom = issuesBox.y + issuesBox.height + 16;
  const outsideTop = outlineBottom + 20;
  const tool = { x: 200, y: outsideTop + 8 };
  return {
    width: 360,
    height: outsideTop + 76,
    moment: { x: 60, y: 12, width: 288, isNote: true },
    manual,
    outline: { x: 12, y: outlineTop, width: 336, height: outlineBottom - outlineTop },
    testing,
    issues,
    outside: { x: 12, y: outsideTop, width: 336, height: 60 },
    tool,
    links: [{ from: { x: 180, y: manualBottom }, to: { x: 180, y: outlineTop + 12 }, via: { x: 180, y: outlineTop } }],
    toTool: {
      from: { x: 266, y: issuesBox.y + issuesBox.height },
      to: { x: 266, y: tool.y },
      via: { x: 266, y: outsideTop },
    },
    reader: {
      from: { x: -40, y: 45 },
      legs: [
        { to: { x: 30, y: 45 }, tag: 'below' },
        { to: { x: 336, y: outlineTop - 4 }, via: { x: 380, y: 200 }, tag: 'left' },
      ],
      exit: { x: 400, y: outlineTop + 120 },
    },
    pools: [
      { at: { x: 180, y: 200 }, r: 220, colour: 'cyan' },
      { at: { x: 180, y: 520 }, r: 280, colour: 'mint' },
    ],
  };
};

export const ONE_KIND_SCENES = { wide: wideScene(), tall: tallScene() } as const;
