import { OnArrival } from '@/figure/agent/arrivals';
import { ReadSweep } from '@/figure/drawings/effects';
import { FileCard } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StoryStop } from '@/figure/together/figure-story';
import { Added } from '@/visual/pages/for-humans/added';
import { cardBox } from '@/visual/pages/for-humans/parts';
import {
  type Columns,
  type TreeRow,
  capsuleOfRow,
} from '@/visual/pages/for-humans/what-a-project-holds/plan-folders/project-picture';

import {
  AGENT,
  Branch,
  CAPSULE_CORNER,
  CARD_CORNER,
  type Canvas,
  EmptyPlace,
  NextAgents,
  REQUEST,
  SHEET_CORNER,
  STORY,
  SessionAgent,
  Stage,
  besideLeg,
  pingOn,
} from './scene';

const NAME = 'A request no plan holds yet';

const LABEL =
  'A request no plan holds yet. The folder payments/ holds refunds.md, and under it an empty place, a dashed outline. The request, a history of refunds, stands beside it. Agent a7f2 puts a new plan in the empty place, ledger.md. The request becomes what that plan says: its What & why is a history of refunds, and its Approach still reads TBD. The request has a place in the tree before any work starts.';

const SUMMARY = 'a request no plan holds becomes a plan of its own before any work';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'has a request that no plan holds' },
  { agent: 'a7f2', text: 'gives it a place in the tree: ledger.md' },
  { agent: 'a7f2', text: 'the request becomes its What & why, the Approach is TBD' },
];

const PLACED_STEP = 2;
const FRAMED_STEP = 3;

const REQUEST_STOP = 0;

const LINES: SheetLine[] = [
  { text: 'What & why', kind: 'name' },
  { text: REQUEST, kind: 'note' },
  { text: 'Approach', kind: 'name' },
  { text: 'TBD', kind: 'mono' },
];

type Layout = {
  canvas: Canvas;
  columns: Columns;
  top: number;
  row: number;
  sheet: { x: number; y: number; width: number };
  request: Point;
  flow: (ledger: Box, sheet: Box) => { from: Point; to: Point };
};

const WIDE: Layout = {
  canvas: { width: 720, height: 330 },
  columns: { treeX: 70, indent: 32, chipX: 0 },
  top: 84,
  row: 58,
  sheet: { x: 390, y: 84, width: 260 },
  request: { x: 410, y: 143 },
  flow: (ledger, sheet) => ({
    from: { x: ledger.x + ledger.width + 6, y: ledger.y + ledger.height / 2 },
    to: { x: sheet.x - 6, y: sheet.y + sheet.height / 2 },
  }),
};

const TALL: Layout = {
  canvas: { width: 360, height: 450 },
  columns: { treeX: 32, indent: 28, chipX: 0 },
  top: 36,
  row: 52,
  sheet: { x: 32, y: 236, width: 260 },
  request: { x: 32, y: 250 },
  flow: (ledger, sheet) => ({
    from: { x: ledger.x + ledger.width / 2, y: ledger.y + ledger.height + 6 },
    to: { x: ledger.x + ledger.width / 2, y: sheet.y - 6 },
  }),
};

const rowsOf = ({ top, row }: Layout): { payments: TreeRow; refunds: TreeRow; ledger: TreeRow } => ({
  payments: { id: 'payments', label: 'payments/', level: 0, y: top },
  refunds: { id: 'refunds', label: 'refunds.md', level: 1, y: top + row, parent: 'payments' },
  ledger: { id: 'ledger', label: 'ledger.md', level: 1, y: top + row * 2, parent: 'payments' },
});

const drawingOf = (layout: Layout) => {
  const { canvas, columns } = layout;
  const rows = rowsOf(layout);
  const all = Object.values(rows);
  const ledger = capsuleOfRow(columns, rows.ledger);
  const request = cardBox(layout.request, REQUEST);
  const sheet = { ...layout.sheet, height: sheetHeight(layout.sheet, LINES) };

  return (
    <>
      <Stage {...canvas} />
      <Branch rows={[rows.payments, rows.refunds]} all={all} columns={columns} delay={200} />
      <Part steps={[1]} until={PLACED_STEP}>
        <EmptyPlace box={ledger} />
      </Part>
      <Part steps={[PLACED_STEP]}>
        <Added step={PLACED_STEP} box={ledger} corner={CAPSULE_CORNER}>
          <Branch rows={[rows.ledger]} all={all} columns={columns} />
        </Added>
      </Part>
      <Part steps={[1]} until={FRAMED_STEP}>
        <FileCard {...layout.request} name={REQUEST} owner='outside' delay={300} />
      </Part>
      <Part steps={[FRAMED_STEP]}>
        <Flow {...layout.flow(ledger, sheet)} owner='project' delay={500} />
        <Added step={FRAMED_STEP} box={sheet} corner={SHEET_CORNER}>
          <Sheet {...sheet} owner='project' name='ledger.md' note='plan' lines={LINES} />
        </Added>
      </Part>
      <OnArrival actor={AGENT} stop={REQUEST_STOP}>
        <ReadSweep {...request} corner={CARD_CORNER} />
      </OnArrival>
      <SessionAgent canvas={canvas} legs={[request, ledger, sheet].map(besideLeg)} />
      <NextAgents
        canvas={canvas}
        stepCount={STEPS.length}
        stops={[
          { leg: besideLeg(ledger), act: pingOn(ledger) },
          { leg: besideLeg(sheet), act: <ReadSweep {...sheet} corner={SHEET_CORNER} /> },
        ]}
      />
    </>
  );
};

export const ARequestNoPlanHolds = () => (
  <StoryStop story={STORY} index={2} name={NAME} steps={STEPS}>
    <Figure
      label={LABEL}
      summary={SUMMARY}
      steps={STEPS}
      wide={{ ...WIDE.canvas, drawing: drawingOf(WIDE) }}
      tall={{ ...TALL.canvas, drawing: drawingOf(TALL) }}
      isNarrated={false}
    />
  </StoryStop>
);
