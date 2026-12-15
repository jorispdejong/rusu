import type { Leg } from '@/figure/agent/route';
import type { PoolColour } from '@/figure/drawings/pool';
import type { Point } from '@/figure/look/point';
import type { ExampleWorkLayout } from '@/visual/pages/how-rusu-works/example';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

export const TEMPLATES = [
  'typescript-best-practices',
  'supabase',
  'typescript-unit-tests',
  'playwright',
  'python-best-practices',
  'langsmith',
  'typescript-react',
  'python-fastapi',
] as const;

export type Template = (typeof TEMPLATES)[number];

export const PROMPTS = ['cleanup', 'present-to-me'] as const;

export type Prompt = (typeof PROMPTS)[number];

export const TAKEN: Template = 'typescript-react';

export const TAKEN_WITH: Template[] = ['typescript-unit-tests', 'typescript-best-practices'];

export const TAKEN_STACK: Template[] = [TAKEN, ...TAKEN_WITH];

export type LibraryScene = {
  width: number;
  height: number;
  project: Box;
  work: ExampleWorkLayout;
  folder: Box;
  manual: Row;
  conventions: { outline: Box; slots: Row[] };
  library: Box;
  index: Point;
  indexNote: Point;
  templates: { outline: Box; chips: Record<Template, Point> };
  prompts: { outline: Box; chips: Record<Prompt, Point>; note: Point };
  command: Point;
  user: Point;
  choice: Point;
  agent: { from: Point; work: Leg; list: Leg; ask: Leg; show: Leg; own: Leg };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: LibraryScene = {
  width: 940,
  height: 494,
  project: { x: 20, y: 14, width: 392, height: 434 },
  work: {
    groups: {
      website: { x: 36, y: 58, width: 360, height: 44 },
      payments: { x: 36, y: 110, width: 360, height: 44 },
    },
    chips: { signIn: { x: 130, y: 65 }, account: { x: 221, y: 65 }, refunds: { x: 130, y: 117 } },
  },
  folder: { x: 36, y: 172, width: 360, height: 262 },
  manual: { x: 56, y: 218, width: 150 },
  conventions: {
    outline: { x: 56, y: 280, width: 320, height: 140 },
    slots: [
      { x: 68, y: 296, width: 296 },
      { x: 68, y: 336, width: 296 },
      { x: 68, y: 376, width: 296 },
    ],
  },
  library: { x: 548, y: 14, width: 372, height: 466 },
  index: { x: 564, y: 58 },
  indexNote: { x: 711, y: 86 },
  templates: {
    outline: { x: 564, y: 124, width: 348, height: 186 },
    chips: {
      'typescript-best-practices': { x: 576, y: 144 },
      supabase: { x: 813, y: 144 },
      'typescript-unit-tests': { x: 576, y: 184 },
      playwright: { x: 780, y: 184 },
      'python-best-practices': { x: 576, y: 224 },
      langsmith: { x: 780, y: 224 },
      'typescript-react': { x: 576, y: 264 },
      'python-fastapi': { x: 740, y: 264 },
    },
  },
  prompts: {
    outline: { x: 564, y: 326, width: 348, height: 86 },
    chips: { cleanup: { x: 576, y: 346 }, 'present-to-me': { x: 671, y: 346 } },
    note: { x: 576, y: 398 },
  },
  command: { x: 564, y: 426 },
  user: { x: 480, y: 370 },
  choice: { x: 434, y: 292 },
  agent: {
    from: { x: -40, y: 80 },
    work: { to: { x: 350, y: 80 }, tag: 'below' },
    list: { to: { x: 480, y: 78 }, tag: 'below' },
    ask: { to: { x: 480, y: 250 }, tag: 'above' },
    show: { to: { x: 480, y: 160 }, tag: 'below' },
    own: { to: { x: 236, y: 236 }, tag: 'right' },
  },
  pools: [
    { at: { x: 216, y: 330 }, r: 240, colour: 'cyan' },
    { at: { x: 734, y: 220 }, r: 230, colour: 'blue' },
  ],
};

const TALL: LibraryScene = {
  width: 360,
  height: 956,
  project: { x: 6, y: 6, width: 348, height: 424 },
  work: {
    groups: {
      website: { x: 18, y: 50, width: 324, height: 44 },
      payments: { x: 18, y: 102, width: 324, height: 44 },
    },
    chips: { signIn: { x: 112, y: 57 }, account: { x: 203, y: 57 }, refunds: { x: 112, y: 109 } },
  },
  folder: { x: 18, y: 160, width: 324, height: 258 },
  manual: { x: 34, y: 206, width: 150 },
  conventions: {
    outline: { x: 34, y: 266, width: 292, height: 142 },
    slots: [
      { x: 44, y: 282, width: 272 },
      { x: 44, y: 322, width: 272 },
      { x: 44, y: 362, width: 272 },
    ],
  },
  library: { x: 6, y: 512, width: 348, height: 438 },
  index: { x: 206, y: 524 },
  indexNote: { x: 206, y: 590 },
  templates: {
    outline: { x: 14, y: 630, width: 332, height: 208 },
    chips: {
      'typescript-best-practices': { x: 26, y: 650 },
      supabase: { x: 230, y: 686 },
      'typescript-unit-tests': { x: 26, y: 686 },
      playwright: { x: 26, y: 794 },
      'python-best-practices': { x: 26, y: 722 },
      langsmith: { x: 230, y: 722 },
      'typescript-react': { x: 26, y: 758 },
      'python-fastapi': { x: 190, y: 758 },
    },
  },
  prompts: {
    outline: { x: 14, y: 852, width: 332, height: 86 },
    chips: { cleanup: { x: 26, y: 872 }, 'present-to-me': { x: 121, y: 872 } },
    note: { x: 26, y: 924 },
  },
  command: { x: 22, y: 576 },
  user: { x: 300, y: 458 },
  choice: { x: 150, y: 442 },
  agent: {
    from: { x: -40, y: 70 },
    work: { to: { x: 300, y: 72 }, tag: 'below' },
    list: { to: { x: 60, y: 458 }, tag: 'below' },
    ask: { to: { x: 112, y: 458 }, tag: 'below' },
    show: { to: { x: 60, y: 458 }, tag: 'below' },
    own: { to: { x: 214, y: 224 }, tag: 'right' },
  },
  pools: [
    { at: { x: 180, y: 250 }, r: 220, colour: 'cyan' },
    { at: { x: 180, y: 680 }, r: 220, colour: 'blue' },
  ],
};

export const LIBRARY_SCENES = { wide: WIDE, tall: TALL } as const;
