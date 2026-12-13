import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Flip } from '@/figure/flip';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { TypedLine } from '@/figure/typed-line';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

import {
  CODE_NAMES,
  Carry,
  Ground,
  History,
  type Layout,
  Lines,
  TALL_BASE,
  TO_CARD_CODE,
  TO_CARD_PLAN,
  TO_CREDIT_CODE,
  WIDE_BASE,
  beside,
  codeBox,
  commitAt,
  overBead,
  underPlanLine,
} from './scene';

const LABEL =
  'A plan goes stale. The project holds a website with sign-in and account, and payments with the code files refunds.ts and rules.ts. Beside it stand the plan folders, with refunds.md in payments, which says refunds go to the card. Under both runs the history, a rail of commits. Agent a7f2 changes refunds.ts so refunds go to store credit, and commits it, and the commit lands on the history. The plan does not move. It still says refunds go to the card, and it reads exactly as true as before. Agent 3c9e then reads the plan, trusts it, and builds on the card, which no longer exists, so its work is struck. Agent after agent does the same.';

const SUMMARY = 'the code moves on, and a plan that nothing binds to it stays behind and reads as true';

const STEPS: FigureStep[] = [
  { text: 'the project, its plans, and the history of commits under them' },
  { agent: 'a7f2', text: 'changes refunds.ts so refunds go to store credit' },
  { agent: 'a7f2', text: 'commits it, and the commit lands on the history' },
  { agent: '3c9e', text: 'reads refunds.md, which still says the card, and trusts it' },
  { agent: '3c9e', text: 'builds on the card, which no longer exists' },
];

const PROJECT_STEP = 1;
const CHANGE_STEP = 2;
const COMMIT_STEP = 3;
const BUILD_STEP = 5;

const CHANGER = 'changer';
const READER = 'reader';

const CODE_STOP = 0;
const BEAD_STOP = 1;
const PLAN_STOP = 0;
const BUILD_STOP = 1;

const CHANGER_STOPS = [ABSENT, CODE_STOP, BEAD_STOP, BEAD_STOP, BEAD_STOP];
const READER_STOPS = [ABSENT, ABSENT, ABSENT, PLAN_STOP, BUILD_STOP];

const NEW_COMMIT = 2;

const BUILT = 'pay(card)';
const BUILT_WIDTH = 104;
const STRUCK_AFTER_MS = 1500;

type Figure1 = Layout & {
  built: Box;
  changer: Route;
  reader: Route;
};

const builtOf = (layout: Layout): Box => ({ ...layout.code.fees, width: BUILT_WIDTH, height: 30 });

const WIDE: Figure1 = {
  ...WIDE_BASE,
  built: builtOf(WIDE_BASE),
  changer: {
    from: { x: -40, y: 300 },
    legs: [
      { to: beside(WIDE_BASE.codeLine), tag: 'right' },
      { to: overBead(WIDE_BASE, NEW_COMMIT), tag: 'right' },
    ],
    exit: { x: -40, y: 390 },
  },
  reader: {
    from: { x: 980, y: 210 },
    legs: [
      { to: underPlanLine(WIDE_BASE), tag: 'below' },
      { to: beside(builtOf(WIDE_BASE)), tag: 'right', via: { x: 420, y: 300 } },
    ],
    exit: { x: -40, y: 250 },
  },
};

const TALL: Figure1 = {
  ...TALL_BASE,
  built: builtOf(TALL_BASE),
  changer: {
    from: { x: 400, y: 171 },
    legs: [
      { to: beside(TALL_BASE.codeLine), tag: 'right' },
      { to: overBead(TALL_BASE, NEW_COMMIT), tag: 'right', via: { x: 360, y: 420 } },
    ],
    exit: { x: -40, y: 630 },
  },
  reader: {
    from: { x: 400, y: 459 },
    legs: [
      { to: underPlanLine(TALL_BASE), tag: 'below' },
      { to: beside(builtOf(TALL_BASE)), tag: 'right', via: { x: 380, y: 300 } },
    ],
    exit: { x: 400, y: 213 },
  },
};

const builtLook = (box: Box, isStruck: boolean) => (
  <g opacity={isStruck ? 0.45 : 1}>
    <rect {...box} rx='9' className='fill-ink/[0.045] dark:fill-ink/[0.08]' />
    <text x={box.x + 10} y={box.y + 20} className='fill-ink font-code text-[13.5px] font-medium'>
      {BUILT}
    </text>
    {isStruck && (
      <line
        x1={box.x + 6}
        x2={box.x + box.width - 6}
        y1={box.y + 15}
        y2={box.y + 15}
        strokeWidth='1.8'
        strokeLinecap='round'
        className='stroke-ink'
      />
    )}
  </g>
);

interface BuiltProps {
  box: Box;
}

const Built = ({ box }: BuiltProps) => (
  <OnArrival actor={READER} stop={BUILD_STOP} still={builtLook(box, true)}>
    <Flip
      from={
        <g>
          <rect {...box} rx='9' className='fill-ink/[0.045] dark:fill-ink/[0.08]' />
          <TypedLine x={box.x + 10} y={box.y + 20} text={BUILT} size={13.5} />
        </g>
      }
      to={builtLook(box, true)}
      delay={STRUCK_AFTER_MS}
    />
  </OnArrival>
);

const drawingOf = (layout: Figure1) => {
  const code = codeBox(layout, 'refunds');
  const bead: Point = commitAt(layout, NEW_COMMIT);

  return (
    <>
      <Ground layout={layout} steps={[PROJECT_STEP]} />
      <History
        layout={layout}
        steps={[PROJECT_STEP]}
        commits={[
          { index: 0, kinds: [{ from: PROJECT_STEP, kind: 'work' }] },
          { index: 1, kinds: [{ from: PROJECT_STEP, kind: 'work' }] },
          { index: NEW_COMMIT, kinds: [{ from: COMMIT_STEP, kind: 'work' }] },
        ]}
      />
      <Lines
        layout={layout}
        steps={[PROJECT_STEP]}
        code={{ before: TO_CARD_CODE, after: TO_CREDIT_CODE, changeAt: CHANGE_STEP }}
        plan={{ before: TO_CARD_PLAN }}
      />
      <OnArrival actor={CHANGER} stop={CODE_STOP}>
        <Flash {...code} corner={9} />
      </OnArrival>
      <Part steps={[COMMIT_STEP]}>
        <OnArrival actor={CHANGER} stop={BEAD_STOP}>
          <Carry from={layout.code.refunds} to={bead} name={CODE_NAMES.refunds} />
        </OnArrival>
      </Part>
      <OnArrival actor={READER} stop={PLAN_STOP}>
        <ReadSweep {...layout.planLine} corner={9} />
      </OnArrival>
      <Part steps={[BUILD_STEP]}>
        <Built box={layout.built} />
      </Part>
      <Actor id={CHANGER} route={layout.changer} stepStops={CHANGER_STOPS} names={['a7f2', 'd36a', '51fa']} />
      <Actor id={READER} route={layout.reader} stepStops={READER_STOPS} names={['3c9e', '0e8c', 'c2d7']} />
    </>
  );
};

export const APlanGoesStale = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
