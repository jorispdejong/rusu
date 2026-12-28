import type { Leg, Route } from '@/figure/agent/route';
import type { SheetLine } from '@/figure/drawings/sheet';
import { type SheetSpot, sheetHeight } from '@/figure/drawings/sheet-layout';
import type { Box, Point } from '@/figure/look/point';

import { OWN_LINES, TEMPLATE_LINES } from './owned-story';

export type OwnedScene = {
  width: number;
  height: number;
  project: Box;
  folder: Box;
  own: SheetSpot;
  library: Box;
  template: SheetSpot;
  note: Point;
  record: Point;
  agent: { from: Point; stand: Leg };
};

const PLACE_HEAD = 44;
const PLACE_NAME_DROP = 34;
const RECORD_INSET = 20;
const FOLDER_HEAD = 52;
const PAD = 16;
const GAP = 24;

export const sheetBox = (spot: SheetSpot, lines: SheetLine[]): Box => ({
  x: spot.x,
  y: spot.y,
  width: spot.width,
  height: sheetHeight(spot, lines),
});

const wideScene = (): OwnedScene => {
  const project: Box = { x: 20, y: 14, width: 420, height: 0 };
  const own: SheetSpot = { x: 56, y: project.y + PLACE_HEAD + FOLDER_HEAD, width: 348 };
  const ownBottom = own.y + sheetHeight(own, OWN_LINES);
  const folder: Box = {
    x: 36,
    y: project.y + PLACE_HEAD,
    width: 388,
    height: ownBottom + PAD - project.y - PLACE_HEAD,
  };
  const height = folder.y + folder.height + PAD - project.y;
  return {
    width: 940,
    height: project.y + height + 14,
    project: { ...project, height },
    folder,
    own,
    library: { x: 500, y: project.y, width: 420, height },
    template: { x: 536, y: own.y, width: 348 },
    note: { x: 884, y: own.y - 16 },
    record: { x: project.x + project.width - RECORD_INSET, y: project.y + PLACE_NAME_DROP },
    agent: { from: { x: 470, y: 420 }, stand: { to: { x: 470, y: 284 }, tag: 'above' } },
  };
};

const tallScene = (): OwnedScene => {
  const project: Box = { x: 6, y: 6, width: 348, height: 0 };
  const own: SheetSpot = { x: 26, y: project.y + PLACE_HEAD + FOLDER_HEAD, width: 308 };
  const ownBottom = own.y + sheetHeight(own, OWN_LINES);
  const folder: Box = {
    x: 14,
    y: project.y + PLACE_HEAD,
    width: 332,
    height: ownBottom + PAD - project.y - PLACE_HEAD,
  };
  const projectHeight = folder.y + folder.height + PAD - project.y;
  const libraryY = project.y + projectHeight + GAP;
  const template: SheetSpot = { x: 26, y: libraryY + PLACE_HEAD + 12, width: 308 };
  const libraryHeight = template.y + sheetHeight(template, TEMPLATE_LINES) + PAD - libraryY;
  return {
    width: 360,
    height: libraryY + libraryHeight + 8,
    project: { ...project, height: projectHeight },
    folder,
    own,
    library: { x: 6, y: libraryY, width: 348, height: libraryHeight },
    template,
    note: { x: 334, y: libraryY + 34 },
    record: { x: project.x + project.width - RECORD_INSET, y: project.y + PLACE_NAME_DROP },
    agent: { from: { x: -40, y: 88 }, stand: { to: { x: 320, y: 86 }, tag: 'left' } },
  };
};

export const OWNED_SCENES = { wide: wideScene(), tall: tallScene() } as const;

export const routeOf = (scene: OwnedScene): Route => ({ from: scene.agent.from, legs: [scene.agent.stand] });
