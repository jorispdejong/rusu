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
  'One place on top of your projects. Three projects stand side by side: shop, a software project with Rusu in it, move abroad, a personal project, and errands, for one-off tasks. Each has to-dos. An agent can fix the export in shop and compare areas in move abroad. Only the user can sign the contract in shop, book an advisor in move abroad, and renew the passport in errands. Then orchestration appears on top of all three, with a part in it called needs you. The three to-dos that only the user can do show there, and those of the agents stay in their projects. The user books the advisor, and the to-do is done in needs you and in move abroad at once.';

const SUMMARY = 'what only the user can do shows in one place, on top of every project';

const STEPS: FigureStep[] = [
  { text: 'a software project with Rusu, a personal project, and errands for one-off tasks' },
  { text: 'each has to-dos: some an agent can do, and some only the user can' },
  { text: 'orchestration stands on top, with one part for where the user is needed' },
  { text: 'what only the user can do shows there, and the rest stays in its project' },
  { text: 'the user does one, and it is done in its project too' },
];

const PROJECTS_STEP = 1;
const TODOS_STEP = 2;
const TOP_STEP = 3;
const NEEDS_STEP = 4;
const DONE_STEP = 5;

const FIRST_ROW = 62;
const ROW_STEP = 48;
const NEEDS_ROW = 50;
const RISE_MS = 1500;

type Todo = { name: string; row: number; isDone?: boolean };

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
    forUser: { name: 'book an advisor', row: 0, isDone: true },
    forAgent: { name: 'compare areas', row: 1 },
  },
  { name: 'errands', forUser: { name: 'renew passport', row: 0 } },
];

type Spot = { box: Box; needs: Row; rises: Bend };

type Layout = {
  width: number;
  height: number;
  user: Point;
  asks: Reach;
  orchestration: Box;
  needs: Box;
  spots: Spot[];
  isNamingProjects: boolean;
  pools: { mint: Point; cyan: Point };
};

const WIDE_NEEDS: Box = { x: 206, y: 64, width: 714, height: 106 };
const TALL_NEEDS: Box = { x: 18, y: 152, width: 324, height: 202 };

const wideSpot = (x: number): Spot => {
  const box = { x, y: 262, width: 222, height: 214 };
  const middle = x + box.width / 2;
  return {
    box,
    needs: { ...rowIn(box, 0), y: WIDE_NEEDS.y + NEEDS_ROW },
    rises: { from: { x: middle, y: 252 }, to: { x: middle, y: 196 }, via: { x: middle, y: 224 } },
  };
};

const tallSpot = (y: number, height: number, index: number): Spot => ({
  box: { x: 46, y, width: 308, height },
  needs: rowIn(TALL_NEEDS, NEEDS_ROW + index * ROW_STEP),
  rises: { from: { x: 38, y: y + 60 }, to: { x: 24, y: 378 }, via: { x: 14, y: y + 20 } },
});

const WIDE: Layout = {
  width: 940,
  height: 496,
  user: { x: 84, y: 116 },
  asks: { from: { x: 112, y: 116 }, to: { x: 184, y: 116 } },
  orchestration: { x: 194, y: 16, width: 738, height: 168 },
  needs: WIDE_NEEDS,
  spots: [wideSpot(218), wideSpot(456), wideSpot(694)],
  isNamingProjects: false,
  pools: { mint: { x: 560, y: 110 }, cyan: { x: 440, y: 370 } },
};

const TALL: Layout = {
  width: 360,
  height: 956,
  user: { x: 180, y: 34 },
  asks: { from: { x: 206, y: 40 }, to: { x: 250, y: 92 } },
  orchestration: { x: 6, y: 100, width: 348, height: 266 },
  needs: TALL_NEEDS,
  spots: [tallSpot(408, 214, 0), tallSpot(638, 166, 1), tallSpot(820, 118, 2)],
  isNamingProjects: true,
  pools: { mint: { x: 180, y: 250 }, cyan: { x: 200, y: 600 } },
};

const stopsFrom = (step: number): number[] => STEPS.map((_, index) => (index + 1 >= step ? 0 : ABSENT));

interface ProjectDrawingProps {
  project: Project;
  spot: Spot;
  order: number;
  isNamed: boolean;
}

const ProjectDrawing = ({ project, spot, order, isNamed }: ProjectDrawingProps) => {
  const { forUser, forAgent } = project;
  const rowAt = (index: number) => rowIn(spot.box, FIRST_ROW + index * ROW_STEP);
  const home = rowAt(forUser.row);
  const note = isNamed ? project.name : undefined;
  const atHome = <FolderRow {...home} name={forUser.name} owner='user' nameKind='thing' />;
  const shown = <FolderRow {...spot.needs} name={forUser.name} owner='user' nameKind='thing' note={note} />;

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
      <Part steps={[TODOS_STEP, NEEDS_STEP, DONE_STEP]}>
        {forUser.isDone ? (
          <StepGate from={DONE_STEP} otherwise={atHome}>
            <FolderRow {...home} name={forUser.name} owner='user' nameKind='thing' state='holds' />
          </StepGate>
        ) : (
          atHome
        )}
      </Part>
      <Flow {...spot.rises} owner='user' delay={RISE_MS + order * 220} steps={[NEEDS_STEP]} />
      <Part steps={[NEEDS_STEP, DONE_STEP]}>
        <StepGate
          at={[NEEDS_STEP]}
          otherwise={
            forUser.isDone ? (
              <StepGate from={DONE_STEP} otherwise={shown}>
                <FolderRow
                  {...spot.needs}
                  name={forUser.name}
                  owner='user'
                  nameKind='thing'
                  note={note}
                  state='holds'
                />
              </StepGate>
            ) : (
              shown
            )
          }
        >
          <Travel from={home} to={spot.needs} delay={300 + order * 220}>
            {shown}
          </Travel>
        </StepGate>
      </Part>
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
      <Place {...layout.needs} name='needs you' delay={300} steps={[TOP_STEP]} />
      {placed.map(({ project, spot, order }) => (
        <ProjectDrawing
          key={project.name}
          project={project}
          spot={spot}
          order={order}
          isNamed={layout.isNamingProjects}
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
