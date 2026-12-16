import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import type { Route } from '@/figure/agent/route';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

import {
  ASSISTANT,
  type Box,
  type Row,
  USER_LABEL,
  childRow,
  routeInto,
  routeThrough,
  rowBelow,
  rowIn,
  stopsFrom,
  workSpot,
} from './parts';
import { FIRST_ROW, type Layout, type Spot, TALL, WIDE } from './what-needs-you-layout';

const LABEL =
  'Only what needs you reaches you. Two projects, shop and move-abroad, stand beside the one-offs of orchestration. Each has to-dos. An agent can fix the export in shop, compare areas in move-abroad and look for a holiday in the one-offs. Only the user can sign the contract in shop, book an advisor in move-abroad and renew the passport. The surface appears on top, with a short status of each project. The three to-dos that only the user can do rise to it, and those of the agents stay where they are. The user books the advisor and says when the appointment is: Tuesday 10:00. That goes into move-abroad, where the to-do is done, and the item leaves the surface.';

const SUMMARY = 'what only the user can do rises to the surface, and what came of it goes back';

const STEPS: FigureStep[] = [
  { text: 'every project and every one-off has to-dos, for the user and for agents' },
  { text: 'the surface stands on top, with a short status of each project' },
  { text: 'what only the user can do rises to it, and the rest stays in its place' },
  { text: 'the user does one, and says what came of it' },
  { text: 'that goes into the project, and the item leaves the surface' },
];

const TODOS_STEP = 1;
const SURFACE_STEP = 2;
const RISE_STEP = 3;
const DONE_STEP = 4;
const BACK_STEP = 5;

const FOLDER_ROW = 50;
const RISE_MS = 1500;

type Source = {
  name: string;
  agent: string;
  status?: string;
  forUser: string;
  forAgent: string;
  outcome?: string;
  folder?: string;
};

const SOURCES: Source[] = [
  { name: 'shop/', agent: 'a7f2', status: 'opens in May', forUser: 'sign the contract', forAgent: 'fix the export' },
  {
    name: 'move-abroad/',
    agent: '3c9e',
    status: 'visa is in',
    forUser: 'book an advisor',
    forAgent: 'compare areas',
    outcome: 'Tuesday 10:00',
  },
  {
    name: 'one-offs/',
    folder: 'orchestration/',
    agent: ASSISTANT,
    forUser: 'renew my passport',
    forAgent: 'find a holiday',
  },
];

const USER_ROW = 0;
const AGENT_ROW = 1;
const OUTCOME_ROW = 2;

const headOf = (box: Box): Row => rowIn(box, FOLDER_ROW);

const firstRowOf = (source: Source, box: Box): Row =>
  source.folder ? childRow(headOf(box), 1) : rowIn(box, FIRST_ROW);

const routeOf = (source: Source, box: Box): Route =>
  source.folder ? routeThrough({ x: box.x - 30, y: box.y + FOLDER_ROW }, [workSpot(headOf(box))]) : routeInto(box);

interface OutcomeDrawingProps {
  name: string;
  said: Row;
  kept: Row;
  user: Point;
}

const OutcomeDrawing = ({ name, said, kept, user }: OutcomeDrawingProps) => {
  const inProject = <FolderRow {...kept} name={name} owner='user' nameKind='thing' />;

  return (
    <>
      <Part steps={[DONE_STEP]} until={BACK_STEP}>
        <Travel from={user} to={said} delay={500}>
          <FolderRow {...said} name={name} owner='user' nameKind='thing' />
        </Travel>
      </Part>
      <Part steps={[BACK_STEP]}>
        <StepGate at={[BACK_STEP]} otherwise={inProject}>
          <Travel from={said} to={kept} delay={300}>
            {inProject}
          </Travel>
        </StepGate>
      </Part>
    </>
  );
};

interface SourceDrawingProps {
  source: Source;
  spot: Spot;
  order: number;
  isNamed: boolean;
  user: Point;
}

const SourceDrawing = ({ source, spot, order, isNamed, user }: SourceDrawingProps) => {
  const first = firstRowOf(source, spot.box);
  const home = rowBelow(first, USER_ROW);
  const atHome = <FolderRow {...home} name={source.forUser} owner='user' nameKind='thing' delay={300 + order * 160} />;
  const note = isNamed ? source.name : undefined;
  const shown = <FolderRow {...spot.onSurface} name={source.forUser} owner='user' nameKind='thing' note={note} />;

  return (
    <>
      {source.folder ? (
        <FolderCard {...spot.box} name={source.folder} delay={order * 160} steps={[TODOS_STEP]}>
          <FolderRow {...headOf(spot.box)} name={source.name} owner='project' delay={200 + order * 160} />
        </FolderCard>
      ) : (
        <Place {...spot.box} name={source.name} delay={order * 160} steps={[TODOS_STEP]} />
      )}
      <FolderRow
        {...rowBelow(first, AGENT_ROW)}
        name={source.forAgent}
        owner='agent'
        nameKind='thing'
        delay={420 + order * 160}
        steps={[TODOS_STEP]}
      />
      <Part steps={[TODOS_STEP, RISE_STEP, BACK_STEP]}>
        {source.outcome ? (
          <StepGate from={BACK_STEP} otherwise={atHome}>
            <FolderRow {...home} name={source.forUser} owner='user' nameKind='thing' state='holds' />
          </StepGate>
        ) : (
          atHome
        )}
      </Part>
      {spot.status && (
        <FolderRow
          {...spot.status}
          name={source.name}
          owner='project'
          note={source.status}
          delay={500 + order * 200}
          steps={[SURFACE_STEP]}
        />
      )}
      <Flow {...spot.rises} owner='user' delay={RISE_MS + order * 220} steps={[RISE_STEP]} />
      <Part steps={[RISE_STEP, DONE_STEP]} until={source.outcome ? BACK_STEP : undefined}>
        <StepGate at={[RISE_STEP]} otherwise={shown}>
          <Travel from={home} to={spot.onSurface} delay={300 + order * 220}>
            {shown}
          </Travel>
        </StepGate>
      </Part>
      {source.outcome && (
        <OutcomeDrawing name={source.outcome} said={spot.outcome} kept={rowBelow(first, OUTCOME_ROW)} user={user} />
      )}
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const placed = SOURCES.flatMap((source, order) => {
    const spot = layout.spots[order];
    return spot ? [{ source, spot, order }] : [];
  });

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...layout.surface} name='the surface' steps={[SURFACE_STEP]} />
      {placed.map(({ source, spot, order }) => (
        <SourceDrawing
          key={source.name}
          source={source}
          spot={spot}
          order={order}
          isNamed={layout.isNamingSources}
          user={layout.user}
        />
      ))}
      <User {...layout.user} label={USER_LABEL} delay={400} steps={[SURFACE_STEP]} />
      <Flow {...layout.asks} owner='user' delay={200} steps={[DONE_STEP]} />
      {placed.map(({ source, spot, order }) => (
        <Actor
          key={source.agent}
          id={source.agent}
          route={routeOf(source, spot.box)}
          stepStops={stopsFrom(STEPS.length, TODOS_STEP)}
          rest='stay'
          restStop={0}
          names={[source.agent]}
          delay={order * 160}
        />
      ))}
    </>
  );
};

export const OnlyWhatNeedsYou = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
