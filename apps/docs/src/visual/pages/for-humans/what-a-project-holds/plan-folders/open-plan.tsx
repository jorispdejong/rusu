import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { SHEET_CORNER, sheetHeight } from '@/figure/drawings/sheet-layout';
import type { Box, Point } from '@/figure/look/point';
import { type ExampleLayout, capsuleOf, layoutOf } from '@/visual/pages/for-humans/example-picture';
import { PairRings } from '@/visual/pages/for-humans/scope-ring';

const FRAME_LINES: SheetLine[] = [
  { text: 'What & why', kind: 'name' },
  { text: 'users sign in by email', kind: 'note' },
  { text: 'Approach', kind: 'name' },
  { text: 'one form, then links', kind: 'note' },
  { text: 'Where it stands', kind: 'name' },
  { text: 'form done, links next', kind: 'note' },
];

export type OverviewLayout = ExampleLayout & { card: Box };

const withCard = (layout: ExampleLayout, at: Point, width: number): OverviewLayout => ({
  ...layout,
  card: { ...at, width, height: sheetHeight({ ...at, width }, FRAME_LINES) },
});

export const WIDE = withCard(
  layoutOf({
    width: 940,
    height: 412,
    project: { x: 16, y: 16, width: 908, height: 384 },
    outline: { x: 36, y: 78, width: 484, height: 306 },
    work: { x: 552, y: 96, width: 352, height: 280 },
    columns: { treeX: 300, indent: 18, chipX: 590 },
    top: 104,
    pools: [
      { at: { x: 300, y: 220 }, r: 260, colour: 'mint' },
      { at: { x: 720, y: 220 }, r: 240, colour: 'cyan' },
    ],
  }),
  { x: 56, y: 104 },
  196,
);

export const TALL = withCard(
  layoutOf({
    width: 360,
    height: 624,
    project: { x: 4, y: 4, width: 352, height: 614 },
    outline: { x: 10, y: 292, width: 182, height: 306 },
    work: { x: 200, y: 310, width: 148, height: 280 },
    columns: { treeX: 20, indent: 16, chipX: 228 },
    top: 318,
    pools: [
      { at: { x: 180, y: 160 }, r: 200, colour: 'mint' },
      { at: { x: 180, y: 440 }, r: 220, colour: 'cyan' },
    ],
  }),
  { x: 16, y: 52 },
  328,
);

interface OverviewProps {
  layout: OverviewLayout;
}

export const OpenPlan = ({ layout }: OverviewProps) => (
  <Sheet {...layout.card} owner='project' name='sign-in.md' note='plan' lines={FRAME_LINES} delay={150} />
);

export const CardRing = ({ layout }: OverviewProps) => (
  <PairRings capsule={capsuleOf(layout, 'signIn')} part={layout.card} corner={SHEET_CORNER} />
);
