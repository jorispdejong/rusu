import { Rail } from '@/figure/drawings/history';
import { Place } from '@/figure/drawings/place';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Pool, type PoolColour } from '@/figure/drawings/pool';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import {
  type ExamplePlanId,
  ExampleWork,
  type ExampleWorkLayout,
  exampleLabel,
  examplePlan,
} from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox } from '@/visual/pages/how-rusu-works/parts';

export const PROJECT_STEP = 1;

export const MAIN_Y = { wide: 282, tall: 476 };

type PoolSpot = { at: Point; r: number; colour: PoolColour; strength?: number };

export type Scene = {
  project: Box;
  work: ExampleWorkLayout;
  outline: Box;
  tree: Record<ExamplePlanId, Point>;
  main: string;
  mainLabel: Point;
  pools: PoolSpot[];
};

const PLAN_IDS: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

export const WIDE_SCENE: Scene = {
  project: { x: 20, y: 30, width: 380, height: 180 },
  work: {
    groups: {
      website: { x: 36, y: 80, width: 348, height: 44 },
      payments: { x: 36, y: 136, width: 348, height: 44 },
    },
    chips: { signIn: { x: 123, y: 87 }, account: { x: 214, y: 87 }, refunds: { x: 131, y: 143 } },
  },
  outline: { x: 440, y: 30, width: 480, height: 180 },
  tree: {
    root: { x: 680, y: 48 },
    website: { x: 590, y: 106 },
    payments: { x: 790, y: 106 },
    signIn: { x: 540, y: 164 },
    account: { x: 640, y: 164 },
    refunds: { x: 790, y: 164 },
  },
  main: `M 30 ${MAIN_Y.wide} H 910`,
  mainLabel: { x: 30, y: MAIN_Y.wide - 18 },
  pools: [
    { at: { x: 210, y: 120 }, r: 200, colour: 'cyan' },
    { at: { x: 680, y: 120 }, r: 240, colour: 'mint' },
    { at: { x: 470, y: 340 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
};

export const TALL_SCENE: Scene = {
  project: { x: 6, y: 6, width: 348, height: 170 },
  work: {
    groups: {
      website: { x: 16, y: 54, width: 328, height: 44 },
      payments: { x: 16, y: 110, width: 328, height: 44 },
    },
    chips: { signIn: { x: 108, y: 61 }, account: { x: 199, y: 61 }, refunds: { x: 116, y: 117 } },
  },
  outline: { x: 16, y: 200, width: 328, height: 196 },
  tree: {
    root: { x: 180, y: 220 },
    website: { x: 130, y: 280 },
    payments: { x: 274, y: 280 },
    signIn: { x: 82, y: 344 },
    account: { x: 178, y: 344 },
    refunds: { x: 274, y: 344 },
  },
  main: `M 20 ${MAIN_Y.tall} H 340`,
  mainLabel: { x: 20, y: MAIN_Y.tall - 18 },
  pools: [
    { at: { x: 180, y: 90 }, r: 180, colour: 'cyan' },
    { at: { x: 180, y: 300 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 550 }, r: 200, colour: 'cyan', strength: 0.6 },
  ],
};

export const capsuleOf = (scene: Scene, id: ExamplePlanId): Box =>
  capsuleBox({ ...scene.tree[id], label: exampleLabel(id) });

export const planOf = (scene: Scene, id: ExamplePlanId) => examplePlan(id, scene.tree);

interface SceneBaseProps {
  scene: Scene;
}

export const SceneBase = ({ scene }: SceneBaseProps) => (
  <>
    {scene.pools.map(pool => (
      <Pool
        key={`${pool.at.x}-${pool.at.y}`}
        cx={pool.at.x}
        cy={pool.at.y}
        r={pool.r}
        colour={pool.colour}
        strength={pool.strength}
      />
    ))}
    <Place {...scene.project} name='project' delay={100} steps={[PROJECT_STEP]} />
    <ExampleWork layout={scene.work} groupSteps={[PROJECT_STEP]} leafSteps={[PROJECT_STEP]} delay={250} />
    <OwnerOutline {...scene.outline} owner='plans' label='plan folders' delay={150} steps={[PROJECT_STEP]} />
    <PlanTree plans={PLAN_IDS.map(id => planOf(scene, id))} delay={350} steps={[PROJECT_STEP]} />
    <Rail d={scene.main} comets={1} periodMs={7000} delay={300} steps={[PROJECT_STEP]} />
    <Part steps={[PROJECT_STEP]}>
      <FigureText x={scene.mainLabel.x} y={scene.mainLabel.y} kind='mono' className='fill-ink/60' delay={400}>
        main
      </FigureText>
    </Part>
  </>
);
