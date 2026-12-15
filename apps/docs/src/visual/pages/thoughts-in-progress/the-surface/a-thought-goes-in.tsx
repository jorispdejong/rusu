import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { type Box, type Reach, USER_LABEL, routeInto, rowIn } from '@/visual/pages/thoughts-in-progress/parts';

import { SURFACE_NAME, surfaceRow } from './scene';

const LABEL =
  'A thought goes the other way. The user stands beside the surface, away from every project. Three projects stand on the other side, shop, blog and tools, with an agent in each. The user has a thought, page numbers in exports, and puts it on the surface. The surface hands it to tools, the project it belongs to, and the agent there picks it up and asks nothing back. The agent works the thought out in the plan folders of tools, as a plan that is not decided yet. What it found, two ways to do it, comes back as a new turn on the same item on the surface. The user reads it when it suits them and answers, and the answer goes back to the plan.';

const SUMMARY = 'a thought of the user reaches a project and comes back worked out';

const STEPS: FigureStep[] = [
  { text: 'the user, the surface, and three projects with their agents' },
  { text: 'the user has a thought, and puts it on the surface' },
  { agent: 'e41b', text: 'picked it up in the project it belongs to, and asked nothing back' },
  { agent: 'e41b', text: 'worked it out in the plan folders, as a plan that is not decided yet' },
  { agent: 'e41b', text: 'sent what it found back, as a turn on the same item' },
  { text: 'the user answered when it suited them, and the plan is decided' },
];

const SCENE_STEP = 1;
const THOUGHT_STEP = 2;
const PICKED_STEP = 3;
const PLAN_STEP = 4;
const TURN_STEP = 5;
const ANSWER_STEP = 6;

const THOUGHT = 'page numbers in exports';
const FOUND = 'two ways to do it';
const ANSWER = 'the first way';
const PLAN = 'page-numbers.md';
const UNDECIDED = '[!]';
const DECIDED = '[~]';

const THOUGHT_DROP = 56;
const PLAN_DROP = 108;
const ANSWER_DROP = 158;

type Project = { name: string; agent: string; box: Box };

type Layout = {
  width: number;
  height: number;
  projects: Project[];
  home: Box;
  work: Point;
  surface: Box;
  user: Point;
  reach: Reach;
  pools: { mint: Point; cyan: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 396,
  projects: [
    { name: 'shop', agent: 'a7f2', box: { x: 14, y: 16, width: 250, height: 62 } },
    { name: 'blog', agent: '3c9e', box: { x: 14, y: 90, width: 250, height: 62 } },
  ],
  home: { x: 14, y: 164, width: 250, height: 216 },
  work: { x: 280, y: 292 },
  surface: { x: 360, y: 84, width: 300, height: 228 },
  user: { x: 806, y: 188 },
  reach: { from: { x: 780, y: 188 }, to: { x: 670, y: 188 } },
  pools: { mint: { x: 510, y: 200 }, cyan: { x: 140, y: 270 } },
};

const TALL: Layout = {
  width: 360,
  height: 700,
  projects: [
    { name: 'shop', agent: 'a7f2', box: { x: 6, y: 14, width: 168, height: 62 } },
    { name: 'blog', agent: '3c9e', box: { x: 186, y: 14, width: 168, height: 62 } },
  ],
  home: { x: 6, y: 88, width: 348, height: 216 },
  work: { x: 322, y: 190 },
  surface: { x: 6, y: 326, width: 348, height: 228 },
  user: { x: 180, y: 624 },
  reach: { from: { x: 180, y: 600 }, to: { x: 180, y: 564 } },
  pools: { mint: { x: 180, y: 440 }, cyan: { x: 180, y: 190 } },
};

const drawingOf = (layout: Layout) => {
  const { home, surface } = layout;
  const thoughtOnSurface = surfaceRow(surface, 0);
  const turnOnSurface = surfaceRow(surface, 1);
  const thoughtInProject = rowIn(home, THOUGHT_DROP);
  const planRow = rowIn(home, PLAN_DROP);
  const answerRow = rowIn(home, ANSWER_DROP);
  const thought = <FolderRow {...thoughtOnSurface} name={THOUGHT} owner='user' nameKind='thing' />;
  const settled = <FolderRow {...thoughtOnSurface} name={THOUGHT} owner='user' nameKind='thing' state='holds' />;
  const handed = <FolderRow {...thoughtInProject} name={THOUGHT} owner='user' nameKind='thing' />;
  const turn = <FolderRow {...turnOnSurface} name={FOUND} owner='agent' nameKind='thing' note='tools' />;
  const answer = <FolderRow {...answerRow} name={ANSWER} owner='user' nameKind='thing' state='holds' />;

  return (
    <>
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={220} colour='cyan' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={240} colour='mint' />
      {layout.projects.map((project, index) => (
        <Place key={project.name} {...project.box} name={project.name} delay={index * 140} steps={[SCENE_STEP]} />
      ))}
      <Place {...home} name='tools' delay={280} steps={[SCENE_STEP]} />
      <Place {...surface} name={SURFACE_NAME} delay={420} steps={[SCENE_STEP]} />
      <User {...layout.user} label={USER_LABEL} delay={560} steps={[SCENE_STEP]} />
      <Flow {...layout.reach} owner='user' delay={300} steps={[THOUGHT_STEP]} />
      <Part steps={[THOUGHT_STEP, PICKED_STEP, PLAN_STEP, TURN_STEP, ANSWER_STEP]}>
        <StepGate
          at={[THOUGHT_STEP]}
          otherwise={
            <StepGate from={ANSWER_STEP} otherwise={thought}>
              {settled}
            </StepGate>
          }
        >
          <Travel from={layout.user} to={thoughtOnSurface} delay={500}>
            {thought}
          </Travel>
        </StepGate>
      </Part>
      <Part steps={[PICKED_STEP]}>
        <StepGate at={[PICKED_STEP]} otherwise={handed}>
          <Travel from={thoughtOnSurface} to={thoughtInProject} delay={300}>
            {handed}
          </Travel>
        </StepGate>
      </Part>
      <Part steps={[PLAN_STEP]}>
        <StepGate
          from={ANSWER_STEP}
          otherwise={<FolderRow {...planRow} name={PLAN} owner='project' note={UNDECIDED} delay={300} />}
        >
          <FolderRow {...planRow} name={PLAN} owner='project' note={DECIDED} />
        </StepGate>
      </Part>
      <Part steps={[TURN_STEP, ANSWER_STEP]}>
        <StepGate at={[TURN_STEP]} otherwise={turn}>
          <Travel from={planRow} to={turnOnSurface} delay={300}>
            {turn}
          </Travel>
        </StepGate>
      </Part>
      <Part steps={[ANSWER_STEP]}>
        <StepGate at={[ANSWER_STEP]} otherwise={answer}>
          <Travel from={turnOnSurface} to={answerRow} delay={500}>
            {answer}
          </Travel>
        </StepGate>
      </Part>
      {layout.projects.map((project, index) => (
        <Actor
          key={project.agent}
          id={project.agent}
          route={routeInto(project.box)}
          stepStops={STEPS.map(() => 0)}
          rest='stay'
          restStop={0}
          names={[project.agent]}
          delay={index * 200}
        />
      ))}
      <Actor
        id='e41b'
        route={routeInto(home, layout.work)}
        stepStops={STEPS.map((_, index) => (index + 1 >= PLAN_STEP ? 1 : 0))}
        rest='stay'
        restStop={1}
        names={['e41b']}
        delay={400}
      />
    </>
  );
};

export const AThoughtGoesIn = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
