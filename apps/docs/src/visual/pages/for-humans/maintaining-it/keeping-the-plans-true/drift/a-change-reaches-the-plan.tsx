import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Call } from '@/figure/drawings/call';
import { Flash, Ping, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Landing } from '@/figure/drawings/history';
import { Figure } from '@/figure/frame/figure';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { KeptMark } from '@/visual/pages/for-humans/kept-mark';
import { markOf } from '@/visual/pages/for-humans/parts';
import { StaleRing } from '@/visual/pages/for-humans/stale-ring';
import { CHIP_CORNER } from '@/visual/pages/for-humans/work-group';

import { Notes } from './a-change-notes';
import { type ChangeScene, TALL, WIDE } from './a-change-scene';
import {
  AGENT_STEP,
  CHANGE_STEP,
  COMMIT_STEP,
  EDIT_STEP,
  FLAG_STEP,
  GROUND_STEP,
  LABEL,
  QUIET_STEP,
  REWRITE_STEP,
  STAMP_STEP,
  STEPS,
  SUMMARY,
} from './a-change-story';
import { CarriedChip } from './carried-chip';
import { History } from './commits';
import { Ground } from './ground';
import { Lines } from './lines';
import { NewChip } from './new-chip';
import {
  CHANGED,
  CODE_NAMES,
  COMMITS,
  EDITED,
  FIRST,
  PLAN_NAMES,
  RESTAMPED,
  STAMPED,
  TO_CARD_CODE,
  TO_CARD_PLAN,
  TO_CREDIT_CODE,
  TO_CREDIT_PLAN,
  codeBox,
  commitAt,
  planBox,
} from './scene';
import { Entries, StampLine } from './stamps';

const KEEPER = 'keeper';
const CODE_STOP = 0;
const CHANGED_STOP = 1;
const READ_PLAN_STOP = 2;
const READ_CODE_STOP = 3;
const REWRITE_STOP = 4;
const STAMP_STOP = 5;

const KEEPER_STOPS = [
  ABSENT,
  CODE_STOP,
  CHANGED_STOP,
  CHANGED_STOP,
  CHANGED_STOP,
  CHANGED_STOP,
  CHANGED_STOP,
  READ_PLAN_STOP,
  READ_CODE_STOP,
  REWRITE_STOP,
  STAMP_STOP,
];

const EDITOR = 'editor';
const EDIT_STOP = 0;
const EDITED_STOP = 1;
const EDITOR_STOPS = STEPS.map((_, index) => {
  if (index + 1 < EDIT_STEP) return ABSENT;
  return index + 1 < QUIET_STEP ? EDIT_STOP : EDITED_STOP;
});

const drawingOf = (layout: ChangeScene) => {
  const drift = planBox(layout, 'drift');
  const refunds = planBox(layout, 'refunds');
  const account = planBox(layout, 'account');
  const stamp = commitAt(layout, STAMPED);
  const changed = commitAt(layout, CHANGED);

  return (
    <>
      <Ground layout={layout} steps={[GROUND_STEP]} />
      <History
        layout={layout}
        steps={[GROUND_STEP]}
        commits={[
          { index: FIRST, kinds: [{ from: GROUND_STEP, kind: 'work' }] },
          { index: STAMPED, kinds: [{ from: GROUND_STEP, kind: 'stamp' }] },
          {
            index: CHANGED,
            kinds: [
              { from: COMMIT_STEP, kind: 'changed' },
              { from: STAMP_STEP, kind: 'work' },
            ],
          },
          { index: EDITED, kinds: [{ from: QUIET_STEP, kind: 'work' }] },
          { index: RESTAMPED, kinds: [{ from: STAMP_STEP, kind: 'stamp' }] },
        ]}
      />
      <Lines
        layout={layout}
        steps={[GROUND_STEP]}
        code={{ before: TO_CARD_CODE, after: TO_CREDIT_CODE, changeAt: CHANGE_STEP }}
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
        <StepGate from={GROUND_STEP} until={STAMP_STEP}>
          <StampLine layout={layout} file='refunds' commit={STAMPED} delay={800} />
        </StepGate>
      </Part>
      <Part steps={[STAMP_STEP]}>
        <StampLine layout={layout} file='refunds' commit={RESTAMPED} delay={900} />
      </Part>
      <OnArrival actor={KEEPER} stop={CODE_STOP}>
        <Flash {...codeBox(layout, 'refunds')} corner={CHIP_CORNER} />
      </OnArrival>
      <Part steps={[COMMIT_STEP]}>
        <OnArrival actor={KEEPER} stop={CHANGED_STOP}>
          <CarriedChip from={layout.code.refunds} to={changed} name={CODE_NAMES.refunds} />
        </OnArrival>
      </Part>
      <NewChip at={layout.planChips.drift} name={PLAN_NAMES.drift} step={FLAG_STEP} until={STAMP_STEP} />
      <Part steps={[FLAG_STEP]}>
        <StepGate from={FLAG_STEP} until={STAMP_STEP}>
          <StaleRing box={refunds} corner={CHIP_CORNER} mark={markOf(refunds)} />
        </StepGate>
        <StepGate from={STAMP_STEP}>
          <KeptMark
            actor={KEEPER}
            stop={STAMP_STOP}
            behindAt={CODE_STOP}
            box={refunds}
            corner={CHIP_CORNER}
            mark={markOf(refunds)}
          />
        </StepGate>
      </Part>
      <OnStep at={[FLAG_STEP]}>
        <Landing from={{ x: stamp.x, y: stamp.y - 34 }} to={changed} />
        <Ping x={drift.x + drift.width / 2} y={drift.y + drift.height / 2} r={drift.width / 2 + 8} delay={900} />
      </OnStep>
      <Part steps={[AGENT_STEP]} until={STAMP_STEP}>
        <Call x={drift.x + drift.width + 18} y={drift.y + drift.height / 2} delay={200} />
      </Part>
      <OnArrival actor={EDITOR} stop={EDIT_STOP}>
        <Flash {...account} corner={CHIP_CORNER} />
      </OnArrival>
      <Part steps={[QUIET_STEP]}>
        <OnArrival actor={EDITOR} stop={EDITED_STOP}>
          <CarriedChip from={layout.planChips.account} to={commitAt(layout, EDITED)} name={PLAN_NAMES.account} />
          <Ping
            x={account.x + account.width / 2}
            y={account.y + account.height / 2}
            r={account.width / 2 + 8}
            colour='holds'
            delay={1400}
          />
        </OnArrival>
      </Part>
      <Part steps={[QUIET_STEP]} until={QUIET_STEP + 1}>
        <Flow {...layout.oneWay} owner='agent' delay={600} />
      </Part>
      <OnArrival actor={KEEPER} stop={READ_PLAN_STOP}>
        <ReadSweep {...layout.planLine} corner={9} />
      </OnArrival>
      <OnArrival actor={KEEPER} stop={READ_CODE_STOP}>
        <ReadSweep {...layout.codeLine} corner={9} />
      </OnArrival>
      <Part steps={[STAMP_STEP]}>
        <OnArrival actor={KEEPER} stop={STAMP_STOP}>
          <CarriedChip from={layout.planChips.refunds} to={commitAt(layout, RESTAMPED)} name={PLAN_NAMES.refunds} />
        </OnArrival>
      </Part>
      <Notes spot={layout.note} />
      <Actor id={KEEPER} route={layout.keeper} stepStops={KEEPER_STOPS} names={['a7f2', 'd36a', '51fa', '9b05']} />
      <Actor id={EDITOR} route={layout.editor} stepStops={EDITOR_STOPS} names={['3c9e', '0e8c', 'c2d7']} />
    </>
  );
};

export const AChangeReachesThePlan = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
