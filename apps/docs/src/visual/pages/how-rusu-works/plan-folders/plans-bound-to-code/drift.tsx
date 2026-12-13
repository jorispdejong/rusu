import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { Flash, Ping } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Flow } from '@/figure/flow';
import { Landing } from '@/figure/history';
import { Part } from '@/figure/part';
import { ABSENT, type Route } from '@/figure/route';
import { OnStep } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';

import {
  CODE_NAMES,
  COMMITS,
  Carry,
  type CodeFile,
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
  TO_CARD_CODE,
  TO_CARD_PLAN,
  TO_CREDIT_CODE,
  WIDE_BASE,
  beside,
  codeBox,
  commitAt,
  overBead,
  planBox,
} from './scene';

const LABEL =
  'Drift. refunds.md is covered by coverage.json, with refunds.ts and rules.ts stamped at the commit a0ac. Agent a7f2 changes refunds.ts so refunds go to store credit, and commits it after the stamp. DRIFT.md pops into the plan folders, and refunds.md is flagged as out of date. The flag is certain, because it reads only the history: a covered file changed after its stamp. Whether the plan is still right is left to an agent, which DRIFT.md calls. Agent 3c9e then edits the text of account.md and commits it, and nothing is flagged, because editing a plan never causes drift. Drift runs only from the code to the plan.';

const SUMMARY = 'a covered file that changes after its stamp flags its plan, and only the code can cause it';

const STEPS: FigureStep[] = [
  { text: 'refunds.md is covered, and its code is stamped at a0ac' },
  { agent: 'a7f2', text: 'changes refunds.ts, so refunds go to store credit' },
  { agent: 'a7f2', text: 'commits it, after the stamp' },
  { text: 'DRIFT.md pops in, and refunds.md is flagged' },
  { text: 'the flag is certain: it reads only the history' },
  { text: 'whether the plan is still right is left to an agent' },
  { agent: '3c9e', text: 'edits the text of account.md' },
  { agent: '3c9e', text: 'commits it, and nothing is flagged: drift runs only from code to plan' },
];

const GROUND_STEP = 1;
const CHANGE_STEP = 2;
const COMMIT_STEP = 3;
const FLAG_STEP = 4;
const CERTAIN_STEP = 5;
const AGENT_STEP = 6;
const QUIET_STEP = 8;

const CHANGER = 'changer';
const EDITOR = 'editor';
const WORK_STOP = 0;
const BEAD_STOP = 1;

const CHANGER_STOPS = [ABSENT, WORK_STOP, BEAD_STOP, BEAD_STOP, BEAD_STOP, BEAD_STOP, BEAD_STOP, BEAD_STOP];
const EDITOR_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, WORK_STOP, BEAD_STOP];

const STAMPED = 1;
const CHANGED = 2;
const EDITED = 3;
const COVERED: CodeFile[] = ['refunds', 'rules'];

type Figure3 = Layout & { changer: Route; editor: Route };

const WIDE: Figure3 = {
  ...WIDE_BASE,
  changer: {
    from: { x: -40, y: 300 },
    legs: [
      { to: beside(WIDE_BASE.codeLine), tag: 'right' },
      { to: overBead(WIDE_BASE, CHANGED), tag: 'right' },
    ],
    exit: { x: -40, y: 390 },
  },
  editor: {
    from: { x: 980, y: 60 },
    legs: [
      { to: { x: 740, y: 110 }, tag: 'right' },
      { to: overBead(WIDE_BASE, EDITED), tag: 'right', via: { x: 400, y: 280 } },
    ],
    exit: { x: 980, y: 390 },
  },
};

const TALL: Figure3 = {
  ...TALL_BASE,
  changer: {
    from: { x: 400, y: 171 },
    legs: [
      { to: beside(TALL_BASE.codeLine), tag: 'right' },
      { to: overBead(TALL_BASE, CHANGED), tag: 'right', via: { x: 360, y: 420 } },
    ],
    exit: { x: -40, y: 630 },
  },
  editor: {
    from: { x: 400, y: 330 },
    legs: [
      { to: { x: 265, y: 335 }, tag: 'right' },
      { to: overBead(TALL_BASE, EDITED), tag: 'right', via: { x: 380, y: 520 } },
    ],
    exit: { x: 400, y: 700 },
  },
};

const drawingOf = (layout: Figure3) => {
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
          { index: 0, kinds: [{ from: GROUND_STEP, kind: 'work' }] },
          { index: STAMPED, kinds: [{ from: GROUND_STEP, kind: 'stamp' }] },
          { index: CHANGED, kinds: [{ from: COMMIT_STEP, kind: 'changed' }] },
          { index: EDITED, kinds: [{ from: QUIET_STEP, kind: 'work' }] },
        ]}
      />
      <Lines
        layout={layout}
        steps={[GROUND_STEP]}
        code={{ before: TO_CARD_CODE, after: TO_CREDIT_CODE, changeAt: CHANGE_STEP }}
        plan={{ before: TO_CARD_PLAN }}
      />
      <NewChip at={layout.planChips.coverage} name={PLAN_NAMES.coverage} step={GROUND_STEP} />
      <Part steps={[GROUND_STEP]}>
        <Entries layout={layout} entries={COVERED.map(file => ({ file, stamp: COMMITS[STAMPED] }))} />
        {COVERED.map((file, order) => (
          <StampLine key={file} layout={layout} file={file} commit={STAMPED} delay={800 + order * 200} />
        ))}
      </Part>
      <OnArrival actor={CHANGER} stop={WORK_STOP}>
        <Flash {...codeBox(layout, 'refunds')} corner={9} />
      </OnArrival>
      <Part steps={[COMMIT_STEP]}>
        <OnArrival actor={CHANGER} stop={BEAD_STOP}>
          <Carry from={layout.code.refunds} to={changed} name={CODE_NAMES.refunds} />
        </OnArrival>
      </Part>
      <NewChip at={layout.planChips.drift} name={PLAN_NAMES.drift} step={FLAG_STEP} />
      <Part steps={[FLAG_STEP]}>
        <StaleRing box={refunds} />
      </Part>
      <OnStep at={[CERTAIN_STEP]}>
        <Landing from={{ x: stamp.x, y: stamp.y - 34 }} to={changed} />
        <Ping x={drift.x + drift.width / 2} y={drift.y + drift.height / 2} r={drift.width / 2 + 8} delay={900} />
      </OnStep>
      <Call x={drift.x + drift.width + 18} y={drift.y + drift.height / 2} delay={200} steps={[AGENT_STEP]} />
      <OnArrival actor={EDITOR} stop={WORK_STOP}>
        <Flash {...account} corner={9} />
      </OnArrival>
      <Part steps={[QUIET_STEP]}>
        <OnArrival actor={EDITOR} stop={BEAD_STOP}>
          <Carry from={layout.planChips.account} to={commitAt(layout, EDITED)} name={PLAN_NAMES.account} />
          <Ping
            x={account.x + account.width / 2}
            y={account.y + account.height / 2}
            r={account.width / 2 + 8}
            colour='holds'
            delay={1400}
          />
        </OnArrival>
        <Flow {...layout.oneWay} owner='agent' delay={600} />
      </Part>
      <Actor id={CHANGER} route={layout.changer} stepStops={CHANGER_STOPS} names={['a7f2', 'd36a', '51fa']} />
      <Actor id={EDITOR} route={layout.editor} stepStops={EDITOR_STOPS} names={['3c9e', '0e8c', 'c2d7']} />
    </>
  );
};

export const Drift = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
