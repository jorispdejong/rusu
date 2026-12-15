import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { Call } from '@/figure/drawings/call';
import { Flow } from '@/figure/drawings/flow';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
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
  'Every agent reaches the user in one place. Three projects stand side by side, shop, blog and tools, with an agent at work in each. The agent in shop meets a decision that is the user’s: a refund limit? The agent in blog has two layouts and needs a choice. The agent in tools has an export that is ready to be checked. Each of these waits inside its own project. Then the surface appears, and all three travel onto it, each naming the project it came from. The user answers all three there, in one place. Each answer travels back to its own project, and the surface is empty again. The agents keep working.';

const SUMMARY = 'what every agent needs from the user arrives in one place';

const STEPS: FigureStep[] = [
  { text: 'three projects, with an agent at work in each' },
  { agent: 'a7f2', text: 'met a decision that is the user’s: a refund limit?' },
  { text: 'the other two agents need the user as well, each in its own project' },
  { text: 'the surface: everything that waits for the user comes to one place' },
  { text: 'the user answers all of it there' },
  { text: 'each answer goes back to its project, and the surface is empty' },
];

const PROJECTS_STEP = 1;
const FIRST_STEP = 2;
const OTHERS_STEP = 3;
const SURFACE_STEP = 4;
const ANSWER_STEP = 5;
const BACK_STEP = 6;

const PROJECT_ROW_DROP = 56;
const CALL_INSET = 22;

type Item = { project: string; agent: string; asks: string; answer: string; raisedAt: number };

const ITEMS: Item[] = [
  { project: 'shop', agent: 'a7f2', asks: 'a refund limit?', answer: 'limit per refund', raisedAt: FIRST_STEP },
  { project: 'blog', agent: '3c9e', asks: 'which layout?', answer: 'the second one', raisedAt: OTHERS_STEP },
  { project: 'tools', agent: 'e41b', asks: 'export, to check', answer: 'accepted', raisedAt: OTHERS_STEP },
];

type Layout = {
  width: number;
  height: number;
  projects: Box[];
  surface: Box;
  user: Point;
  reach: Reach;
  pools: { mint: Point; cyan: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 396,
  projects: [
    { x: 14, y: 16, width: 236, height: 112 },
    { x: 14, y: 142, width: 236, height: 112 },
    { x: 14, y: 268, width: 236, height: 112 },
  ],
  surface: { x: 350, y: 54, width: 300, height: 288 },
  user: { x: 800, y: 188 },
  reach: { from: { x: 774, y: 188 }, to: { x: 660, y: 188 } },
  pools: { mint: { x: 500, y: 200 }, cyan: { x: 130, y: 200 } },
};

const TALL: Layout = {
  width: 360,
  height: 748,
  projects: [
    { x: 6, y: 14, width: 348, height: 108 },
    { x: 6, y: 132, width: 348, height: 108 },
    { x: 6, y: 250, width: 348, height: 108 },
  ],
  surface: { x: 6, y: 380, width: 348, height: 250 },
  user: { x: 180, y: 688 },
  reach: { from: { x: 180, y: 664 }, to: { x: 180, y: 640 } },
  pools: { mint: { x: 180, y: 500 }, cyan: { x: 180, y: 180 } },
};

const drawingOf = (layout: Layout) => (
  <>
    <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={220} colour='cyan' />
    <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={260} colour='mint' />
    {ITEMS.map((item, index) => {
      const project = layout.projects[index];
      if (!project) return null;
      return <Place key={item.project} {...project} name={item.project} delay={index * 140} steps={[PROJECTS_STEP]} />;
    })}
    <Place {...layout.surface} name={SURFACE_NAME} steps={[SURFACE_STEP]} />
    {ITEMS.map((item, index) => {
      const project = layout.projects[index];
      if (!project) return null;
      const inProject = rowIn(project, PROJECT_ROW_DROP);
      const onSurface = surfaceRow(layout.surface, index);
      const waiting = <FolderRow {...onSurface} name={item.asks} owner='agent' nameKind='thing' note={item.project} />;
      const answered = (
        <FolderRow {...onSurface} name={item.asks} owner='agent' nameKind='thing' note={item.project} state='holds' />
      );
      const answer = <FolderRow {...inProject} name={item.answer} owner='user' nameKind='thing' state='holds' />;

      return (
        <g key={item.project}>
          <Part steps={[item.raisedAt, OTHERS_STEP]} until={SURFACE_STEP}>
            <FolderRow {...inProject} name={item.asks} owner='agent' nameKind='thing' delay={200} />
            <Call x={inProject.x + inProject.width - CALL_INSET} y={inProject.y + ROW_HEIGHT / 2} delay={500} />
          </Part>
          <Part steps={[SURFACE_STEP, ANSWER_STEP]} until={BACK_STEP}>
            <StepGate
              at={[SURFACE_STEP]}
              otherwise={
                <StepGate from={ANSWER_STEP} otherwise={waiting}>
                  {answered}
                </StepGate>
              }
            >
              <Travel from={inProject} to={onSurface} delay={500 + index * 260}>
                {waiting}
              </Travel>
            </StepGate>
          </Part>
          <Part steps={[BACK_STEP]}>
            <StepGate at={[BACK_STEP]} otherwise={answer}>
              <Travel from={onSurface} to={inProject} delay={300 + index * 260}>
                {answer}
              </Travel>
            </StepGate>
          </Part>
        </g>
      );
    })}
    <User {...layout.user} label={USER_LABEL} delay={100} steps={[ANSWER_STEP]} />
    <Flow {...layout.reach} owner='user' delay={400} steps={[ANSWER_STEP]} />
    {ITEMS.map((item, index) => {
      const project = layout.projects[index];
      if (!project) return null;
      return (
        <Actor
          key={item.agent}
          id={item.agent}
          route={routeInto(project)}
          stepStops={STEPS.map(() => 0)}
          rest='stay'
          restStop={0}
          names={[item.agent]}
          delay={index * 200}
        />
      );
    })}
  </>
);

export const EveryAgentOnePlace = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
