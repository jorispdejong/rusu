import { Figure } from '@/figure/figure';
import { Part } from '@/figure/part';
import { PlanTree } from '@/figure/plan-tree';
import { RestCycle } from '@/figure/rest-loop';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { ExamplePlanId } from '@/visual/pages/how-rusu-works/example';

import {
  FIRST_STEP,
  PlanFolders,
  Pools,
  Project,
  SCENES,
  type Scene,
  ScopeRing,
  capsuleOf,
  grow,
  planOf,
} from './scene';

const LABEL =
  'A plan splits into its parts. On the left stands the project, its own work still empty. On the right the plan folders hold one plan, README.md, for the whole project. It splits into a plan for the website, website.md, and one for payments, payments.md. The website splits again, into sign-in and account, so website.md becomes the folder website/ with sign-in.md and account.md inside. Payments stands as one file until refunds needs a part of its own. Then payments.md becomes the folder payments/ with refunds.md inside. A plan with parts of its own is a plan folder, and a plan with none is a plan file.';

const SUMMARY = 'a plan splits into the plans of its parts, and a plan with parts becomes a folder';

const STEPS: FigureStep[] = [
  { text: 'the project, its own work empty, and one plan for all of it: README.md' },
  { text: 'it splits into a plan for the website and one for payments' },
  { text: 'the website splits into sign-in and account, so website.md becomes website/' },
  { text: 'refunds needs a part of its own, so payments.md becomes payments/' },
];

const SPLIT_STEP = 2;
const WEBSITE_STEP = 3;
const PAYMENTS_STEP = 4;

const CAPSULE_CORNER = 15;
const RING_ROOM = 5;
const REST_TURN_MS = 2600;

const SPLITS: Array<{ parent: ExamplePlanId; parts: ExamplePlanId[] }> = [
  { parent: 'root', parts: ['website', 'payments'] },
  { parent: 'website', parts: ['signIn', 'account'] },
  { parent: 'payments', parts: ['refunds'] },
];

const drawingOf = (scene: Scene) => {
  const plan = (id: ExamplePlanId, name?: string) => planOf(scene, id, name);
  const capsule = (id: ExamplePlanId, name?: string) => capsuleOf(scene, id, name);
  const ring = (id: ExamplePlanId) => (
    <ScopeRing key={id} box={grow(capsule(id), RING_ROOM)} corner={CAPSULE_CORNER + RING_ROOM} />
  );

  return (
    <>
      <Pools scene={scene} />
      <Project scene={scene} />
      <PlanFolders scene={scene} />
      <PlanTree plans={[plan('root')]} delay={300} steps={[FIRST_STEP]} />
      <Part until={WEBSITE_STEP}>
        <Added step={SPLIT_STEP} box={capsule('website', 'website.md')} corner={CAPSULE_CORNER}>
          <PlanTree plans={[plan('root'), plan('website', 'website.md')]} steps={[SPLIT_STEP]} />
        </Added>
      </Part>
      <Part until={PAYMENTS_STEP}>
        <Added step={SPLIT_STEP} box={capsule('payments', 'payments.md')} corner={CAPSULE_CORNER}>
          <PlanTree plans={[plan('root'), plan('payments', 'payments.md')]} steps={[SPLIT_STEP]} />
        </Added>
      </Part>
      <Added step={WEBSITE_STEP} box={capsule('website')} corner={CAPSULE_CORNER}>
        <Added step={WEBSITE_STEP} box={capsule('signIn')} corner={CAPSULE_CORNER}>
          <Added step={WEBSITE_STEP} box={capsule('account')} corner={CAPSULE_CORNER}>
            <PlanTree
              plans={[plan('root'), plan('website'), plan('signIn'), plan('account')]}
              delay={200}
              steps={[WEBSITE_STEP]}
            />
          </Added>
        </Added>
      </Added>
      <Added step={PAYMENTS_STEP} box={capsule('payments')} corner={CAPSULE_CORNER}>
        <Added step={PAYMENTS_STEP} box={capsule('refunds')} corner={CAPSULE_CORNER}>
          <PlanTree plans={[plan('root'), plan('payments'), plan('refunds')]} delay={200} steps={[PAYMENTS_STEP]} />
        </Added>
      </Added>
      <RestCycle
        everyMs={REST_TURN_MS}
        items={SPLITS.map(split => (
          <g key={split.parent}>
            {ring(split.parent)}
            {split.parts.map(ring)}
          </g>
        ))}
      />
    </>
  );
};

export const APlanSplits = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: SCENES.wide.width, height: SCENES.wide.height, drawing: drawingOf(SCENES.wide) }}
    tall={{ width: SCENES.tall.width, height: SCENES.tall.height, drawing: drawingOf(SCENES.tall) }}
    isNarrated={false}
  />
);
