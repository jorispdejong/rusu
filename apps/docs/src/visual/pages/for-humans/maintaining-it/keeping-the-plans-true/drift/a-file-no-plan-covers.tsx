import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, PopCheck } from '@/figure/drawings/effects';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { KeptMark } from '@/visual/pages/for-humans/kept-mark';
import { markOf } from '@/visual/pages/for-humans/parts';
import { StaleRing } from '@/visual/pages/for-humans/stale-ring';
import { CHIP_CORNER } from '@/visual/pages/for-humans/work-group';

import { CarriedChip } from './carried-chip';
import { History } from './commits';
import { Ground } from './ground';
import { Lines } from './lines';
import { NewChip } from './new-chip';
import {
  ADDED,
  CHANGED,
  CODE_NAMES,
  COMMITS,
  COVERED,
  EDITED,
  FIRST,
  type Layout,
  PLAN_NAMES,
  RESTAMPED,
  STAMPED,
  TALL_BASE,
  TO_CREDIT_CODE,
  TO_CREDIT_PLAN,
  WIDE_BASE,
  beside,
  codeBox,
  commitAt,
  overBead,
  planBox,
  under,
} from './scene';
import { Entries, StampLine } from './stamps';

const LABEL =
  'A file no plan covers. Every plan holds, and the code of payments, refunds.ts and rules.ts, is covered and stamped. Agent 3c9e adds a new file, fees.ts, to the code of payments, and commits it. No plan covers it, so DRIFT.md flags it too. It cannot be left alone. The agent gives it a plan, fees.md, in the plan folder payments. Then it covers fees.ts in coverage.json and stamps it at the newest commit, b3a7. DRIFT.md is gone, and every file of the code has its plan. Agent after agent does the same as the code grows.';

const SUMMARY = 'a new file that no plan covers is flagged too, until it gets a plan and a stamp';

const STEPS: FigureStep[] = [
  { text: 'every plan holds, and its code is covered and stamped' },
  { agent: '3c9e', text: 'adds a new file to the code of payments: fees.ts' },
  { agent: '3c9e', text: 'commits it' },
  { text: 'no plan covers it, so DRIFT.md flags it' },
  { agent: '3c9e', text: 'gives it a plan: fees.md' },
  { agent: '3c9e', text: 'covers fees.ts and stamps it at the newest commit' },
  { text: 'DRIFT.md is gone, and every file has its plan' },
];

const GROUND_STEP = 1;
const ADD_STEP = 2;
const COMMIT_STEP = 3;
const FLAG_STEP = 4;
const PLAN_STEP = 5;
const STAMP_STEP = 6;
const CLEAN_STEP = 7;

const KEEPER = 'keeper';
const ADD_STOP = 0;
const COMMIT_STOP = 1;
const PLAN_STOP = 2;
const STAMP_STOP = 3;

const KEEPER_STOPS = [ABSENT, ADD_STOP, COMMIT_STOP, COMMIT_STOP, PLAN_STOP, STAMP_STOP, STAMP_STOP];

type UncoveredScene = Layout & { keeper: Route };

const keeperOf = (layout: Layout, from: Point, exit: Point): Route => ({
  from,
  legs: [
    { to: beside(codeBox(layout, 'fees')), tag: 'right' },
    { to: overBead(layout, ADDED), tag: 'right' },
    { to: under(planBox(layout, 'fees'), 12), tag: 'right' },
    { to: overBead(layout, COVERED), tag: 'left' },
  ],
  exit,
});

const WIDE: UncoveredScene = { ...WIDE_BASE, keeper: keeperOf(WIDE_BASE, { x: -40, y: 340 }, { x: 980, y: 438 }) };

const TALL: UncoveredScene = { ...TALL_BASE, keeper: keeperOf(TALL_BASE, { x: 400, y: 257 }, { x: 400, y: 752 }) };

const drawingOf = (layout: UncoveredScene) => {
  const fees = codeBox(layout, 'fees');
  const feesPlan = planBox(layout, 'fees');

  return (
    <>
      <Ground layout={layout} steps={[GROUND_STEP]} />
      <History
        layout={layout}
        steps={[GROUND_STEP]}
        commits={[
          { index: FIRST, kinds: [{ from: GROUND_STEP, kind: 'work' }] },
          { index: STAMPED, kinds: [{ from: GROUND_STEP, kind: 'stamp' }] },
          { index: CHANGED, kinds: [{ from: GROUND_STEP, kind: 'work' }] },
          { index: EDITED, kinds: [{ from: GROUND_STEP, kind: 'work' }] },
          { index: RESTAMPED, kinds: [{ from: GROUND_STEP, kind: 'stamp' }] },
          {
            index: ADDED,
            kinds: [
              { from: COMMIT_STEP, kind: 'changed' },
              { from: STAMP_STEP, kind: 'work' },
            ],
          },
          { index: COVERED, kinds: [{ from: STAMP_STEP, kind: 'stamp' }] },
        ]}
      />
      <Lines
        layout={layout}
        steps={[GROUND_STEP]}
        code={{ before: TO_CREDIT_CODE }}
        plan={{ before: TO_CREDIT_PLAN }}
      />
      <NewChip at={layout.planChips.coverage} name={PLAN_NAMES.coverage} step={GROUND_STEP} />
      <Part steps={[GROUND_STEP]}>
        <Entries
          layout={layout}
          entries={[
            { file: 'refunds', stamp: COMMITS[RESTAMPED] },
            { file: 'rules', stamp: COMMITS[STAMPED] },
          ]}
        />
        <StampLine layout={layout} file='refunds' commit={RESTAMPED} delay={800} />
        <StampLine layout={layout} file='rules' commit={STAMPED} delay={1000} />
      </Part>
      <NewChip at={layout.code.fees} name={CODE_NAMES.fees} step={ADD_STEP} />
      <Part steps={[COMMIT_STEP]}>
        <OnArrival actor={KEEPER} stop={COMMIT_STOP}>
          <CarriedChip from={layout.code.fees} to={commitAt(layout, ADDED)} name={CODE_NAMES.fees} />
        </OnArrival>
      </Part>
      <NewChip at={layout.planChips.drift} name={PLAN_NAMES.drift} step={FLAG_STEP} until={CLEAN_STEP} />
      <Part steps={[FLAG_STEP]}>
        <StepGate from={FLAG_STEP} until={STAMP_STEP}>
          <StaleRing box={fees} corner={CHIP_CORNER} mark={markOf(fees)} />
        </StepGate>
        <StepGate from={STAMP_STEP}>
          <KeptMark
            actor={KEEPER}
            stop={STAMP_STOP}
            behindAt={ADD_STOP}
            box={fees}
            corner={CHIP_CORNER}
            mark={markOf(fees)}
          />
        </StepGate>
      </Part>
      <NewChip at={layout.planChips.fees} name={PLAN_NAMES.fees} step={PLAN_STEP} />
      <Part steps={[STAMP_STEP]}>
        <Entries layout={layout} entries={[{ file: 'fees', stamp: COMMITS[COVERED] }]} />
        <StampLine layout={layout} file='fees' commit={COVERED} delay={900} />
        <OnArrival actor={KEEPER} stop={STAMP_STOP}>
          <CarriedChip from={layout.planChips.fees} to={commitAt(layout, COVERED)} name={PLAN_NAMES.fees} />
        </OnArrival>
      </Part>
      <OnArrival actor={KEEPER} stop={ADD_STOP}>
        <Flash {...fees} corner={CHIP_CORNER} />
      </OnArrival>
      <Part steps={[CLEAN_STEP]}>
        <PopCheck {...markOf(feesPlan)} delay={300} />
      </Part>
      <Actor id={KEEPER} route={layout.keeper} stepStops={KEEPER_STOPS} names={['3c9e', '0e8c', 'c2d7', 'e41b']} />
    </>
  );
};

export const AFileNoPlanCovers = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
