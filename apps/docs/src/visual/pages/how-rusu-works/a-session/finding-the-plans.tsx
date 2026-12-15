import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { StoryStop } from '@/figure/figure-story';
import { FigureText } from '@/figure/figure-text';
import { FileCard } from '@/figure/file-card';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { ABSENT, type Route } from '@/figure/route';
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
  FIRST_TREE,
  Ground,
  type Layout,
  Links,
  NextAgents,
  PlaceRing,
  Plans,
  Request,
  STORY,
  TALL,
  WIDE,
  capsuleOf,
  chipOf,
  codeLeg,
  pingOn,
  planLeg,
} from './scene';

const NAME = 'Finding the plans';

const LABEL =
  'Finding the plans. The same project, with sign-in true again and the request, a history of refunds, waiting in its top row. A request never names its plan. Agent a7f2 searches coverage for the files of refunds, and the plans for the words of the request: both point at refunds.md and its code, which are ringed. It reads down the tree: the root README.md, then payments/ with its README.md and MEMORY.md, which appear beside the tree, then refunds.md. refunds.md holds paying refunds back, not their history, so the ring moves up to payments/, the lowest plan whose concern holds the request.';

const SUMMARY = 'the plans of a request are found before any work on it';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'searches coverage and the plans for the request: both point at refunds' },
  { agent: 'a7f2', text: 'reads the root README.md' },
  { agent: 'a7f2', text: 'reads payments/ with its README.md and MEMORY.md' },
  { agent: 'a7f2', text: 'reads refunds.md: it pays refunds back, and keeps no history' },
  { agent: 'a7f2', text: 'so the request belongs under payments/' },
];

const FOLDER_STEP = 3;
const REFUNDS_STEP = 4;
const PLACE_STEP = 5;

const NOTE_DROP = 24;

const AGENT = 'agent';

const CODE_STOP = 0;
const ROOT_STOP = 1;
const PAYMENTS_STOP = 2;
const REFUNDS_STOP = 3;
const PLACE_STOP = 4;

const STEP_STOPS = [CODE_STOP, ROOT_STOP, PAYMENTS_STOP, REFUNDS_STOP, PLACE_STOP];

const CARD_HEIGHT = 44;

const agentRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [
    codeLeg(layout, 'refunds'),
    planLeg(layout, 'root'),
    planLeg(layout, 'payments'),
    planLeg(layout, 'refunds'),
    planLeg(layout, 'payments'),
  ],
  exit: layout.exit,
});

const folderBoxes = (layout: Layout): { readme: Box; memory: Box } => ({
  readme: { ...layout.folderFiles.readme, width: layout.folderFiles.width, height: CARD_HEIGHT },
  memory: { ...layout.folderFiles.memory, width: layout.folderFiles.width, height: CARD_HEIGHT },
});

const under = (layout: Layout, box: Box): Point => ({
  x: box.x + box.width / 2,
  y: layout.rows.ledger.y + NOTE_DROP,
});

const drawingOf = (layout: Layout) => {
  const refunds = capsuleOf(layout, 'refunds');
  const payments = capsuleOf(layout, 'payments');
  const files = folderBoxes(layout);
  const caption = layout.folderFiles.caption;

  return (
    <>
      <Ground
        layout={layout}
        beads={[{ at: 'lastCommit' }, { at: 'lastStamp' }, { at: 'changed' }, { at: 'fixCommit' }, { at: 'fixStamp' }]}
      />
      <Part steps={[BASE_STEP]}>
        <CodeGroups layout={layout} />
        <Chips layout={layout} ids={FIRST_CODE} delay={400} />
        <Edges layout={layout} ids={FIRST_EDGES} delay={300} />
        <Links layout={layout} ids={FIRST_CODE} delay={900} />
        <Request layout={layout} />
      </Part>
      <Plans layout={layout} plans={FIRST_TREE} delay={350} steps={[BASE_STEP]} />
      <Part steps={[BASE_STEP]} until={PLACE_STEP}>
        <PlaceRing box={refunds} />
        <PlaceRing box={chipOf(layout, 'refunds')} />
      </Part>
      <Part steps={[FOLDER_STEP]}>
        <Added step={FOLDER_STEP} box={files.readme} corner={13}>
          <FileCard {...layout.folderFiles.readme} width={layout.folderFiles.width} name='README.md' owner='project' />
        </Added>
        <Added step={FOLDER_STEP} box={files.memory} corner={13}>
          <FileCard
            {...layout.folderFiles.memory}
            width={layout.folderFiles.width}
            name='MEMORY.md'
            owner='project'
            delay={150}
          />
        </Added>
        <FigureText x={caption.x} y={caption.y} kind='mono' className='fill-ink/60' delay={300}>
          payments/
        </FigureText>
      </Part>
      <ReasonNote at={under(layout, chipOf(layout, 'refunds'))} step={BASE_STEP} text='by coverage' />
      <ReasonNote at={under(layout, refunds)} step={BASE_STEP} text='by its words' />
      <ReasonNote at={under(layout, refunds)} step={REFUNDS_STEP} text='it keeps no history' />
      <Part steps={[PLACE_STEP]}>
        <PlaceRing box={payments} />
      </Part>
      <OnArrival actor={AGENT} stop={CODE_STOP}>
        <ReadSweep {...chipOf(layout, 'refunds')} corner={9} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={ROOT_STOP}>
        <ReadSweep {...capsuleOf(layout, 'root')} corner={15} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={PAYMENTS_STOP}>
        <ReadSweep {...payments} corner={15} />
        <ReadSweep {...files.readme} corner={13} delay={500} />
        <ReadSweep {...files.memory} corner={13} delay={900} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={REFUNDS_STOP}>
        <ReadSweep {...refunds} corner={15} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={PLACE_STOP}>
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
      <NextAgents layout={layout} stepCount={STEPS.length} path={['root', 'payments', 'refunds']} code='refunds' />
    </>
  );
};

export const FindingThePlans = () => (
  <StoryStop story={STORY} index={1} name={NAME} steps={STEPS}>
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
