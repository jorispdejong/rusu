import { Figure } from '@/figure/figure';
import { Track } from '@/figure/flow';
import { Part } from '@/figure/part';
import { PlanTree } from '@/figure/plan-tree';
import type { FigureStep } from '@/figure/step-rail';
import { EXAMPLE_LEAVES, type ExampleLeaf, type ExamplePlanId } from '@/visual/pages/how-rusu-works/example';

import {
  FIRST_STEP,
  PlanFolders,
  Pools,
  Project,
  SCENES,
  type Scene,
  ScopeRing,
  Work,
  type WorkPart,
  capsuleOf,
  codePath,
  grow,
  planOf,
} from './scene';

const LABEL =
  'The code follows the split. The plan folders hold the whole tree: README.md, the folder website/ with sign-in.md and account.md, and the folder payments/ with refunds.md. The project beside it still has nothing in its own work. Each plan file is one modular piece of work. sign-in.md is built, and its code lands in the project in a place of its own, inside website/. account.md is built, and its code lands beside sign-in. refunds.md is built, and its code lands inside payments/. At the end a line joins each plan file to its code, and the project shows the shape of the tree, as a result of the split.';

const SUMMARY =
  'as each plan file is built, its code lands in a place of its own, so the project takes the shape of the tree';

const STEPS: FigureStep[] = [
  { text: 'the tree of plans, and the project with nothing in its own work' },
  { text: 'sign-in.md is built, and its code lands in website/' },
  { text: 'account.md is built, and its code lands beside sign-in' },
  { text: 'refunds.md is built, and its code lands in payments/' },
  { text: 'each plan file has its code, so the project has the shape of the tree' },
];

const BUILT_AT: Record<ExampleLeaf, number> = { signIn: 2, account: 3, refunds: 4 };

const ADDED_AT: Partial<Record<WorkPart, number>> = {
  ...BUILT_AT,
  website: BUILT_AT.signIn,
  payments: BUILT_AT.refunds,
};

const JOINED_STEP = 5;

const TREE: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

const CAPSULE_CORNER = 15;
const RING_ROOM = 5;
const LINE_PERIOD_MS = 3600;

const drawingOf = (scene: Scene) => (
  <>
    <Pools scene={scene} />
    <Project scene={scene} />
    <PlanFolders scene={scene} />
    {EXAMPLE_LEAVES.map(leaf => (
      <Track
        key={leaf.id}
        d={codePath(scene, leaf.id)}
        owner='project'
        comets={1}
        periodMs={LINE_PERIOD_MS}
        steps={[JOINED_STEP]}
      />
    ))}
    <Work scene={scene} addedAt={ADDED_AT} />
    <PlanTree plans={TREE.map(id => planOf(scene, id))} delay={300} steps={[FIRST_STEP]} />
    {EXAMPLE_LEAVES.map(leaf => (
      <Part key={leaf.id} steps={[BUILT_AT[leaf.id]]} until={BUILT_AT[leaf.id] + 1}>
        <ScopeRing box={grow(capsuleOf(scene, leaf.id), RING_ROOM)} corner={CAPSULE_CORNER + RING_ROOM} />
      </Part>
    ))}
  </>
);

export const CodeFollowsTheSplit = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: SCENES.wide.width, height: SCENES.wide.lanedHeight, drawing: drawingOf(SCENES.wide) }}
    tall={{ width: SCENES.tall.width, height: SCENES.tall.lanedHeight, drawing: drawingOf(SCENES.tall) }}
    isNarrated={false}
  />
);
