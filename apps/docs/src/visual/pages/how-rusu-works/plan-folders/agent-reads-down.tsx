import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, Ping, PopCheck } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import type { ExamplePlanId } from '@/visual/pages/how-rusu-works/example';
import { type Box, standBy } from '@/visual/pages/how-rusu-works/parts';

import {
  FIRST_STEP,
  PlanFolders,
  Pools,
  Project,
  SCENES,
  type Scene,
  type SceneName,
  Work,
  capsuleOf,
  chipOf,
  planOf,
} from './scene';

const LABEL =
  'An agent reads down the tree. The plan folders hold the tree beside the project, whose own work holds website/ with sign-in and account, and payments/ with refunds. An agent arrives knowing nothing, asked to work on refunds. It reads README.md, then payments/, then refunds.md. It works on refunds in the project, comes back to refunds.md and leaves it true, and a check pops in. The next agent arrives and reads what it left, down the same path. Agent after agent does the same.';

const SUMMARY = 'an agent reads down the tree to its plan, works, and leaves the plan true for the next agent';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'arrives knowing nothing, asked to work on refunds, and reads README.md' },
  { agent: 'a7f2', text: 'reads down through payments/ to refunds.md' },
  { agent: 'a7f2', text: 'works on refunds in the project' },
  { agent: 'a7f2', text: 'comes back and leaves refunds.md true' },
  { agent: '3c9e', text: 'arrives and reads down to what a7f2 left' },
];

const READER = 'reader';
const NEXT = 'next';

const READER_NAMES = ['a7f2', 'e41b', '9b05', '5d10'];
const NEXT_NAMES = ['3c9e'];

const READ_PATH: ExamplePlanId[] = ['root', 'payments', 'refunds'];

const PLAN_STOP = READ_PATH.length - 1;
const WORK_STOP = READ_PATH.length;
const KEPT_STOP = READ_PATH.length + 1;

const READER_STOPS = [0, PLAN_STOP, WORK_STOP, KEPT_STOP, ABSENT];
const NEXT_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, PLAN_STOP];

const TREE: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

const COMINGS: Record<SceneName, { from: Point; exit: Point }> = {
  wide: { from: { x: 680, y: -40 }, exit: { x: 990, y: 120 } },
  tall: { from: { x: 400, y: 236 }, exit: { x: 400, y: 300 } },
};

const readLegs = (scene: Scene): Route['legs'] =>
  READ_PATH.map(id => ({ to: standBy(capsuleOf(scene, id)), tag: 'right' as const }));

const readerRoute = (scene: Scene, coming: { from: Point; exit: Point }): Route => ({
  from: coming.from,
  legs: [
    ...readLegs(scene),
    { to: standBy(chipOf(scene, 'refunds')), tag: 'right' },
    { to: standBy(capsuleOf(scene, 'refunds')), tag: 'right' },
  ],
  exit: coming.exit,
});

const nextRoute = (scene: Scene, coming: { from: Point; exit: Point }): Route => ({
  from: coming.from,
  legs: readLegs(scene),
  exit: coming.exit,
});

const centreOf = (box: Box): Point => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

const drawingOf = (name: SceneName) => {
  const scene = SCENES[name];
  const coming = COMINGS[name];
  const refunds = capsuleOf(scene, 'refunds');
  const readPings = (actor: string) =>
    READ_PATH.map((id, stop) => {
      const box = capsuleOf(scene, id);
      const centre = centreOf(box);
      return (
        <OnArrival key={`${actor}-${id}`} actor={actor} stop={stop}>
          <Ping x={centre.x} y={centre.y} r={box.width / 2 + 6} />
        </OnArrival>
      );
    });

  return (
    <>
      <Pools scene={scene} />
      <Project scene={scene} />
      <PlanFolders scene={scene} />
      <Work scene={scene} />
      <PlanTree plans={TREE.map(id => planOf(scene, id))} delay={300} steps={[FIRST_STEP]} />
      {readPings(READER)}
      {readPings(NEXT)}
      <OnArrival actor={READER} stop={WORK_STOP}>
        <Flash {...chipOf(scene, 'refunds')} corner={9} />
      </OnArrival>
      <OnArrival actor={READER} stop={KEPT_STOP}>
        <PopCheck x={refunds.x + refunds.width - 4} y={refunds.y + 2} />
      </OnArrival>
      <Actor
        id={NEXT}
        route={nextRoute(scene, coming)}
        stepStops={NEXT_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={NEXT_NAMES}
      />
      <Actor id={READER} route={readerRoute(scene, coming)} stepStops={READER_STOPS} names={READER_NAMES} />
    </>
  );
};

export const AgentReadsDown = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: SCENES.wide.width, height: SCENES.wide.height, drawing: drawingOf('wide') }}
    tall={{ width: SCENES.tall.width, height: SCENES.tall.height, drawing: drawingOf('tall') }}
    isNarrated={false}
  />
);
