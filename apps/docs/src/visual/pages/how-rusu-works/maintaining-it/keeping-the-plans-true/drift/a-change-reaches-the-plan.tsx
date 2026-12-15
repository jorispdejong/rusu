import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Call } from '@/figure/drawings/call';
import { Flash, Ping, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Landing } from '@/figure/drawings/history';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { KeptMark } from '@/visual/pages/how-rusu-works/kept-mark';
import { markOf } from '@/visual/pages/how-rusu-works/parts';

import {
  CODE_NAMES,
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
  TO_CARD_CODE,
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
  'A change reaches the plan. refunds.md says refunds go to the card, and coverage.json binds it to refunds.ts and rules.ts, both stamped at the commit a0ac. Agent a7f2 changes refunds.ts so refunds go to store credit, and commits it as c41d. The plan does not move, and it reads exactly as true as before: it is stale. DRIFT.md pops into the plan folders and flags refunds.md, and the flag is certain, because it reads only the history: a covered file changed after its stamp. Whether the plan is still right is left to an agent. Agent 3c9e edits the text of account.md and commits it, and nothing is flagged, because drift runs only from the code to the plan. A label reads: a plan edit flags nothing. Agent a7f2 then reads refunds.md and refunds.ts side by side, finds the plan wrong, and rewrites it: refunds go to store credit. A label reads: kept if right, rewritten if wrong. It commits e5f0, and refunds.ts is stamped again at that newest commit. A label reads: stamped again either way. rules.ts keeps its stamp. DRIFT.md is gone, and the plan holds again. Agent after agent keeps bringing the plan back to true as the code changes.';

const SUMMARY = 'a change to the code flags its plan, and an agent brings the plan back to true and stamps it again';

const STEPS: FigureStep[] = [
  { text: 'plan and code agree, and the code is stamped at a0ac' },
  { agent: 'a7f2', text: 'changes refunds.ts, so refunds go to store credit' },
  { agent: 'a7f2', text: 'commits it: the plan does not move, and is stale' },
  { text: 'DRIFT.md flags refunds.md: its code changed after the stamp' },
  { text: 'whether the plan is still right is left to an agent' },
  { agent: '3c9e', text: 'edits the text of account.md' },
  { agent: '3c9e', text: 'commits it, and nothing is flagged: drift runs only from code to plan' },
  { agent: 'a7f2', text: 'reads refunds.md: refunds go to the card' },
  { agent: 'a7f2', text: 'reads refunds.ts beside it: the plan is wrong' },
  { agent: 'a7f2', text: 'rewrites the plan: refunds go to store credit' },
  { agent: 'a7f2', text: 'commits, stamps refunds.ts again, and DRIFT.md is gone' },
];

const GROUND_STEP = 1;
const CHANGE_STEP = 2;
const COMMIT_STEP = 3;
const FLAG_STEP = 4;
const AGENT_STEP = 5;
const QUIET_STEP = 7;
const REWRITE_STEP = 10;
const STAMP_STEP = 11;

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
const EDITOR_STOPS = STEPS.map((_, index) =>
  index + 1 < QUIET_STEP - 1 ? ABSENT : index + 1 < QUIET_STEP ? EDIT_STOP : EDITED_STOP,
);

const STAMPED = 1;
const CHANGED = 2;
const EDITED = 3;
const RESTAMPED = 4;

type Story = Layout & { keeper: Route; editor: Route; note: { x: number; y: number } };

const NOTE_SIZE = 14;
const NOTE_ROOM = 9;

const NOTES = [
  { text: 'a plan edit flags nothing', step: QUIET_STEP, until: QUIET_STEP + 1 },
  { text: 'kept if right, rewritten if wrong', step: REWRITE_STEP, until: STAMP_STEP },
  { text: 'stamped again either way', step: STAMP_STEP },
];

interface NotesProps {
  layout: Story;
}

const Notes = ({ layout }: NotesProps) => (
  <>
    {NOTES.map(note => {
      const width = textWidth(note.text, NOTE_SIZE) + NOTE_ROOM * 2;
      const box = { x: layout.note.x - width / 2, y: layout.note.y - 12, width, height: 24 };

      return (
        <Part key={note.text} steps={[note.step]} until={note.until}>
          <Added step={note.step} box={box} corner={12}>
            <rect {...box} rx='12' className='fill-surface' />
            <FigureText x={layout.note.x} y={layout.note.y + 5} kind='note' anchor='middle'>
              {note.text}
            </FigureText>
          </Added>
        </Part>
      );
    })}
  </>
);

const keeperOf = (layout: Layout, from: { x: number; y: number }, exit: { x: number; y: number }): Route => ({
  from,
  legs: [
    { to: beside(layout.codeLine), tag: 'below' },
    { to: overBead(layout, CHANGED), tag: 'right' },
    { to: underPlanLine(layout), tag: 'below' },
    { to: beside(layout.codeLine, 22), tag: 'below' },
    { to: underPlanLine(layout, -24), tag: 'below' },
    { to: overBead(layout, RESTAMPED), tag: 'right' },
  ],
  exit,
});

const WIDE: Story = {
  ...WIDE_BASE,
  keeper: keeperOf(WIDE_BASE, { x: -40, y: 300 }, { x: 980, y: 390 }),
  note: { x: 790, y: 56 },
  editor: {
    from: { x: 980, y: 60 },
    legs: [
      { to: { x: 752, y: 110 }, tag: 'right' },
      { to: overBead(WIDE_BASE, EDITED), tag: 'right', via: { x: 400, y: 280 } },
    ],
    exit: { x: 980, y: 390 },
  },
};

const TALL: Story = {
  ...TALL_BASE,
  keeper: keeperOf(TALL_BASE, { x: 400, y: 171 }, { x: 400, y: 700 }),
  note: { x: 180, y: 582 },
  editor: {
    from: { x: 400, y: 335 },
    legs: [
      { to: { x: 265, y: 335 }, tag: 'right' },
      { to: overBead(TALL_BASE, EDITED), tag: 'right', via: { x: 380, y: 520 } },
    ],
    exit: { x: 400, y: 700 },
  },
};

const drawingOf = (layout: Story) => {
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
        <Flash {...codeBox(layout, 'refunds')} corner={9} />
      </OnArrival>
      <Part steps={[COMMIT_STEP]}>
        <OnArrival actor={KEEPER} stop={CHANGED_STOP}>
          <Carry from={layout.code.refunds} to={changed} name={CODE_NAMES.refunds} />
        </OnArrival>
      </Part>
      <NewChip at={layout.planChips.drift} name={PLAN_NAMES.drift} step={FLAG_STEP} until={STAMP_STEP} />
      <Part steps={[FLAG_STEP]}>
        <StepGate from={FLAG_STEP} until={STAMP_STEP}>
          <StaleRing box={refunds} />
        </StepGate>
        <StepGate from={STAMP_STEP}>
          <KeptMark
            actor={KEEPER}
            stop={STAMP_STOP}
            behindAt={CODE_STOP}
            box={refunds}
            corner={9}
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
        <Flash {...account} corner={9} />
      </OnArrival>
      <Part steps={[QUIET_STEP]}>
        <OnArrival actor={EDITOR} stop={EDITED_STOP}>
          <Carry from={layout.planChips.account} to={commitAt(layout, EDITED)} name={PLAN_NAMES.account} />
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
          <Carry from={layout.planChips.refunds} to={commitAt(layout, RESTAMPED)} name={PLAN_NAMES.refunds} />
        </OnArrival>
      </Part>
      <Notes layout={layout} />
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
