import type { ReactNode } from 'react';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, Ping, ReadSweep, StillToast } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flow } from '@/figure/flow';
import { FADE, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import { type Plan, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { RestCycle } from '@/figure/rest-loop';
import type { Route } from '@/figure/route';
import { Sheet, type SheetLine } from '@/figure/sheet';
import { sheetHeight } from '@/figure/sheet-layout';
import type { FigureStep } from '@/figure/step-rail';
import { monoWidth } from '@/figure/text-width';
import { TypedLine } from '@/figure/typed-line';
import { User } from '@/figure/user';

const LABEL =
  'Intake places a request that no plan holds, and what follows depends on the place. The agent searches, finds no plan that holds "add a trash for files", and walks down the plan tree from the top to files, the lowest plan whose concern contains it. The place is obvious, so it frames trash.md there, with its What and why stated and its Approach TBD, and tells the user where it landed. A request such as "list recent files" could belong under files or under web. That place is ambiguous, so the agent writes the question into the QUESTIONS.md of files and frames nothing. A request such as "make it faster" has no place at all, so the agent asks the user directly. Only one of the three happens for a request.';

const SUMMARY = 'a request no plan holds is placed, and the place decides what follows';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'searched coverage and the prose, and no plan held the request' },
  { agent: 'a7f2', text: 'walked down from the top to files, the lowest plan that contains it' },
  { agent: 'a7f2', text: 'the place was obvious: framed trash.md, and told the user' },
  { agent: 'a7f2', text: 'another request, an ambiguous place: wrote a question, framed nothing' },
  { agent: 'a7f2', text: 'another request, no place at all: asked the user directly' },
];

const STEP_STOPS = [0, 1, 2, 3, 4];

const USER_STOP = 4;

const REST_TURN_MS = 5600;

const REQUESTS = {
  obvious: 'add a trash for files',
  ambiguous: 'list recent files',
  none: 'make it faster',
};

const FRAMED: SheetLine[] = [{ text: 'What & why: stated', state: 'holds' }, { text: 'Approach: TBD, no steps' }];

const QUESTION: SheetLine[] = [{ text: 'recent files: under files, or under web?' }];

const ASKED: SheetLine[] = [{ text: 'which part is slow?', kind: 'quote' }];

const CAPSULE_HEIGHT = 30;

const RING_GAP = 7;

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  request: Box;
  ask: Point;
  askSize: number;
  user: Point;
  tree: Plan[];
  trash: Plan;
  follows: Box;
  caps: Point;
  sheet: { x: number; y: number; width: number };
  answer: Point;
  toUser: { from: Point; to: Point; via: Point } | null;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const treeOf = (
  root: Point,
  level: number,
  [cli, web, files]: [number, number, number],
  [upload, storage]: [number, number],
): Plan[] => [
  { id: 'plans', label: 'plans', x: root.x, y: root.y, state: 'started' },
  { id: 'web', label: 'web', x: web, y: root.y + level, state: 'done', parent: 'plans' },
  { id: 'files', label: 'files', x: files, y: root.y + level, state: 'started', parent: 'plans' },
  { id: 'cli', label: 'cli', x: cli, y: root.y + level, state: 'done', parent: 'plans' },
  { id: 'upload', label: 'upload', x: upload, y: root.y + level * 2, state: 'done', parent: 'files' },
  { id: 'storage', label: 'storage', x: storage, y: root.y + level * 2, state: 'started', parent: 'files' },
];

const planOf = (tree: Plan[], id: string): Plan => {
  const plan = tree.find(each => each.id === id);
  if (!plan) throw new Error(`The tree has no plan ${id}`);
  return plan;
};

const WIDE_USER = { x: 128, y: 256 };

const WIDE_TREE = treeOf({ x: 450, y: 52 }, 84, [320, 430, 570], [450, 545]);

const WIDE: Layout = {
  width: 940,
  height: 460,
  request: { x: 16, y: 36, width: 224, height: 300 },
  ask: { x: 40, y: 112 },
  askSize: 14,
  user: WIDE_USER,
  tree: WIDE_TREE,
  trash: { id: 'trash', label: 'trash', x: 640, y: 220, state: 'open', parent: 'files' },
  follows: { x: 692, y: 36, width: 232, height: 388 },
  caps: { x: 716, y: 106 },
  sheet: { x: 708, y: 124, width: 200 },
  answer: { x: 716, y: 344 },
  toUser: { from: { x: 706, y: 390 }, to: { x: 150, y: 290 }, via: { x: 420, y: 480 } },
  route: {
    from: { x: 172, y: 256 },
    legs: [
      { to: { x: 510, y: 67 }, via: { x: 280, y: 30 } },
      { to: { x: 626, y: 151 }, via: { x: 600, y: 80 } },
      { to: { x: 696, y: 149 }, via: { x: 660, y: 90 }, tag: 'left' },
      { to: { x: 696, y: 300 }, via: { x: 720, y: 224 }, tag: 'left' },
      { to: { x: 172, y: 256 }, via: { x: 440, y: 460 }, orbit: WIDE_USER },
    ],
  },
  pools: [
    { at: { x: 460, y: 150 }, r: 260, colour: 'mint', strength: 1 },
    { at: { x: 128, y: 240 }, r: 170, colour: 'blue', strength: 0.35 },
    { at: { x: 800, y: 240 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
};

const TALL_USER = { x: 292, y: 80 };

const TALL_TREE = treeOf({ x: 170, y: 158 }, 70, [60, 150, 250], [100, 205]);

const TALL: Layout = {
  width: 360,
  height: 756,
  request: { x: 8, y: 8, width: 344, height: 136 },
  ask: { x: 32, y: 92 },
  askSize: 14,
  user: TALL_USER,
  tree: TALL_TREE,
  trash: { id: 'trash', label: 'trash', x: 295, y: 298, state: 'open', parent: 'files' },
  follows: { x: 8, y: 354, width: 344, height: 394 },
  caps: { x: 32, y: 424 },
  sheet: { x: 24, y: 440, width: 312 },
  answer: { x: 40, y: 600 },
  toUser: null,
  route: {
    from: { x: 332, y: 80 },
    legs: [
      { to: { x: 230, y: 173 }, via: { x: 300, y: 150 } },
      { to: { x: 193, y: 243 }, via: { x: 200, y: 200 }, tag: 'above' },
      { to: { x: 316, y: 465 }, via: { x: 40, y: 380 }, tag: 'left' },
      { to: { x: 316, y: 594 }, via: { x: 350, y: 530 }, tag: 'left' },
      { to: { x: 332, y: 80 }, via: { x: 356, y: 300 }, orbit: TALL_USER },
    ],
  },
  pools: [
    { at: { x: 180, y: 230 }, r: 210, colour: 'mint', strength: 1 },
    { at: { x: 292, y: 80 }, r: 120, colour: 'blue', strength: 0.35 },
    { at: { x: 180, y: 560 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
};

const ringOf = (plan: Plan, isQuestion: boolean) => {
  const width = Math.round(monoWidth(plan.label, 14) + 30) + RING_GAP * 2;
  const height = CAPSULE_HEIGHT + RING_GAP * 2;
  return (
    <rect
      key={plan.id}
      x={plan.x - width / 2}
      y={plan.y - RING_GAP}
      width={width}
      height={height}
      rx={height / 2}
      fill='none'
      strokeWidth='2.5'
      strokeDasharray={isQuestion ? '5 5' : undefined}
      className={`${isQuestion ? 'stroke-coral' : 'stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))]'} ${FADE}`}
      style={at(300)}
    />
  );
};

interface AskProps {
  layout: Layout;
  text: string;
}

const Ask = ({ layout, text }: AskProps) => (
  <TypedLine x={layout.ask.x} y={layout.ask.y} text={text} size={layout.askSize} delay={300} msPerKey={40} />
);

const obviousOf = (layout: Layout): ReactNode => {
  const files = planOf(layout.tree, 'files');
  const sheetBottom = layout.sheet.y + sheetHeight(layout.sheet, FRAMED);
  return (
    <>
      <Ask layout={layout} text={REQUESTS.obvious} />
      {ringOf(files, false)}
      <PlanTree plans={[files, layout.trash]} delay={500} />
      <FigureText x={layout.caps.x} y={layout.caps.y} kind='caps' delay={300}>
        obvious
      </FigureText>
      <Sheet {...layout.sheet} owner='project' name='trash.md' lines={FRAMED} hasGlow delay={600} />
      {layout.toUser && <Flow {...layout.toUser} owner='agent' delay={1400} />}
      <StillToast x={layout.answer.x} y={Math.max(layout.answer.y, sheetBottom + 40)}>
        told the user
      </StillToast>
    </>
  );
};

const ambiguousOf = (layout: Layout): ReactNode => {
  const files = planOf(layout.tree, 'files');
  const web = planOf(layout.tree, 'web');
  const sheetBottom = layout.sheet.y + sheetHeight(layout.sheet, QUESTION);
  return (
    <>
      <Ask layout={layout} text={REQUESTS.ambiguous} />
      {ringOf(files, true)}
      {ringOf(web, true)}
      <FigureText x={layout.caps.x} y={layout.caps.y} kind='caps' delay={300}>
        ambiguous
      </FigureText>
      <Sheet {...layout.sheet} owner='agent' name='files/QUESTIONS.md' lines={QUESTION} hasGlow delay={600} />
      <FigureText x={layout.answer.x} y={Math.max(layout.answer.y, sheetBottom + 40)} kind='note' delay={1100}>
        nothing framed yet
      </FigureText>
    </>
  );
};

const noneOf = (layout: Layout): ReactNode => {
  const sheetBottom = layout.sheet.y + sheetHeight({ ...layout.sheet, isNote: true }, ASKED);
  return (
    <>
      <Ask layout={layout} text={REQUESTS.none} />
      <FigureText x={layout.caps.x} y={layout.caps.y} kind='caps' delay={300}>
        no place
      </FigureText>
      <Sheet {...layout.sheet} owner='agent' lines={ASKED} delay={600} />
      {layout.toUser && <Flow {...layout.toUser} owner='agent' delay={1100} />}
      <FigureText x={layout.answer.x} y={Math.max(layout.answer.y, sheetBottom + 40)} kind='note' delay={1100}>
        no plan can hold it
      </FigureText>
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const files = planOf(layout.tree, 'files');
  const treeTop = Math.min(...layout.tree.map(plan => plan.y));
  const treeBottom = Math.max(...layout.tree.map(plan => plan.y)) + CAPSULE_HEIGHT;
  const treeLeft = Math.min(...layout.tree.map(plan => plan.x)) - 50;
  const treeRight = Math.max(...layout.tree.map(plan => plan.x)) + 50;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={`${pool.colour}-${pool.at.x}-${pool.at.y}`}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <Part steps={[1]}>
        <Place {...layout.request} name='the request' delay={100} />
        <User x={layout.user.x} y={layout.user.y} delay={200} />
        <PlanTree plans={layout.tree} delay={300} />
      </Part>
      <Part steps={[1, 2, 3]} until={4}>
        <Ask layout={layout} text={REQUESTS.obvious} />
      </Part>
      <Part steps={[2]} until={4}>
        {ringOf(files, false)}
      </Part>
      <Part steps={[3]}>
        <Place {...layout.follows} name='what follows' delay={100} />
      </Part>
      <Part steps={[3]} until={4}>
        {obviousOf(layout)}
      </Part>
      <Part steps={[4]} until={5}>
        {ambiguousOf(layout)}
      </Part>
      <Part steps={[5]} until={6}>
        {noneOf(layout)}
      </Part>
      <RestCycle
        everyMs={REST_TURN_MS}
        items={[
          <g key='obvious'>{obviousOf(layout)}</g>,
          <g key='ambiguous'>{ambiguousOf(layout)}</g>,
          <g key='none'>{noneOf(layout)}</g>,
        ]}
      />
      <OnArrival actor='agent' stop={0}>
        <ReadSweep x={treeLeft} y={treeTop - 10} width={treeRight - treeLeft} height={treeBottom - treeTop + 20} />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <Ping x={files.x} y={files.y + CAPSULE_HEIGHT / 2} r={30} colour='holds' />
      </OnArrival>
      <Part steps={[3]} until={4}>
        <OnArrival actor='agent' stop={2}>
          <Flash
            x={layout.sheet.x}
            y={layout.sheet.y}
            width={layout.sheet.width}
            height={sheetHeight(layout.sheet, FRAMED)}
          />
        </OnArrival>
      </Part>
      <Part steps={[4]} until={5}>
        <OnArrival actor='agent' stop={3}>
          <Flash
            x={layout.sheet.x}
            y={layout.sheet.y}
            width={layout.sheet.width}
            height={sheetHeight(layout.sheet, QUESTION)}
          />
        </OnArrival>
      </Part>
      <OnArrival actor='agent' stop={USER_STOP}>
        <Ping x={layout.user.x} y={layout.user.y} r={22} />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} restStop={USER_STOP} rest='stay' names={['a7f2']} />
    </>
  );
};

export const RequestNoPlanHolds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
