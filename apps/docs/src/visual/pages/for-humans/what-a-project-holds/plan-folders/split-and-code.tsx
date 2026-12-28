import { Actor } from '@/figure/agent/actor';
import { ABSENT } from '@/figure/agent/route';
import { Flash } from '@/figure/drawings/effects';
import { CAPSULE_CORNER } from '@/figure/drawings/plan-tree';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { OnStep } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import { chipBox, standBy } from '@/visual/pages/for-humans/parts';
import {
  Chip,
  CodeGroup,
  type Frame,
  FrameGround,
  Link,
  TreeCapsules,
  TreeEdges,
  type TreeRow,
  capsuleOfRow,
  groupOfRows,
  rowCentre,
} from '@/visual/pages/for-humans/project-picture';
import { PairRings, grow } from '@/visual/pages/for-humans/scope-ring';
import { CHIP_CORNER, GROUP_CORNER } from '@/visual/pages/for-humans/work-group';

const LABEL =
  'The code and the split shape each other. One project holds payments/ in its code and, beside it, the plan folders with payments/ and refunds.md, linked to the code of refunds. Agent a7f2 is asked to add disputes. Before it writes code, it decides where the plan goes, and disputes.md appears under payments/. The plan stands alone, so the code of disputes is written as a module of its own under payments/, and a line links the two. Then the code of refunds grows into two concerns, cards and bank, and outgrows its plan: the grown code and refunds.md are both ringed in coral, and the code reads two concerns, one plan. So refunds.md becomes the folder refunds/ with cards.md and bank.md, each linked to its piece. The plans and the code have one shape.';

const SUMMARY = 'the plans make the code modular, and the code pushes the plans to split, so both take one shape';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'is asked to add disputes, and first decides where its plan goes' },
  { agent: 'a7f2', text: 'writes the code of disputes as a module of its own, beside its plan' },
  { text: 'the code of refunds grows into two concerns, and outgrows its one plan' },
  { agent: 'a7f2', text: 'splits refunds.md the same way, into a folder with two plans' },
];

const PLAN_FIRST = 1;
const CODE_FOLLOWS = 2;
const CODE_GROWS = 3;
const PLAN_FOLLOWS = 4;
const REST_TURN_MS = 2400;
const INNER = 24;
const CAPTION_ROOM = 240;

type RowId = 'payments' | 'disputes' | 'refunds' | 'cards' | 'bank';

type Layout = Frame & { top: number };

const OFFSETS: Record<RowId, number> = { payments: 0, disputes: 44, refunds: 88, cards: 130, bank: 172 };

const rowsOf = (layout: Layout): Record<RowId, TreeRow> => ({
  payments: { id: 'payments', label: 'payments/', level: 0, y: layout.top + OFFSETS.payments },
  disputes: { id: 'disputes', label: 'disputes.md', level: 1, y: layout.top + OFFSETS.disputes, parent: 'payments' },
  refunds: { id: 'refunds', label: 'refunds.md', level: 1, y: layout.top + OFFSETS.refunds, parent: 'payments' },
  cards: { id: 'cards', label: 'cards.md', level: 2, y: layout.top + OFFSETS.cards, parent: 'refunds' },
  bank: { id: 'bank', label: 'bank.md', level: 2, y: layout.top + OFFSETS.bank, parent: 'refunds' },
});

const WIDE: Layout = {
  width: 940,
  height: 368,
  project: { x: 110, y: 16, width: 720, height: 340 },
  outline: { x: 130, y: 94, width: 340, height: 246 },
  work: { x: 500, y: 108, width: 310, height: 236 },
  columns: { treeX: 190, indent: 20, chipX: 538 },
  top: 120,
  pools: [
    { at: { x: 300, y: 200 }, r: 240, colour: 'mint' },
    { at: { x: 660, y: 200 }, r: 230, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 340,
  project: { x: 4, y: 4, width: 352, height: 328 },
  outline: { x: 10, y: 70, width: 182, height: 246 },
  work: { x: 200, y: 84, width: 148, height: 232 },
  columns: { treeX: 20, indent: 16, chipX: 228 },
  top: 96,
  pools: [
    { at: { x: 100, y: 200 }, r: 200, colour: 'mint' },
    { at: { x: 280, y: 200 }, r: 190, colour: 'cyan' },
  ],
};

interface OutgrownProps {
  box: Box;
  corner: number;
  delay: number;
}

const Outgrown = ({ box, corner, delay }: OutgrownProps) => (
  <rect
    {...box}
    rx={corner}
    strokeWidth='1.8'
    strokeDasharray='5 4'
    className={`fill-coral/[0.06] stroke-coral ${FADE}`}
    style={at(delay)}
  />
);

const drawingOf = (layout: Layout) => {
  const rows = rowsOf(layout);
  const all = Object.values(rows);
  const right = layout.work.x + layout.work.width - 12;
  const payments = groupOfRows(layout.columns, rows.payments, rows.bank, right);
  const refunds = groupOfRows(layout.columns, rows.refunds, rows.bank, right - 8, INNER);
  const plan = (id: RowId) => capsuleOfRow(layout.columns, rows[id]);
  const folder = capsuleOfRow(layout.columns, { ...rows.refunds, label: 'refunds/' });
  const chip = (id: RowId, inset = 0): Box => chipBox({ x: layout.columns.chipX + inset, y: rows[id].y }, id);
  const pairs: Array<{ plan: Box; part: Box; corner: number }> = [
    { plan: plan('payments'), part: payments, corner: GROUP_CORNER },
    { plan: plan('disputes'), part: chip('disputes'), corner: CHIP_CORNER },
    { plan: folder, part: refunds, corner: GROUP_CORNER },
    { plan: plan('cards'), part: chip('cards', INNER), corner: CHIP_CORNER },
    { plan: plan('bank'), part: chip('bank', INNER), corner: CHIP_CORNER },
  ];

  return (
    <>
      <FrameGround frame={layout} steps={[PLAN_FIRST]} />
      <Part steps={[PLAN_FIRST]}>
        <CodeGroup box={payments} name='payments' nameY={rows.payments.y} delay={200} />
        <TreeEdges rows={[rows.refunds]} all={all} columns={layout.columns} delay={200} />
        <TreeCapsules rows={[rows.payments]} columns={layout.columns} delay={300} />
      </Part>
      <Part steps={[PLAN_FIRST]} until={CODE_GROWS}>
        <Chip columns={layout.columns} row={rows.refunds} name='refunds' delay={400} />
      </Part>
      <Part steps={[PLAN_FIRST]} until={PLAN_FOLLOWS}>
        <Link columns={layout.columns} row={rows.refunds} delay={600} />
        <TreeCapsules rows={[rows.refunds]} columns={layout.columns} delay={400} />
      </Part>
      <Part steps={[PLAN_FIRST]}>
        <Added step={PLAN_FIRST} box={plan('disputes')} corner={CAPSULE_CORNER}>
          <TreeEdges rows={[rows.disputes]} all={all} columns={layout.columns} delay={1400} />
          <TreeCapsules rows={[rows.disputes]} columns={layout.columns} delay={1400} />
        </Added>
      </Part>
      <Part steps={[CODE_FOLLOWS]}>
        <Added step={CODE_FOLLOWS} box={chip('disputes')} corner={CHIP_CORNER}>
          <Chip columns={layout.columns} row={rows.disputes} name='disputes' delay={900} />
        </Added>
        <Link columns={layout.columns} row={rows.disputes} delay={1500} />
      </Part>
      <Part steps={[CODE_GROWS]}>
        <Added step={CODE_GROWS} box={refunds} corner={GROUP_CORNER}>
          <CodeGroup box={refunds} name='refunds' nameY={rows.refunds.y} />
          <Chip columns={layout.columns} row={rows.cards} name='cards' inset={INNER} delay={200} />
          <Chip columns={layout.columns} row={rows.bank} name='bank' inset={INNER} delay={300} />
        </Added>
      </Part>
      <OnStep at={[CODE_GROWS]}>
        <Flash {...refunds} corner={GROUP_CORNER} />
      </OnStep>
      <Part steps={[CODE_GROWS]} until={PLAN_FOLLOWS}>
        <Outgrown box={grow(refunds, 4)} corner={16} delay={700} />
        <Outgrown box={grow(plan('refunds'), 5)} corner={CAPSULE_CORNER + 5} delay={1100} />
        {refunds.width >= CAPTION_ROOM && (
          <FigureText
            x={refunds.x + refunds.width - 14}
            y={rows.refunds.y + 19.5}
            kind='note'
            anchor='end'
            className='fill-coral'
            delay={1500}
          >
            two concerns, one plan
          </FigureText>
        )}
      </Part>
      <Part steps={[PLAN_FOLLOWS]}>
        <Added step={PLAN_FOLLOWS} box={folder} corner={CAPSULE_CORNER}>
          <TreeCapsules rows={[{ ...rows.refunds, label: 'refunds/' }]} columns={layout.columns} />
        </Added>
        <TreeEdges rows={[rows.cards, rows.bank]} all={all} columns={layout.columns} delay={300} />
        <TreeCapsules rows={[rows.cards, rows.bank]} columns={layout.columns} delay={400} />
        <Link columns={layout.columns} row={rows.cards} inset={INNER} delay={900} />
        <Link columns={layout.columns} row={rows.bank} inset={INNER} delay={1100} />
      </Part>
      <RestCycle
        everyMs={REST_TURN_MS}
        items={pairs.map(pair => (
          <PairRings key={`${pair.plan.x}-${pair.plan.y}`} capsule={pair.plan} part={pair.part} corner={pair.corner} />
        ))}
      />
      <Actor
        id='splitter'
        route={{
          from: { x: -30, y: rowCentre(rows.disputes) },
          legs: [
            { to: standBy(plan('disputes')), tag: 'above' },
            { to: standBy(chip('disputes')), tag: 'above' },
            { to: standBy(folder), tag: 'above' },
          ],
          exit: { x: layout.width + 30, y: rowCentre(rows.refunds) },
        }}
        stepStops={[0, 1, 1, 2]}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
    </>
  );
};

export const SplitAndCode = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
