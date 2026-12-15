import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { ABSENT } from '@/figure/agent/route';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import {
  type Box,
  type Reach,
  type Row,
  USER_LABEL,
  routeInto,
  rowIn,
} from '@/visual/pages/thoughts-in-progress/parts';

const LABEL =
  'One place on top of your projects. Three projects stand side by side: shop, a software project with Rusu in it, move abroad, a personal project, and errands, for one-off tasks. Each has to-dos. An agent can fix the export in shop and compare areas in move abroad. Only the user can sign the contract in shop, book an advisor in move abroad, and renew the passport in errands. Then orchestration appears above all three, with the surface on top of it. The three to-dos that only the user can do rise to the surface, and those of the agents stay in their projects. The user books the advisor and says when the appointment is: Tuesday 10:00. That goes into move abroad, where the to-do is done, and the item leaves the surface.';

const SUMMARY = 'what only the user can do rises to the surface, and what came of it goes back';

const STEPS: FigureStep[] = [
  { text: 'a software project with Rusu, a personal project, and errands for one-off tasks' },
  { text: 'each has to-dos: some an agent can do, and some only the user can' },
  { text: 'orchestration stands above them, with the surface on top' },
  { text: 'what only the user can do rises to the surface, and the rest stays in its project' },
  { text: 'the user does one, and says what came of it' },
  { text: 'that goes into the project, and the item leaves the surface' },
];

const PROJECTS_STEP = 1;
const TODOS_STEP = 2;
const TOP_STEP = 3;
const RISE_STEP = 4;
const DONE_STEP = 5;
const BACK_STEP = 6;

const FIRST_ROW = 62;
const ROW_STEP = 48;
const SURFACE_ROW = 50;
const OUTCOME_ROW = 2;
const RISE_MS = 1500;

type Todo = { name: string; row: number; outcome?: string };

type Project = { name: string; agent?: string; hasRusu?: boolean; forUser: Todo; forAgent?: Todo };

const PROJECTS: Project[] = [
  {
    name: 'shop',
    agent: 'a7f2',
    hasRusu: true,
    forUser: { name: 'sign the contract', row: 1 },
    forAgent: { name: 'fix the export', row: 2 },
  },
  {
    name: 'move abroad',
    agent: '3c9e',
    forUser: { name: 'book an advisor', row: 0, outcome: 'Tuesday 10:00' },
    forAgent: { name: 'compare areas', row: 1 },
  },
  { name: 'errands', forUser: { name: 'renew passport', row: 0 } },
];

type Spot = { box: Box; onSurface: Row; outcome: Row; rises: Bend };

type Layout = {
  width: number;
  height: number;
  user: Point;
  asks: Reach;
  surface: Box;
  orchestration: Box;
  lifts: Bend[];
  spots: Spot[];
  isNamingProjects: boolean;
  pools: { mint: Point; cyan: Point };
};

const WIDE_SURFACE: Box = { x: 194, y: 16, width: 738, height: 152 };
const TALL_SURFACE: Box = { x: 6, y: 100, width: 348, height: 250 };

const straight = (x: number, from: number, to: number): Bend => ({
  from: { x, y: from },
  to: { x, y: to },
  via: { x, y: (from + to) / 2 },
});

const WIDE_LEFTS = [218, 456, 694];
const WIDE_WIDTH = 222;

const middleOf = (left: number): number => left + WIDE_WIDTH / 2;

const wideSpot = (x: number): Spot => {
  const box = { x, y: 332, width: WIDE_WIDTH, height: 214 };
  const column = rowIn(box, 0);
  return {
    box,
    onSurface: { ...column, y: WIDE_SURFACE.y + SURFACE_ROW },
    outcome: { ...column, y: WIDE_SURFACE.y + SURFACE_ROW + ROW_STEP },
    rises: straight(middleOf(x), 324, 290),
  };
};

const tallSpot = (y: number, height: number, line: number): Spot => ({
  box: { x: 46, y, width: 308, height },
  onSurface: rowIn(TALL_SURFACE, SURFACE_ROW + line * ROW_STEP),
  outcome: rowIn(TALL_SURFACE, SURFACE_ROW + (line + 1) * ROW_STEP),
  rises: { from: { x: 38, y: y + 60 }, to: { x: 24, y: 466 }, via: { x: 14, y: y + 20 } },
});

const WIDE: Layout = {
  width: 940,
  height: 566,
  user: { x: 84, y: 86 },
  asks: { from: { x: 112, y: 86 }, to: { x: 184, y: 86 } },
  surface: WIDE_SURFACE,
  orchestration: { x: 194, y: 220, width: 738, height: 60 },
  lifts: WIDE_LEFTS.map(left => straight(middleOf(left), 212, 178)),
  spots: WIDE_LEFTS.map(wideSpot),
  isNamingProjects: false,
  pools: { mint: { x: 560, y: 110 }, cyan: { x: 440, y: 430 } },
};

const TALL: Layout = {
  width: 360,
  height: 1096,
  user: { x: 180, y: 34 },
  asks: { from: { x: 206, y: 40 }, to: { x: 250, y: 92 } },
  surface: TALL_SURFACE,
  orchestration: { x: 6, y: 396, width: 348, height: 60 },
  lifts: [straight(180, 390, 360)],
  spots: [tallSpot(500, 214, 0), tallSpot(730, 214, 2), tallSpot(960, 118, 1)],
  isNamingProjects: true,
  pools: { mint: { x: 180, y: 230 }, cyan: { x: 200, y: 740 } },
};

const stopsFrom = (step: number): number[] => STEPS.map((_, index) => (index + 1 >= step ? 0 : ABSENT));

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

interface ProjectDrawingProps {
  project: Project;
  spot: Spot;
  order: number;
  isNamed: boolean;
  user: Point;
}

const ProjectDrawing = ({ project, spot, order, isNamed, user }: ProjectDrawingProps) => {
  const { forUser, forAgent } = project;
  const rowAt = (index: number) => rowIn(spot.box, FIRST_ROW + index * ROW_STEP);
  const home = rowAt(forUser.row);
  const note = isNamed ? project.name : undefined;
  const atHome = <FolderRow {...home} name={forUser.name} owner='user' nameKind='thing' />;
  const shown = <FolderRow {...spot.onSurface} name={forUser.name} owner='user' nameKind='thing' note={note} />;

  return (
    <>
      <Place {...spot.box} name={project.name} delay={order * 160} steps={[PROJECTS_STEP]} />
      {project.hasRusu && <FolderRow {...rowAt(0)} name='_rusu/' owner='engine' delay={300} steps={[PROJECTS_STEP]} />}
      {forAgent && (
        <FolderRow
          {...rowAt(forAgent.row)}
          name={forAgent.name}
          owner='agent'
          nameKind='thing'
          delay={300 + order * 160}
          steps={[TODOS_STEP]}
        />
      )}
      <Part steps={[TODOS_STEP, RISE_STEP, BACK_STEP]}>
        {forUser.outcome ? (
          <StepGate from={BACK_STEP} otherwise={atHome}>
            <FolderRow {...home} name={forUser.name} owner='user' nameKind='thing' state='holds' />
          </StepGate>
        ) : (
          atHome
        )}
      </Part>
      <Flow {...spot.rises} owner='user' delay={RISE_MS + order * 220} steps={[RISE_STEP]} />
      <Part steps={[RISE_STEP, DONE_STEP]} until={forUser.outcome ? BACK_STEP : undefined}>
        <StepGate at={[RISE_STEP]} otherwise={shown}>
          <Travel from={home} to={spot.onSurface} delay={300 + order * 220}>
            {shown}
          </Travel>
        </StepGate>
      </Part>
      {forUser.outcome && (
        <OutcomeDrawing name={forUser.outcome} said={spot.outcome} kept={rowAt(OUTCOME_ROW)} user={user} />
      )}
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const placed = PROJECTS.flatMap((project, order) => {
    const spot = layout.spots[order];
    return spot ? [{ project, spot, order }] : [];
  });

  return (
    <>
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={260} colour='mint' />
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={240} colour='cyan' />
      <Place {...layout.orchestration} name='orchestration' steps={[TOP_STEP]} />
      <Place {...layout.surface} name='the surface' delay={400} steps={[TOP_STEP]} />
      {layout.lifts.map((lift, index) => (
        <Flow key={index} {...lift} owner='user' delay={RISE_MS + 300 + index * 220} steps={[RISE_STEP]} />
      ))}
      {placed.map(({ project, spot, order }) => (
        <ProjectDrawing
          key={project.name}
          project={project}
          spot={spot}
          order={order}
          isNamed={layout.isNamingProjects}
          user={layout.user}
        />
      ))}
      <User {...layout.user} label={USER_LABEL} steps={[DONE_STEP]} />
      <Flow {...layout.asks} owner='user' delay={200} steps={[DONE_STEP]} />
      {placed.map(({ project, spot, order }) =>
        project.agent ? (
          <Actor
            key={project.agent}
            id={project.agent}
            route={routeInto(spot.box)}
            stepStops={stopsFrom(PROJECTS_STEP)}
            rest='stay'
            restStop={0}
            names={[project.agent]}
            delay={order * 160}
          />
        ) : null,
      )}
      <Actor
        id='d07b'
        route={routeInto(layout.orchestration)}
        stepStops={stopsFrom(TOP_STEP)}
        rest='stay'
        restStop={0}
        names={['d07b']}
        delay={0}
      />
    </>
  );
};

export const OnePlaceOnTop = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
