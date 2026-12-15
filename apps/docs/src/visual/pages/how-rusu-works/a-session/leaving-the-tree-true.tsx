import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { PopCheck } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { StoryStop } from '@/figure/figure-story';
import { FigureText } from '@/figure/figure-text';
import { Commit } from '@/figure/history';
import { Part } from '@/figure/part';
import { ABSENT, type Leg, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { ReasonNote } from '@/visual/pages/how-rusu-works/maintaining-it/keeping-the-plans-true/what-is-true-now/reason-note';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

import {
  BASE_STEP,
  Chips,
  CodeGroups,
  Edges,
  FIRST_CODE,
  FIRST_EDGES,
  Ground,
  LEDGER_FOLDER,
  type Layout,
  LedgerGroup,
  Links,
  type Marked,
  NextAgents,
  Plans,
  Request,
  STORY,
  TALL,
  WIDE,
  beadAt,
  beadLeg,
  capsuleOf,
  checkOn,
  driftBox,
  pingOn,
  planLeg,
} from './scene';

const NAME = 'Leaving the tree true';

const LABEL =
  'Leaving the tree true. The same project, with the ledger a folder of store.md and view.md, all in progress, and the cursor on ledger/. Agent a7f2 has done its work. It sets the markers on what it worked: store.md, view.md and ledger/ are done. It carries the change up the tree: payments/ is done again, and the cursor moves back to account.md. It commits the code and the plans, a commit on the history that holds those markers. It stamps coverage last, a stamp after the commit that records that commit. A last check reads the stamp and finds no drift, a mint check where DRIFT.md stood.';

const SUMMARY = 'a session ends in a fixed order: the markers, a commit, the stamp last, and a check';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'sets the markers: store.md, view.md, then ledger/ are done' },
  { agent: 'a7f2', text: 'carries it up: payments/ is done, the cursor moves on' },
  { agent: 'a7f2', text: 'commits the code and the plans' },
  { agent: 'a7f2', text: 'stamps coverage last' },
  { agent: 'a7f2', text: 'a last check finds no drift' },
];

const CARRIED_STEP = 2;
const COMMIT_STEP = 3;
const STAMP_STEP = 4;
const CHECK_STEP = 5;

const READS = [
  { step: COMMIT_STEP, text: 'the commit holds those markers' },
  { step: STAMP_STEP, text: 'the stamp records that commit' },
  { step: CHECK_STEP, text: 'the check reads the stamp' },
];

const AGENT = 'agent';

const FOLDER_STOP = 0;
const PAYMENTS_STOP = 1;
const COMMIT_STOP = 2;
const STAMP_STOP = 3;
const CHECK_STOP = 4;

const STEP_STOPS = [FOLDER_STOP, PAYMENTS_STOP, COMMIT_STOP, STAMP_STOP, CHECK_STOP];

const MARK_MS = 500;
const LANDING_MS = 900;
const NO_DRIFT_LIFT = 8;

const STEADY: Marked[] = [
  { id: 'root', state: 'started' },
  { id: 'website', state: 'started' },
  { id: 'signIn', state: 'done' },
  { id: 'refunds', state: 'done' },
];

const NO_DRIFT_ROOM = 150;

const noDriftLeg = (box: Box): Leg => ({
  to: { x: box.x + NO_DRIFT_ROOM, y: box.y + NO_DRIFT_LIFT + 14 },
  tag: 'right',
});

const agentRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [
    planLeg(layout, 'ledger', LEDGER_FOLDER),
    planLeg(layout, 'payments'),
    beadLeg(layout, 'commit'),
    beadLeg(layout, 'stamp'),
    noDriftLeg(driftBox(layout)),
  ],
  exit: layout.exit,
});

const NoDrift = ({ box }: { box: Box }) => (
  <g>
    <PopCheck x={box.x + 22} y={box.y + NO_DRIFT_LIFT + 14} />
    <FigureText x={box.x + 44} y={box.y + NO_DRIFT_LIFT + 19} kind='mono' className='fill-ink/75' delay={300}>
      no drift
    </FigureText>
  </g>
);

const drawingOf = (layout: Layout) => {
  const folder = capsuleOf(layout, 'ledger', LEDGER_FOLDER);
  const payments = capsuleOf(layout, 'payments');
  const account = capsuleOf(layout, 'account');
  const drift = driftBox(layout);

  return (
    <>
      <Ground
        layout={layout}
        beads={[{ at: 'lastCommit' }, { at: 'lastStamp' }, { at: 'changed' }, { at: 'fixCommit' }, { at: 'fixStamp' }]}
      />
      <Part steps={[BASE_STEP]}>
        <CodeGroups layout={layout} isGrown />
        <LedgerGroup layout={layout} delay={400} />
        <Chips layout={layout} ids={[...FIRST_CODE, 'store', 'view']} delay={400} />
        <Edges layout={layout} ids={[...FIRST_EDGES, 'ledger', 'store', 'view']} delay={300} />
        <Links layout={layout} ids={[...FIRST_CODE, 'store', 'view']} delay={900} />
        <Request layout={layout} />
      </Part>
      <Plans layout={layout} plans={STEADY} delay={350} steps={[BASE_STEP]} />
      <Plans
        layout={layout}
        plans={[
          { id: 'store', state: 'done' },
          { id: 'view', state: 'done' },
        ]}
        delay={MARK_MS}
        steps={[BASE_STEP]}
      />
      <Plans
        layout={layout}
        plans={[{ id: 'ledger', label: LEDGER_FOLDER, state: 'done', isCursor: true }]}
        delay={MARK_MS + 400}
        steps={[BASE_STEP]}
        until={CARRIED_STEP}
      />
      <Plans
        layout={layout}
        plans={[
          { id: 'payments', state: 'started' },
          { id: 'account', state: 'started' },
        ]}
        delay={350}
        steps={[BASE_STEP]}
        until={CARRIED_STEP}
      />
      <Part steps={[BASE_STEP]}>
        {checkOn(capsuleOf(layout, 'store'))}
        {checkOn(capsuleOf(layout, 'view'))}
      </Part>
      <Part steps={[CARRIED_STEP]}>
        <Added step={CARRIED_STEP} box={payments} corner={15}>
          <Plans
            layout={layout}
            plans={[
              { id: 'payments', state: 'done' },
              { id: 'ledger', label: LEDGER_FOLDER, state: 'done' },
            ]}
          />
        </Added>
        <Added step={CARRIED_STEP} box={account} corner={15}>
          <Plans layout={layout} plans={[{ id: 'account', state: 'started', isCursor: true }]} delay={500} />
        </Added>
      </Part>
      <Commit
        {...beadAt(layout, 'commit')}
        label='commit'
        side={layout.commitSide}
        delay={LANDING_MS}
        steps={[COMMIT_STEP]}
      />
      <Commit {...beadAt(layout, 'stamp')} kind='stamp' label='stamp' delay={LANDING_MS} steps={[STAMP_STEP]} />
      <Part steps={[CHECK_STEP]}>
        <NoDrift box={drift} />
      </Part>
      {READS.map(({ step, text }) => (
        <ReasonNote key={step} at={layout.reason} step={step} text={text} />
      ))}
      <OnArrival actor={AGENT} stop={FOLDER_STOP}>
        {pingOn(folder)}
      </OnArrival>
      <OnArrival actor={AGENT} stop={PAYMENTS_STOP}>
        {pingOn(payments)}
      </OnArrival>
      <Actor
        id={AGENT}
        route={agentRoute(layout)}
        stepStops={STEP_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <NextAgents
        layout={layout}
        stepCount={STEPS.length}
        path={['root', 'payments', 'ledger', 'store']}
        code='store'
        labels={{ ledger: LEDGER_FOLDER }}
      />
    </>
  );
};

export const LeavingTheTreeTrue = () => (
  <StoryStop story={STORY} index={4} name={NAME} steps={STEPS}>
    <Figure
      label={LABEL}
      summary={SUMMARY}
      steps={STEPS}
      wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
      tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
      isNarrated={false}
    />
  </StoryStop>
);
