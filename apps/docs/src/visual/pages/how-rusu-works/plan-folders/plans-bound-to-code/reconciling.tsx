import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Part } from '@/figure/part';
import { ABSENT, type Route } from '@/figure/route';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { KeptMark } from '@/visual/pages/how-rusu-works/kept-mark';
import { markOf } from '@/visual/pages/how-rusu-works/parts';

import {
  COMMITS,
  Carry,
  Entries,
  Ground,
  History,
  type Layout,
  Lines,
  NewChip,
  PLAN_NAMES,
  StaleRing,
  StampLine,
  TALL_BASE,
  TO_CARD_PLAN,
  TO_CREDIT_CODE,
  TO_CREDIT_PLAN,
  WIDE_BASE,
  beside,
  codeBox,
  commitAt,
  overBead,
  planBox,
  underPlanLine,
} from './scene';

const LABEL =
  'Reconciling. DRIFT.md flags refunds.md, because refunds.ts changed after its stamp at a0ac. Agent a7f2 reads refunds.md, which says refunds go to the card, and then refunds.ts beside it, which sends refunds to store credit. The plan is wrong, so the agent rewrites it: refunds go to store credit. It commits the plan, and refunds.ts is stamped again at the newest commit, e5f0, so its stamp moves there. rules.ts did not change and keeps its stamp. DRIFT.md is gone, and a check pops on the plan. When the plan is still right, the file is only stamped again. Agent after agent keeps bringing the plan back to true as the code changes.';

const SUMMARY = 'an agent reads the plan against its code, rewrites what is wrong, and stamps it again';

const STEPS: FigureStep[] = [
  { text: 'DRIFT.md flags refunds.md: its code changed after the stamp' },
  { agent: 'a7f2', text: 'reads refunds.md: refunds go to the card' },
  { agent: 'a7f2', text: 'reads refunds.ts beside it: the plan is wrong' },
  { agent: 'a7f2', text: 'rewrites the plan: refunds go to store credit' },
  { agent: 'a7f2', text: 'commits, and stamps refunds.ts again at the newest commit' },
  { agent: 'a7f2', text: 'DRIFT.md is gone, and the plan holds again' },
];

const GROUND_STEP = 1;
const REWRITE_STEP = 4;
const STAMP_STEP = 5;
const HOLDS_STEP = 6;

const KEEPER = 'keeper';
const PLAN_STOP = 0;
const CODE_STOP = 1;
const REWRITE_STOP = 2;
const BEAD_STOP = 3;
const KEPT_STOP = 4;

const KEEPER_STOPS = [ABSENT, PLAN_STOP, CODE_STOP, REWRITE_STOP, BEAD_STOP, KEPT_STOP];

const STAMPED = 1;
const CHANGED = 2;
const EDITED = 3;
const RESTAMPED = 4;

type Figure4 = Layout & { keeper: Route };

const keeperOf = (layout: Layout, from: { x: number; y: number }, exit: { x: number; y: number }): Route => ({
  from,
  legs: [
    { to: underPlanLine(layout), tag: 'below' },
    { to: beside(layout.codeLine), tag: 'right' },
    { to: underPlanLine(layout, -24), tag: 'below' },
    { to: overBead(layout, RESTAMPED), tag: 'right' },
    { to: underPlanLine(layout), tag: 'below' },
  ],
  exit,
});

const WIDE: Figure4 = {
  ...WIDE_BASE,
  keeper: keeperOf(WIDE_BASE, { x: 640, y: -40 }, { x: 640, y: -40 }),
};

const TALL: Figure4 = {
  ...TALL_BASE,
  keeper: keeperOf(TALL_BASE, { x: 400, y: 430 }, { x: 400, y: 380 }),
};

const drawingOf = (layout: Figure4) => {
  const refunds = planBox(layout, 'refunds');

  return (
    <>
      <Ground layout={layout} steps={[GROUND_STEP]} />
      <History
        layout={layout}
        steps={[GROUND_STEP]}
        commits={[
          { index: 0, kinds: [{ from: GROUND_STEP, kind: 'work' }] },
          { index: STAMPED, kinds: [{ from: GROUND_STEP, kind: 'stamp' }] },
          {
            index: CHANGED,
            kinds: [
              { from: GROUND_STEP, kind: 'changed' },
              { from: STAMP_STEP, kind: 'work' },
            ],
          },
          { index: EDITED, kinds: [{ from: GROUND_STEP, kind: 'work' }] },
          { index: RESTAMPED, kinds: [{ from: STAMP_STEP, kind: 'stamp' }] },
        ]}
      />
      <Lines
        layout={layout}
        steps={[GROUND_STEP]}
        code={{ before: TO_CREDIT_CODE }}
        plan={{ before: TO_CARD_PLAN, after: TO_CREDIT_PLAN, changeAt: REWRITE_STEP }}
      />
      <NewChip at={layout.planChips.coverage} name={PLAN_NAMES.coverage} step={GROUND_STEP} />
      <Part steps={[GROUND_STEP]}>
        <Entries
          layout={layout}
          entries={[
            { file: 'refunds', stamp: COMMITS[STAMPED], restamp: { to: COMMITS[RESTAMPED], at: STAMP_STEP } },
            { file: 'rules', stamp: COMMITS[STAMPED] },
          ]}
        />
        <StampLine layout={layout} file='rules' commit={STAMPED} delay={1000} />
        <StepGate from={1} until={STAMP_STEP}>
          <StampLine layout={layout} file='refunds' commit={STAMPED} delay={800} />
        </StepGate>
      </Part>
      <Part steps={[STAMP_STEP]}>
        <StampLine layout={layout} file='refunds' commit={RESTAMPED} delay={900} />
      </Part>
      <NewChip at={layout.planChips.drift} name={PLAN_NAMES.drift} step={GROUND_STEP} until={HOLDS_STEP} />
      <Part steps={[GROUND_STEP]}>
        <StepGate from={GROUND_STEP} until={HOLDS_STEP}>
          <StaleRing box={refunds} />
        </StepGate>
        <StepGate from={HOLDS_STEP}>
          <KeptMark
            actor={KEEPER}
            stop={KEPT_STOP}
            behindAt={CODE_STOP}
            box={refunds}
            corner={9}
            mark={markOf(refunds)}
          />
        </StepGate>
      </Part>
      <OnArrival actor={KEEPER} stop={PLAN_STOP}>
        <ReadSweep {...layout.planLine} corner={9} />
      </OnArrival>
      <OnArrival actor={KEEPER} stop={CODE_STOP}>
        <ReadSweep {...layout.codeLine} corner={9} />
        <Flash {...codeBox(layout, 'refunds')} corner={9} />
      </OnArrival>
      <Part steps={[STAMP_STEP]}>
        <OnArrival actor={KEEPER} stop={BEAD_STOP}>
          <Carry from={layout.planChips.refunds} to={commitAt(layout, RESTAMPED)} name={PLAN_NAMES.refunds} />
        </OnArrival>
      </Part>
      <Actor id={KEEPER} route={layout.keeper} stepStops={KEEPER_STOPS} names={['a7f2', '3c9e', 'e41b', '9b05']} />
    </>
  );
};

export const Reconciling = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
