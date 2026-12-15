import { Place } from '@/figure/drawings/place';
import type { Plan, PlanState } from '@/figure/drawings/plan-tree';
import { Pool } from '@/figure/drawings/pool';
import type { Point } from '@/figure/look/point';
import {
  type ExamplePlanId,
  ExampleWork,
  type ExampleWorkLayout,
  exampleLabel,
  examplePlan,
} from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox } from '@/visual/pages/how-rusu-works/parts';

export type Composition = 'wide' | 'tall';

export type Scene = {
  outline: Box;
  tree: Record<ExamplePlanId, Point>;
  project: Box;
  work: ExampleWorkLayout;
};

export const TREE_ORDER: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

export const MARKED: Record<ExamplePlanId, PlanState> = {
  root: 'started',
  website: 'started',
  payments: 'started',
  signIn: 'done',
  account: 'started',
  refunds: 'started',
};

const OUTLINE_WIDTH: Record<Composition, number> = { wide: 316, tall: 348 };

export const OUTLINE_HEIGHT = 196;

const TREE_AT: Record<Composition, Record<ExamplePlanId, Point>> = {
  wide: {
    root: { x: 158, y: 22 },
    website: { x: 106, y: 82 },
    payments: { x: 252, y: 82 },
    signIn: { x: 56, y: 142 },
    account: { x: 156, y: 142 },
    refunds: { x: 252, y: 142 },
  },
  tall: {
    root: { x: 174, y: 22 },
    website: { x: 106, y: 82 },
    payments: { x: 258, y: 82 },
    signIn: { x: 56, y: 142 },
    account: { x: 156, y: 142 },
    refunds: { x: 258, y: 142 },
  },
};

const PROJECT_SIZE: Record<Composition, { width: number; height: number }> = {
  wide: { width: 286, height: 172 },
  tall: { width: 348, height: 162 },
};

const GROUP_WIDTH: Record<Composition, number> = { wide: 266, tall: 328 };

const GROUP_HEIGHT = 44;

const GROUP_INSET: Record<Composition, number> = { wide: 10, tall: 10 };

const GROUP_TOPS: Record<Composition, { website: number; payments: number }> = {
  wide: { website: 50, payments: 106 },
  tall: { website: 46, payments: 102 },
};

const CHIP_AT: Record<Composition, { signIn: Point; account: Point; refunds: Point }> = {
  wide: { signIn: { x: 95, y: 7 }, account: { x: 185, y: 7 }, refunds: { x: 103, y: 7 } },
  tall: { signIn: { x: 102, y: 7 }, account: { x: 193, y: 7 }, refunds: { x: 110, y: 7 } },
};

const shift = (point: Point, by: Point): Point => ({ x: point.x + by.x, y: point.y + by.y });

export const sceneOf = (
  composition: Composition,
  outline: Point,
  project: Point,
  outlineHeight = OUTLINE_HEIGHT,
): Scene => {
  const tree = Object.fromEntries(TREE_ORDER.map(id => [id, shift(TREE_AT[composition][id], outline)])) as Record<
    ExamplePlanId,
    Point
  >;
  const inset = GROUP_INSET[composition];
  const tops = GROUP_TOPS[composition];
  const chips = CHIP_AT[composition];
  const groupAt = (top: number): Box => ({
    x: project.x + inset,
    y: project.y + top,
    width: GROUP_WIDTH[composition],
    height: GROUP_HEIGHT,
  });

  return {
    outline: { ...outline, width: OUTLINE_WIDTH[composition], height: outlineHeight },
    tree,
    project: { ...project, ...PROJECT_SIZE[composition] },
    work: {
      groups: { website: groupAt(tops.website), payments: groupAt(tops.payments) },
      chips: {
        signIn: shift(chips.signIn, { x: project.x, y: project.y + tops.website }),
        account: shift(chips.account, { x: project.x, y: project.y + tops.website }),
        refunds: shift(chips.refunds, { x: project.x, y: project.y + tops.payments }),
      },
    },
  };
};

export const capsuleOf = (scene: Scene, id: ExamplePlanId): Box =>
  capsuleBox({ ...scene.tree[id], label: exampleLabel(id) });

export const treeOf = (
  scene: Scene,
  ids: ExamplePlanId[],
  states?: Partial<Record<ExamplePlanId, PlanState>>,
  cursor?: ExamplePlanId,
): Plan[] =>
  ids.map(id => ({
    ...examplePlan(id, scene.tree),
    state: states?.[id] ?? 'open',
    isCursor: id === cursor,
  }));

export const besideRight = (box: Box, gap = 14): Point => ({ x: box.x + box.width + gap, y: box.y + box.height / 2 });

export const middleOf = (box: Box): Point => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 });

interface SceneBaseProps {
  scene: Scene;
  folder: Box;
  hasWork?: boolean;
  steps?: number[];
}

export const SceneBase = ({ scene, folder, hasWork = true, steps }: SceneBaseProps) => (
  <>
    <Pool cx={scene.outline.x + scene.outline.width / 2} cy={scene.outline.y + 100} r={200} colour='cyan' />
    <Pool cx={folder.x + folder.width / 2} cy={folder.y + folder.height / 2} r={240} colour='mint' />
    <Place {...scene.project} name='project' delay={100} steps={steps} />
    {hasWork && <ExampleWork layout={scene.work} groupSteps={steps} leafSteps={steps} delay={200} />}
    <OwnerOutline {...scene.outline} owner='plans' label='plan folders' delay={100} steps={steps} />
  </>
);
