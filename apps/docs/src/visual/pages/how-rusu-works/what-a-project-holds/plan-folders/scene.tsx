import { Place } from '@/figure/drawings/place';
import type { Plan } from '@/figure/drawings/plan-tree';
import { Pool, type PoolColour } from '@/figure/drawings/pool';
import { OWNER_COLOUR } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/how-rusu-works/added';
import {
  EXAMPLE_GROUPS,
  EXAMPLE_LEAVES,
  type ExampleGroup,
  type ExampleLeaf,
  type ExamplePlanId,
  examplePlan,
} from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox, chipBox } from '@/visual/pages/how-rusu-works/parts';
import { WorkChip, WorkGroup } from '@/visual/pages/how-rusu-works/work-group';

export const FIRST_STEP = 1;

const FILE_NAMES: Record<ExamplePlanId, string> = {
  root: 'README.md',
  website: 'website/',
  payments: 'payments/',
  signIn: 'sign-in.md',
  account: 'account.md',
  refunds: 'refunds.md',
};

export type Scene = {
  width: number;
  height: number;
  project: Box;
  work: Box;
  groups: Record<ExampleGroup, Box>;
  chips: Record<ExampleLeaf, Point>;
  outline: Box;
  tree: Record<ExamplePlanId, Point>;
  lanes?: Record<ExampleLeaf, { below: number; beside: number }>;
  lanedHeight: number;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Scene = {
  width: 940,
  height: 350,
  project: { x: 20, y: 128, width: 380, height: 206 },
  work: { x: 36, y: 172, width: 348, height: 152 },
  groups: {
    website: { x: 46, y: 180, width: 328, height: 82 },
    payments: { x: 46, y: 272, width: 328, height: 44 },
  },
  chips: { signIn: { x: 283, y: 187 }, account: { x: 283, y: 225 }, refunds: { x: 283, y: 279 } },
  outline: { x: 440, y: 18, width: 480, height: 196 },
  tree: {
    root: { x: 680, y: 40 },
    website: { x: 585, y: 96 },
    payments: { x: 800, y: 96 },
    signIn: { x: 520, y: 152 },
    account: { x: 650, y: 152 },
    refunds: { x: 800, y: 152 },
  },
  lanedHeight: 350,
  pools: [
    { at: { x: 210, y: 240 }, r: 210, colour: 'cyan' },
    { at: { x: 680, y: 110 }, r: 250, colour: 'mint' },
  ],
};

const TALL: Scene = {
  width: 360,
  height: 462,
  project: { x: 6, y: 6, width: 348, height: 200 },
  work: { x: 16, y: 50, width: 304, height: 148 },
  groups: {
    website: { x: 24, y: 58, width: 288, height: 82 },
    payments: { x: 24, y: 150, width: 288, height: 44 },
  },
  chips: { signIn: { x: 221, y: 65 }, account: { x: 221, y: 103 }, refunds: { x: 221, y: 157 } },
  outline: { x: 6, y: 226, width: 348, height: 222 },
  tree: {
    root: { x: 196, y: 248 },
    website: { x: 130, y: 302 },
    payments: { x: 262, y: 302 },
    signIn: { x: 70, y: 356 },
    account: { x: 190, y: 356 },
    refunds: { x: 262, y: 410 },
  },
  lanes: {
    refunds: { below: 454, beside: 326 },
    account: { below: 468, beside: 336 },
    signIn: { below: 482, beside: 346 },
  },
  lanedHeight: 496,
  pools: [
    { at: { x: 180, y: 110 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 340 }, r: 230, colour: 'mint' },
  ],
};

export const SCENES = { wide: WIDE, tall: TALL } as const;

export type SceneName = keyof typeof SCENES;

export const planOf = (scene: Scene, id: ExamplePlanId, name = FILE_NAMES[id]): Plan => ({
  ...examplePlan(id, scene.tree),
  label: name,
});

export const capsuleOf = (scene: Scene, id: ExamplePlanId, name = FILE_NAMES[id]): Box =>
  capsuleBox({ ...scene.tree[id], label: name });

export const chipOf = (scene: Scene, leaf: ExampleLeaf): Box => {
  const name = EXAMPLE_LEAVES.find(each => each.id === leaf)?.name ?? leaf;
  return chipBox(scene.chips[leaf], name);
};

export const grow = (box: Box, by: number): Box => ({
  x: box.x - by,
  y: box.y - by,
  width: box.width + by * 2,
  height: box.height + by * 2,
});

const towards = (from: Point, to: Point, by: number): Point => {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  const share = length === 0 ? 0 : Math.min(by, length / 2) / length;
  return { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };
};

export const elbowPath = (points: Point[], radius = 12): string => {
  const [first, ...rest] = points;
  if (!first) return '';
  const turns = rest.slice(0, -1).map((corner, index) => {
    const before = points[index] ?? corner;
    const after = rest[index + 1] ?? corner;
    const into = towards(corner, before, radius);
    const out = towards(corner, after, radius);
    return `L ${into.x} ${into.y} Q ${corner.x} ${corner.y} ${out.x} ${out.y}`;
  });
  const last = rest.at(-1) ?? first;
  return [`M ${first.x} ${first.y}`, ...turns, `L ${last.x} ${last.y}`].join(' ');
};

const CAPSULE_HEIGHT = 30;
const LANE_CORNER = 8;

export const codePath = (scene: Scene, leaf: ExampleLeaf): string => {
  const plan = scene.tree[leaf];
  const chip = chipOf(scene, leaf);
  const start = { x: plan.x, y: plan.y + CAPSULE_HEIGHT };
  const end = { x: chip.x + chip.width, y: chip.y + chip.height / 2 };
  const lane = scene.lanes?.[leaf];
  if (!lane) return elbowPath([start, { x: start.x, y: end.y }, end]);
  return elbowPath(
    [start, { x: start.x, y: lane.below }, { x: lane.beside, y: lane.below }, { x: lane.beside, y: end.y }, end],
    LANE_CORNER,
  );
};

interface ScopeRingProps {
  box: Box;
  corner: number;
}

export const ScopeRing = ({ box, corner }: ScopeRingProps) => (
  <rect
    {...box}
    rx={corner}
    strokeWidth='2'
    data-act=''
    className='origin-center fill-cyan/10 stroke-cyan [transform-box:fill-box]'
    style={{ animation: 'figure-pop 600ms var(--ease-spring) both' }}
  />
);

interface PoolsProps {
  scene: Scene;
}

export const Pools = ({ scene }: PoolsProps) => (
  <>
    {scene.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
  </>
);

interface PlanFoldersProps {
  scene: Scene;
}

interface ProjectProps {
  scene: Pick<Scene, 'project' | 'work'>;
}

export const Project = ({ scene }: ProjectProps) => (
  <>
    <Place {...scene.project} name='project' delay={100} steps={[FIRST_STEP]} />
    <Part steps={[FIRST_STEP]}>
      <rect {...scene.work} rx='18' className='fill-surface' />
      <rect
        {...scene.work}
        rx='18'
        fill={OWNER_COLOUR.project}
        fillOpacity='0.05'
        stroke={OWNER_COLOUR.project}
        strokeOpacity='0.4'
        strokeWidth='1.2'
      />
    </Part>
  </>
);

export const PlanFolders = ({ scene }: PlanFoldersProps) => (
  <OwnerOutline {...scene.outline} owner='plans' label='plan folders' delay={100} steps={[FIRST_STEP]} />
);

export type WorkPart = ExampleGroup | ExampleLeaf;

interface WorkProps {
  scene: Scene;
  addedAt?: Partial<Record<WorkPart, number>>;
}

export const Work = ({ scene, addedAt = {} }: WorkProps) => (
  <>
    {EXAMPLE_GROUPS.map((group, index) => {
      const step = addedAt[group.id] ?? FIRST_STEP;
      return (
        <Added key={group.id} step={addedAt[group.id] ?? -1} box={scene.groups[group.id]} corner={12}>
          <WorkGroup {...scene.groups[group.id]} name={group.name} delay={200 + index * 100} steps={[step]} />
        </Added>
      );
    })}
    {EXAMPLE_LEAVES.map((leaf, index) => {
      const step = addedAt[leaf.id] ?? FIRST_STEP;
      return (
        <Added key={leaf.id} step={addedAt[leaf.id] ?? -1} box={chipOf(scene, leaf.id)} corner={9}>
          <WorkChip {...scene.chips[leaf.id]} name={leaf.name} delay={400 + index * 100} steps={[step]} />
        </Added>
      );
    })}
  </>
);
