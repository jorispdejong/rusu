import type { Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import { SHEET_HEAD, type SheetSpot, lineBoxes, sheetBox, sheetHeight } from '@/figure/drawings/sheet-layout';
import { middleY } from '@/figure/look/point';
import type { Box, Point } from '@/figure/look/point';

import { ISSUES_LINE, ISSUES_RULES, MANUAL_LINES, OPEN_RULE, TESTING_LINE } from './owned-story';

const SHEET_WIDTH = 300;

export type OwnedScene = {
  width: number;
  height: number;
  manual: SheetSpot;
  library: Box;
  template: SheetSpot;
  outline: Box;
  testing: SheetSpot;
  issues: SheetSpot;
  outside: Box;
  tool: Point;
  user: Point;
  choice: Point;
  links: Bend[];
  taken: Bend;
  toTool: Bend;
  editor: Route;
  remover: Route;
  pools: PoolSpot[];
};

const wideScene = (): OwnedScene => {
  const manual = { x: 20, y: 24, width: 330 };
  const boxes = lineBoxes(manual, MANUAL_LINES);
  const template = { x: 35, y: 290, width: SHEET_WIDTH };
  const testing = { x: 395, y: 72, width: SHEET_WIDTH };
  const issues = { x: 395, y: 210, width: SHEET_WIDTH };
  const issuesRule = lineBoxes(issues, ISSUES_RULES)[0]!;
  const tool = { x: 764, y: middleY(issuesRule) - 22 };
  const testingLine = boxes[TESTING_LINE]!;
  const issuesLine = boxes[ISSUES_LINE]!;
  const templateBox = sheetBox(template, OPEN_RULE);
  return {
    width: 940,
    height: 476,
    manual,
    library: { x: 20, y: 244, width: 330, height: templateBox.height + 70 },
    template,
    outline: { x: 380, y: 40, width: 330, height: 306 },
    testing,
    issues,
    outside: { x: 744, y: tool.y - 52, width: 176, height: 118 },
    tool,
    user: { x: 800, y: 400 },
    choice: { x: 754, y: 436 },
    links: [
      {
        from: { x: testingLine.x + testingLine.width, y: middleY(testingLine) },
        to: { x: testing.x, y: testing.y + SHEET_HEAD / 2 },
        via: { x: 372, y: middleY(testingLine) },
      },
      {
        from: { x: issuesLine.x + issuesLine.width, y: middleY(issuesLine) },
        to: { x: issues.x, y: issues.y + SHEET_HEAD / 2 },
        via: { x: 372, y: middleY(issuesLine) },
      },
    ],
    taken: {
      from: { x: template.x + SHEET_WIDTH, y: middleY(templateBox) },
      to: { x: testing.x, y: testing.y + 80 },
      via: { x: 374, y: 300 },
    },
    toTool: {
      from: { x: issuesRule.x + issuesRule.width, y: middleY(issuesRule) },
      to: { x: tool.x, y: middleY(issuesRule) },
      via: { x: (issuesRule.x + issuesRule.width + tool.x) / 2, y: middleY(issuesRule) + 1 },
    },
    editor: {
      from: { x: -40, y: 150 },
      legs: [
        { to: { x: 724, y: 98 }, via: { x: 380, y: -40 }, tag: 'right' },
        { to: { x: 744, y: 400 }, via: { x: 726, y: 250 }, tag: 'left' },
      ],
    },
    remover: {
      from: { x: 990, y: 470 },
      legs: [{ to: { x: 870, y: 400 }, tag: 'above' }],
    },
    pools: [
      { at: { x: 190, y: 180 }, r: 240, colour: 'cyan' },
      { at: { x: 560, y: 220 }, r: 260, colour: 'mint' },
      { at: { x: 190, y: 360 }, r: 200, colour: 'blue' },
    ],
  };
};

const tallScene = (): OwnedScene => {
  const manual = { x: 12, y: 12, width: 336 };
  const manualBottom = manual.y + sheetHeight(manual, MANUAL_LINES);
  const libraryTop = manualBottom + 20;
  const template = { x: 24, y: libraryTop + 46, width: 312 };
  const templateBox = sheetBox(template, OPEN_RULE);
  const libraryBottom = templateBox.y + templateBox.height + 18;
  const outlineTop = libraryBottom + 22;
  const testing = { x: 24, y: outlineTop + 24, width: 312 };
  const testingBox = sheetBox(testing, OPEN_RULE);
  const issues = { x: 24, y: testingBox.y + testingBox.height + 16, width: 312 };
  const issuesBox = sheetBox(issues, ISSUES_RULES);
  const outlineBottom = issuesBox.y + issuesBox.height + 16;
  const outsideTop = outlineBottom + 22;
  const tool = { x: 200, y: outsideTop + 8 };
  const userRow = outsideTop + 100;
  return {
    width: 360,
    height: userRow + 84,
    manual,
    library: { x: 12, y: libraryTop, width: 336, height: libraryBottom - libraryTop },
    template,
    outline: { x: 12, y: outlineTop, width: 336, height: outlineBottom - outlineTop },
    testing,
    issues,
    outside: { x: 12, y: outsideTop, width: 336, height: 60 },
    tool,
    user: { x: 180, y: userRow },
    choice: { x: 134, y: userRow + 36 },
    links: [],
    taken: {
      from: { x: 180, y: templateBox.y + templateBox.height },
      to: { x: 180, y: testing.y },
      via: { x: 180, y: outlineTop },
    },
    toTool: {
      from: { x: 262, y: issuesBox.y + issuesBox.height },
      to: { x: 262, y: tool.y },
      via: { x: 262, y: outsideTop },
    },
    editor: {
      from: { x: -40, y: outlineTop + 60 },
      legs: [
        { to: { x: 326, y: outlineTop + 10 }, via: { x: 160, y: outlineTop - 30 }, tag: 'left' },
        { to: { x: 110, y: userRow }, via: { x: -20, y: outlineBottom }, tag: 'left' },
      ],
    },
    remover: {
      from: { x: 400, y: userRow + 20 },
      legs: [{ to: { x: 250, y: userRow }, tag: 'right' }],
    },
    pools: [
      { at: { x: 180, y: 160 }, r: 220, colour: 'cyan' },
      { at: { x: 180, y: outlineTop + 140 }, r: 240, colour: 'mint' },
      { at: { x: 180, y: libraryTop + 80 }, r: 180, colour: 'blue' },
    ],
  };
};

export const OWNED_SCENES = { wide: wideScene(), tall: tallScene() } as const;
