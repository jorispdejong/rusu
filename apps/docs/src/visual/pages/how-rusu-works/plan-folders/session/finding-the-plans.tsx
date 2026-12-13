import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Ping, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FileCard } from '@/figure/file-card';
import { Part } from '@/figure/part';
import { type PlanState, PlanTree } from '@/figure/plan-tree';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

import {
  BASE_STEP,
  Ground,
  type Layout,
  NextAgents,
  type PlanId,
  TALL,
  WIDE,
  capsuleOf,
  chipOf,
  codeLeg,
  lastSession,
  pingOn,
  planLeg,
  planOf,
  standLeg,
  unionOf,
} from './scene';

const LABEL =
  'Finding the plans of a request. The project holds a website with sign-in and account, and payments with refunds, and its plan folders hold the same tree. Agent a7f2 arrives with a request to change how refunds are paid, which names no plan. It searches coverage for the files of refunds, and coverage points at the plan of refunds. It searches the text of the plans for the words of the request, and finds the same plan. Then it reads down the tree: the root README.md, then the folder payments with its README.md and MEMORY.md, and last the plan refunds.md. Agent after agent then walks down the tree, to the code and its plan, and out through a commit and a stamp.';

const SUMMARY = 'the plans of a request are found by coverage and by their words, and read down the tree';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'arrives with a request: change how refunds are paid' },
  { agent: 'a7f2', text: 'searches coverage for the files of refunds' },
  { agent: 'a7f2', text: 'searches the plans for the words of the request' },
  { agent: 'a7f2', text: 'reads down the tree, from the root README.md' },
  { agent: 'a7f2', text: 'reads payments with its README.md and MEMORY.md' },
  { agent: 'a7f2', text: 'reads refunds.md, the plan of the request' },
];

const COVERAGE_STEP = 2;
const FOLDER_STEP = 5;

const AGENT = 'agent';

const ENTRY_STOP = 0;
const CODE_STOP = 1;
const SEARCH_STOP = 2;
const ROOT_STOP = 3;
const PAYMENTS_STOP = 4;
const REFUNDS_STOP = 5;

const STEP_STOPS = [ENTRY_STOP, CODE_STOP, SEARCH_STOP, ROOT_STOP, PAYMENTS_STOP, REFUNDS_STOP];

const FILE_CORNER = 13;
const FILE_HEIGHT = 44;
const FOUND_GAP = 6;
const FOUND_AFTER_MS = 700;

const agentRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [
    standLeg(layout.entry),
    codeLeg(layout, 'refunds'),
    standLeg(layout.searchStand),
    planLeg(layout, 'root'),
    planLeg(layout, 'payments'),
    planLeg(layout, 'refunds'),
  ],
  exit: layout.exit,
});

const folderFileBoxes = (layout: Layout): { readme: Box; memory: Box } => ({
  readme: { ...layout.folderFiles.readme, width: layout.folderFiles.width, height: FILE_HEIGHT },
  memory: { ...layout.folderFiles.memory, width: layout.folderFiles.width, height: FILE_HEIGHT },
});

const FoundRing = ({ box }: { box: Box }) => (
  <rect
    x={box.x - FOUND_GAP}
    y={box.y - FOUND_GAP}
    width={box.width + FOUND_GAP * 2}
    height={box.height + FOUND_GAP * 2}
    rx={box.height / 2 + FOUND_GAP}
    fill='none'
    strokeWidth='2'
    className='stroke-mint'
  />
);

const foundPing = (box: Box) => (
  <Ping
    x={box.x + box.width / 2}
    y={box.y + box.height / 2}
    r={box.width / 2 + 8}
    colour='holds'
    delay={FOUND_AFTER_MS}
  />
);

const drawingOf = (layout: Layout) => {
  const plan = (id: PlanId, state: PlanState, isCursor = false) => planOf(layout, id, state, isCursor);
  const refunds = capsuleOf(layout, 'refunds');
  const files = folderFileBoxes(layout);

  return (
    <>
      <Ground layout={layout} />
      <PlanTree
        plans={[
          plan('root', 'started'),
          plan('website', 'started'),
          plan('payments', 'done'),
          plan('signIn', 'done'),
          plan('account', 'started', true),
          plan('refunds', 'done'),
        ]}
        delay={300}
        steps={[BASE_STEP]}
      />
      <Part steps={[COVERAGE_STEP]}>
        <FoundRing box={refunds} />
      </Part>
      <Part steps={[FOLDER_STEP]}>
        <Added step={FOLDER_STEP} box={unionOf([files.readme, files.memory])} corner={FILE_CORNER}>
          <FileCard {...layout.folderFiles.readme} width={layout.folderFiles.width} name='README.md' owner='project' />
          <FileCard
            {...layout.folderFiles.memory}
            width={layout.folderFiles.width}
            name='MEMORY.md'
            owner='project'
            delay={150}
          />
        </Added>
      </Part>
      <OnArrival actor={AGENT} stop={CODE_STOP}>
        <ReadSweep {...chipOf(layout, 'refunds')} corner={9} />
        {foundPing(refunds)}
      </OnArrival>
      <OnArrival actor={AGENT} stop={SEARCH_STOP}>
        <ReadSweep {...layout.plans} corner={14} />
        {foundPing(refunds)}
      </OnArrival>
      <OnArrival actor={AGENT} stop={ROOT_STOP}>
        {pingOn(capsuleOf(layout, 'root'))}
      </OnArrival>
      <OnArrival actor={AGENT} stop={PAYMENTS_STOP}>
        {pingOn(capsuleOf(layout, 'payments'))}
        <ReadSweep {...files.readme} corner={FILE_CORNER} delay={300} />
        <ReadSweep {...files.memory} corner={FILE_CORNER} delay={700} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={REFUNDS_STOP}>
        <ReadSweep {...refunds} corner={refunds.height / 2} />
      </OnArrival>
      <Actor
        id={AGENT}
        route={agentRoute(layout)}
        stepStops={STEP_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <NextAgents layout={layout} stepCount={STEPS.length} beads={lastSession(layout)} />
    </>
  );
};

export const FindingThePlans = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
