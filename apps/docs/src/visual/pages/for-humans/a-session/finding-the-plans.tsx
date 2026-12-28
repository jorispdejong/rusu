import { OnArrival } from '@/figure/agent/arrivals';
import { ReadSweep } from '@/figure/drawings/effects';
import { FileCard } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { textWidth } from '@/figure/look/text-width';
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
  STORY,
  SessionAgent,
  Stage,
  besideLeg,
  pingOn,
} from './scene';

const NAME = 'Finding the plans';

const LABEL =
  'Finding the plans. The request, a history of refunds, stands beside the tree of plans. A request never names its plan, so agent a7f2 searches for it, and the search points at refunds.md. The agent reads down the tree to it, and each plan says what it holds: README.md the whole project, payments/ all payments, refunds.md paying back and no history. The other branch, website/ with sign-in.md and account.md, stays faded. So the place of the request is under payments/, beside refunds.md, a dashed outline.';

const SUMMARY = 'the agent reads down the tree to the lowest plan that holds the request';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'searches for the request: it points at refunds.md' },
  { agent: 'a7f2', text: 'reads down from the root README.md' },
  { agent: 'a7f2', text: 'then payments/' },
  { agent: 'a7f2', text: 'then refunds.md, which keeps no history' },
  { agent: 'a7f2', text: 'so the place of the request is under payments/' },
];

const ROOT_STEP = 2;
const GROUP_STEP = 3;
const REFUNDS_STEP = 4;
const PLACE_STEP = 5;

const SEARCH_STOP = 0;
const FIRST_READ_STOP = 1;

const NOTE_SIZE = 14;
const TEXT_DROP = 20;

type Layout = {
  canvas: Canvas;
  columns: Columns;
  top: number;
  row: number;
  noteX: number;
  request: Point;
  search: (request: Box, refunds: Box) => { from: Point; to: Point };
};

const WIDE: Layout = {
  canvas: { width: 720, height: 364 },
  columns: { treeX: 52, indent: 30, chipX: 0 },
  top: 36,
  row: 44,
  noteX: 270,
  request: { x: 454, y: 160 },
  search: (request, refunds) => ({
    from: { x: request.x - 6, y: request.y + request.height / 2 },
    to: { x: refunds.x + refunds.width + 8, y: refunds.y + refunds.height / 2 },
  }),
};

const TALL: Layout = {
  canvas: { width: 360, height: 450 },
  columns: { treeX: 16, indent: 16, chipX: 0 },
  top: 104,
  row: 46,
  noteX: 200,
  request: { x: 16, y: 28 },
  search: (request, refunds) => ({
    from: { x: request.x + request.width - 24, y: request.y + request.height + 6 },
    to: { x: refunds.x + refunds.width + 8, y: refunds.y + refunds.height / 2 },
  }),
};

const rowsOf = ({ top, row }: Layout) => {
  const rowAt = (order: number, id: string, label: string, level: number, parent?: string): TreeRow => ({
    id,
    label,
    level,
    parent,
    y: top + order * row,
  });
  return {
    root: rowAt(0, 'root', 'README.md', 0),
    website: rowAt(1, 'website', 'website/', 1, 'root'),
    signIn: rowAt(2, 'signIn', 'sign-in.md', 2, 'website'),
    account: rowAt(3, 'account', 'account.md', 2, 'website'),
    payments: rowAt(4, 'payments', 'payments/', 1, 'root'),
    refunds: rowAt(5, 'refunds', 'refunds.md', 2, 'payments'),
    place: rowAt(6, 'place', 'ledger.md', 2, 'payments'),
  };
};

interface HoldsNoteProps {
  x: number;
  box: Box;
  step: number;
  text: string;
}

const HoldsNote = ({ x, box, step, text }: HoldsNoteProps) => (
  <Part steps={[step]}>
    <Added step={step} box={{ x: x - 8, y: box.y + 2, width: textWidth(text, NOTE_SIZE) + 16, height: 26 }} corner={8}>
      <FigureText x={x} y={box.y + TEXT_DROP} kind='note'>
        {text}
      </FigureText>
    </Added>
  </Part>
);

const drawingOf = (layout: Layout) => {
  const { canvas, columns, noteX } = layout;
  const rows = rowsOf(layout);
  const all = Object.values(rows);
  const root = capsuleOfRow(columns, rows.root);
  const payments = capsuleOfRow(columns, rows.payments);
  const refunds = capsuleOfRow(columns, rows.refunds);
  const place = capsuleOfRow(columns, rows.place);
  const request = cardBox(layout.request, REQUEST);
  const read = [root, payments, refunds];

  return (
    <>
      <Stage {...canvas} />
      <g opacity='0.35'>
        <Branch rows={[rows.website, rows.signIn, rows.account]} all={all} columns={columns} delay={200} />
      </g>
      <Branch rows={[rows.root, rows.payments, rows.refunds]} all={all} columns={columns} delay={200} />
      <FileCard {...layout.request} name={REQUEST} owner='outside' delay={100} />
      <Part steps={[1]} until={ROOT_STEP}>
        <Flow {...layout.search(request, refunds)} owner='agent' delay={900} />
      </Part>
      <HoldsNote x={noteX} box={root} step={ROOT_STEP} text='the whole project' />
      <HoldsNote x={noteX} box={payments} step={GROUP_STEP} text='all payments' />
      <HoldsNote x={noteX} box={refunds} step={REFUNDS_STEP} text='pays back, no history' />
      <Part steps={[PLACE_STEP]}>
        <Added step={PLACE_STEP} box={place} corner={CAPSULE_CORNER}>
          <EmptyPlace box={place} />
        </Added>
      </Part>
      <HoldsNote x={noteX} box={place} step={PLACE_STEP} text='so its place is here' />
      <OnArrival actor={AGENT} stop={SEARCH_STOP}>
        <ReadSweep {...request} corner={CARD_CORNER} />
        {pingOn(refunds)}
      </OnArrival>
      {read.map((box, index) => (
        <OnArrival key={box.y} actor={AGENT} stop={FIRST_READ_STOP + index}>
          <ReadSweep {...box} corner={CAPSULE_CORNER} />
        </OnArrival>
      ))}
      <SessionAgent canvas={canvas} legs={[request, ...read, place].map(besideLeg)} />
      <NextAgents
        canvas={canvas}
        stepCount={STEPS.length}
        stops={[
          ...read.map(box => ({ leg: besideLeg(box), act: <ReadSweep {...box} corner={CAPSULE_CORNER} /> })),
          { leg: besideLeg(place), act: pingOn(place) },
        ]}
      />
    </>
  );
};

export const FindingThePlans = () => (
  <StoryStop story={STORY} index={1} name={NAME} steps={STEPS}>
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
