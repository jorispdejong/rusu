import { Actor } from '@/figure/agent/actor';
import type { Leg } from '@/figure/agent/route';
import { Flash } from '@/figure/drawings/effects';
import { Track } from '@/figure/drawings/flow';
import { CAPSULE_CORNER, type Plan, PlanTree, capsuleBox } from '@/figure/drawings/plan-tree';
import { Pool } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { SHEET_CORNER, sheetBox } from '@/figure/drawings/sheet-layout';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import { openPlan } from '@/visual/pages/for-humans/parts';

import { NEED_WIDTH, type Need } from './need';
import { lineBox } from './need-sheet';

const CROWDED: SheetLine[] = [
  { text: 'sign-in by email', kind: 'note' },
  { text: 'edit the profile', kind: 'note' },
  { text: 'sessions last 30 days', kind: 'note', steps: [2] },
  { text: 'sessions last 7 days', kind: 'note', steps: [2] },
];

const SIGN_IN_PLAN: SheetLine[] = [
  { text: 'sign-in by email', kind: 'note' },
  { text: 'sessions last 30 days', kind: 'note' },
];

const ACCOUNT_PLAN: SheetLine[] = [
  { text: 'edit the profile', kind: 'note' },
  { text: 'sessions: see sign-in', kind: 'note', steps: [4] },
];

const SPLIT = {
  height: 258,
  shared: { x: 80, y: 14 },
  sharedWidth: 240,
  tree: { website: { x: 200, y: 14 }, signIn: { x: 100, y: 78 }, account: { x: 300, y: 78 } },
  signInCard: { x: 10, y: 128 },
  accountCard: { x: 210, y: 128 },
  cardWidth: 180,
};

const LEFT_LEGS: Leg[] = [
  { to: { x: 50, y: 70 }, tag: 'left' },
  { to: { x: 50, y: 144 }, tag: 'left' },
  { to: { x: 30, y: 93 }, tag: 'above' },
];

const RIGHT_LEGS: Leg[] = [
  { to: { x: 350, y: 70 }, tag: 'right' },
  { to: { x: 350, y: 166 }, tag: 'right' },
  { to: { x: 370, y: 93 }, tag: 'above' },
];

const SPLIT_PLANS: Plan[] = [
  openPlan('website', 'website', SPLIT.tree.website),
  openPlan('signIn', 'sign-in', SPLIT.tree.signIn, 'website'),
  openPlan('account', 'account', SPLIT.tree.account, 'website'),
];

interface ClashMarkProps {
  box: Box;
}

const ClashMark = ({ box }: ClashMarkProps) => (
  <rect {...box} rx='8' strokeWidth='1.6' className='fill-coral/10 stroke-coral' />
);

const SplitDrawing = () => {
  const shared = sheetBox({ ...SPLIT.shared, width: SPLIT.sharedWidth }, CROWDED);
  const signInCard = sheetBox({ ...SPLIT.signInCard, width: SPLIT.cardWidth, isNote: true }, SIGN_IN_PLAN);
  const accountCard = sheetBox({ ...SPLIT.accountCard, width: SPLIT.cardWidth, isNote: true }, ACCOUNT_PLAN);
  const pointer = lineBox(accountCard, ACCOUNT_PLAN, 1, true);
  const fact = lineBox(signInCard, SIGN_IN_PLAN, 1, true);
  const below = Math.max(signInCard.y + signInCard.height, accountCard.y + accountCard.height) + 14;
  return (
    <>
      <Pool cx={200} cy={120} r={210} colour='cyan' />
      <Part steps={[1]} until={3}>
        <Sheet {...shared} owner='project' name='website' note='plan' lines={CROWDED} />
      </Part>
      <OnStep at={[1]}>
        <Flash {...shared} corner={SHEET_CORNER} />
      </OnStep>
      <Part steps={[2]} until={3}>
        <ClashMark box={lineBox(shared, CROWDED, 2)} />
        <ClashMark box={lineBox(shared, CROWDED, 3)} />
      </Part>
      <Part steps={[3]}>
        <Added step={3} box={capsuleBox({ ...SPLIT.tree.website, label: 'website' })} corner={CAPSULE_CORNER}>
          <PlanTree plans={SPLIT_PLANS} delay={200} />
        </Added>
        <Sheet {...signInCard} owner='project' lines={SIGN_IN_PLAN} delay={400} />
        <Sheet {...accountCard} owner='project' lines={ACCOUNT_PLAN} delay={500} />
      </Part>
      <Track
        d={`M ${pointer.x + 40} ${accountCard.y + accountCard.height} L ${pointer.x + 40} ${below} L ${fact.x + 60} ${below} L ${fact.x + 60} ${signInCard.y + signInCard.height}`}
        owner='project'
        comets={1}
        periodMs={3200}
        isDashed
        delay={600}
        steps={[4]}
      />
      <Actor
        id='left'
        route={{
          from: { x: -30, y: 70 },
          legs: LEFT_LEGS,
          exit: { x: -30, y: 93 },
        }}
        stepStops={[0, 1, 2, 2]}
        rest='stay'
        restStop={2}
        names={['a7f2']}
      />
      <Actor
        id='right'
        route={{
          from: { x: NEED_WIDTH + 30, y: 70 },
          legs: RIGHT_LEGS,
          exit: { x: NEED_WIDTH + 30, y: 93 },
        }}
        stepStops={[0, 1, 2, 2]}
        rest='stay'
        restStop={2}
        names={['3c9e']}
      />
    </>
  );
};

export const SEVERAL_AGENTS_NEED_STRUCTURE: Need = {
  name: 'Several agents need structure',
  label:
    'Several agents need structure. Agents a7f2 and 3c9e work from one plan, website, and get in each other’s way. Each writes how long sessions last, and the plan says both 30 days and 7 days. So the plan comes apart by module into sign-in and account under website, one agent on each. Each fact then lives in one place: sessions last 30 days stands in sign-in, and account points to it.',
  summary: 'with several agents, the plans come apart by module, and each fact lives in one place',
  steps: [
    { text: 'two agents work from one plan, and get in each other’s way' },
    { text: 'each writes the same fact its own way, and the plan contradicts itself' },
    { text: 'the plan comes apart by module, one agent on each' },
    { text: 'each fact lives in one place, and the other plan points to it' },
  ],
  height: SPLIT.height,
  Drawing: SplitDrawing,
};
