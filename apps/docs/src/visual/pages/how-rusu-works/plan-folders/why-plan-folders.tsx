import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Part } from '@/figure/part';
import { type Plan, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { RestCycle } from '@/figure/rest-loop';
import { ABSENT, type Leg, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { OnStep } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { Travel } from '@/figure/travel';
import { TypedLine } from '@/figure/typed-line';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox, chipBox, openPlan, standBy } from '@/visual/pages/how-rusu-works/parts';
import { WorkChip, WorkGroup } from '@/visual/pages/how-rusu-works/work-group';

import { FIRST_STEP, Project, type Scene, ScopeRing, grow } from './scene';

const LABEL =
  'Why plan folders exist. A project without Rusu holds website/ and payments/. Inside website/ stands one box, sign-in & account, and agent a7f2 works at it. Its thinking hangs beside it as a note: an idea, a form for both, is struck, and the next, sign-in first, is written under it. The thinking needs a place of its own, so the note lets go of the agent and lands in a dotted box, the plan folders, as one plan named Sign-in & account. Another agent must be able to continue, so a7f2 leaves and the plan stays. Agent 3c9e arrives knowing nothing and reads it, and the notes get their frame: What & why, user accounts, and Approach, sign-in first. a7f2 comes back, and two agents crowd one plan. So the plan comes apart into sign-in and account under a website branch, one agent on each. As a result, the box sign-in & account in the project comes apart the same way, into sign-in and account, and the plan folders get a payments branch for payments/. The plans have the shape of the project.';

const SUMMARY =
  'one agent’s thinking gets a place of its own, then a frame, then a split, and the plans take the shape of the project';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'works on sign-in & account, in a project without Rusu' },
  { agent: 'a7f2', text: 'thinks: one idea struck, the next under it' },
  { text: 'the thinking gets a place of its own: one plan in the plan folders' },
  { agent: '3c9e', text: 'arrives knowing nothing, after a7f2 left, and reads the plan' },
  { text: 'the notes get their frame, so any agent can follow' },
  { agent: 'a7f2', text: 'comes back, and two agents crowd one plan' },
  { text: 'the plan comes apart into sign-in and account, under website' },
  { text: 'the project comes apart the same way, and the plans have its shape' },
];

const THINK_STEP = 2;
const PLACE_STEP = 3;
const COLD_STEP = 4;
const FRAME_STEP = 5;
const CROWD_STEP = 6;
const SPLIT_STEP = 7;
const RESULT_STEP = 8;

const WRITER = 'writer';
const COLD = 'cold';
const RETURNER = 'returner';

const WRITER_STOPS = [0, 0, 0];
const AT_CARD = 0;
const AT_PART = 1;
const COLD_STOPS = [ABSENT, ABSENT, ABSENT, AT_CARD, AT_CARD, AT_CARD, AT_PART];
const RETURNER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_CARD, AT_PART];

const STRUCK_IDEA = 'a form for both';
const KEPT_IDEA = 'sign-in first';
const WHOLE = 'sign-in & account';

const CARD_WIDTH = 240;
const CARD_HEIGHT = 112;
const NOTE_WIDTH = 200;
const NOTE_HEIGHT = 92;
const TEXT_INSET = 30;
const NOTE_FIRST = 50;
const CARD_TITLE = 30;
const CARD_FIRST = 64;
const ROW_GAP = 26;
const FRAME_INDENT = 96;
const TEXT_SIZE = 14;
const TEXT_UNIT = 0.53;
const STRIKE_AFTER_MS = 1300;
const NEXT_AFTER_MS = 1900;
const CAPSULE_CORNER = 15;
const RING_ROOM = 5;
const REST_TURN_MS = 2600;

type PlanId = 'website' | 'signIn' | 'account' | 'payments';

const PLAN_NAMES: Record<PlanId, string> = {
  website: 'website',
  signIn: 'sign-in',
  account: 'account',
  payments: 'payments',
};

type Layout = {
  width: number;
  height: number;
  scene: Pick<Scene, 'project' | 'work'>;
  groups: { website: Box; payments: Box };
  whole: Point;
  chips: { signIn: Point; account: Point };
  outline: Box;
  card: Point;
  note: Point;
  tether: Point;
  tree: Record<PlanId, Point>;
  stands: { cardLeft: Leg; cardRight: Leg; signIn: Leg; account: Leg };
  comings: { writer: Point; cold: Point; exit: Point };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 350,
  scene: {
    project: { x: 20, y: 128, width: 380, height: 206 },
    work: { x: 36, y: 172, width: 348, height: 152 },
  },
  groups: {
    website: { x: 46, y: 180, width: 328, height: 82 },
    payments: { x: 46, y: 272, width: 328, height: 44 },
  },
  whole: { x: 213, y: 206 },
  chips: { signIn: { x: 287, y: 187 }, account: { x: 287, y: 225 } },
  outline: { x: 440, y: 18, width: 480, height: 196 },
  card: { x: 560, y: 62 },
  note: { x: 430, y: 112 },
  tether: { x: 432, y: 172 },
  tree: {
    website: { x: 600, y: 64 },
    signIn: { x: 535, y: 140 },
    account: { x: 665, y: 140 },
    payments: { x: 820, y: 64 },
  },
  stands: {
    cardLeft: { to: { x: 546, y: 118 }, tag: 'left' },
    cardRight: { to: { x: 814, y: 118 }, tag: 'right' },
    signIn: { to: { x: 476, y: 155 }, tag: 'left' },
    account: { to: { x: 724, y: 155 }, tag: 'right' },
  },
  comings: { writer: { x: -40, y: 221 }, cold: { x: 990, y: 118 }, exit: { x: 990, y: 200 } },
  pools: [
    { at: { x: 210, y: 240 }, r: 210, colour: 'cyan' },
    { at: { x: 680, y: 110 }, r: 250, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 434,
  scene: {
    project: { x: 6, y: 6, width: 348, height: 200 },
    work: { x: 16, y: 50, width: 304, height: 148 },
  },
  groups: {
    website: { x: 24, y: 58, width: 288, height: 82 },
    payments: { x: 24, y: 150, width: 288, height: 44 },
  },
  whole: { x: 151, y: 84 },
  chips: { signIn: { x: 225, y: 65 }, account: { x: 225, y: 103 } },
  outline: { x: 6, y: 236, width: 348, height: 186 },
  card: { x: 60, y: 276 },
  note: { x: 140, y: 214 },
  tether: { x: 312, y: 216 },
  tree: {
    website: { x: 110, y: 272 },
    signIn: { x: 64, y: 340 },
    account: { x: 176, y: 340 },
    payments: { x: 270, y: 272 },
  },
  stands: {
    cardLeft: { to: { x: 46, y: 332 }, tag: 'left' },
    cardRight: { to: { x: 314, y: 332 }, tag: 'right' },
    signIn: { to: { x: 64, y: 396 }, tag: 'left' },
    account: { to: { x: 176, y: 396 }, tag: 'right' },
  },
  comings: { writer: { x: 400, y: 99 }, cold: { x: 400, y: 332 }, exit: { x: 400, y: 420 } },
  pools: [
    { at: { x: 180, y: 110 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 340 }, r: 220, colour: 'mint' },
  ],
};

const planOf = (layout: Layout, id: PlanId): Plan =>
  openPlan(id, PLAN_NAMES[id], layout.tree[id], id === 'signIn' || id === 'account' ? 'website' : undefined);

const capsuleOf = (layout: Layout, id: PlanId): Box => capsuleBox({ ...layout.tree[id], label: PLAN_NAMES[id] });

const wholeBox = (layout: Layout): Box => chipBox(layout.whole, WHOLE);

const cardBox = (layout: Layout): Box => ({ ...layout.card, width: CARD_WIDTH, height: CARD_HEIGHT });

const noteBox = (layout: Layout): Box => ({ ...layout.note, width: NOTE_WIDTH, height: NOTE_HEIGHT });

const textWidth = (text: string): number => text.length * TEXT_SIZE * TEXT_UNIT;

const writerRoute = (layout: Layout): Route => ({
  from: layout.comings.writer,
  legs: [{ to: standBy(wholeBox(layout)), tag: 'right' }],
  exit: layout.comings.exit,
});

const coldRoute = (layout: Layout): Route => ({
  from: layout.comings.cold,
  legs: [layout.stands.cardRight, layout.stands.account],
  exit: layout.comings.exit,
});

const returnerRoute = (layout: Layout): Route => ({
  from: layout.comings.writer,
  legs: [layout.stands.cardLeft, layout.stands.signIn],
  exit: layout.comings.exit,
});

interface StrikeProps {
  x: number;
  y: number;
  text: string;
  delay?: number;
}

const Strike = ({ x, y, text, delay }: StrikeProps) => (
  <line
    x1={x - 2}
    x2={x + textWidth(text) + 2}
    y1={y - TEXT_SIZE * 0.32}
    y2={y - TEXT_SIZE * 0.32}
    pathLength={1}
    strokeDasharray={1}
    strokeWidth='1.6'
    data-act={delay === undefined ? undefined : ''}
    className='stroke-coral'
    style={delay === undefined ? undefined : { animation: `figure-draw 420ms var(--ease-settle) ${delay}ms both` }}
  />
);

interface IdeasProps {
  x: number;
  y: number;
}

const ThinkingIdeas = ({ x, y }: IdeasProps) => (
  <>
    <TypedLine x={x} y={y} text={STRUCK_IDEA} look='text' size={TEXT_SIZE} />
    <Strike x={x} y={y} text={STRUCK_IDEA} delay={STRIKE_AFTER_MS} />
    <TypedLine x={x} y={y + ROW_GAP} text={KEPT_IDEA} look='text' size={TEXT_SIZE} delay={NEXT_AFTER_MS} />
  </>
);

const PlainIdeas = ({ x, y }: IdeasProps) => (
  <>
    <text x={x} y={y} className='fill-ink/55 font-text font-medium' style={{ fontSize: TEXT_SIZE }}>
      {STRUCK_IDEA}
    </text>
    <Strike x={x} y={y} text={STRUCK_IDEA} />
    <text x={x} y={y + ROW_GAP} className='fill-ink font-text font-medium' style={{ fontSize: TEXT_SIZE }}>
      {KEPT_IDEA}
    </text>
  </>
);

const Frame = ({ x, y }: IdeasProps) => (
  <>
    <FigureText x={x} y={y}>
      What & why
    </FigureText>
    <FigureText x={x + FRAME_INDENT} y={y} kind='note'>
      user accounts
    </FigureText>
    <FigureText x={x} y={y + ROW_GAP}>
      Approach
    </FigureText>
    <FigureText x={x + FRAME_INDENT} y={y + ROW_GAP} kind='note'>
      {KEPT_IDEA}
    </FigureText>
  </>
);

const RING_PAIRS: Array<{ plan: PlanId; part: (layout: Layout) => Box; corner: number }> = [
  { plan: 'website', part: layout => layout.groups.website, corner: 12 },
  { plan: 'signIn', part: layout => chipBox(layout.chips.signIn, 'sign-in'), corner: 9 },
  { plan: 'account', part: layout => chipBox(layout.chips.account, 'account'), corner: 9 },
  { plan: 'payments', part: layout => layout.groups.payments, corner: 12 },
];

const drawingOf = (layout: Layout) => {
  const card = cardBox(layout);
  const note = noteBox(layout);
  const whole = wholeBox(layout);
  const writerAt = standBy(whole);
  const cardText = { x: card.x + TEXT_INSET, y: card.y + CARD_FIRST };
  const plan = (id: PlanId) => planOf(layout, id);

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Project scene={layout.scene} />
      <WorkGroup {...layout.groups.website} name='website' delay={200} steps={[FIRST_STEP]} />
      <WorkGroup {...layout.groups.payments} name='payments' delay={300} steps={[FIRST_STEP]} />
      <Part steps={[FIRST_STEP]} until={RESULT_STEP}>
        <WorkChip {...layout.whole} name={WHOLE} delay={400} />
      </Part>
      {(['signIn', 'account'] as const).map(id => (
        <Part key={id} steps={[RESULT_STEP]}>
          <Added step={RESULT_STEP} box={chipBox(layout.chips[id], PLAN_NAMES[id])} corner={9}>
            <WorkChip {...layout.chips[id]} name={PLAN_NAMES[id]} />
          </Added>
        </Part>
      ))}
      <Part steps={[THINK_STEP]} until={PLACE_STEP}>
        <path
          d={`M ${writerAt.x} ${writerAt.y} L ${layout.tether.x} ${layout.tether.y}`}
          fill='none'
          strokeWidth='1.6'
          strokeLinecap='round'
          strokeDasharray='2 5'
          className='stroke-coral/60'
        />
        <Added step={THINK_STEP} box={note} corner={20}>
          <Sheet {...layout.note} width={NOTE_WIDTH} height={NOTE_HEIGHT} owner='agent' caps='thinking' />
          <ThinkingIdeas x={note.x + TEXT_INSET} y={note.y + NOTE_FIRST} />
        </Added>
      </Part>
      <Added step={PLACE_STEP} box={layout.outline} corner={14}>
        <OwnerOutline {...layout.outline} owner='plans' label='plan folders' steps={[PLACE_STEP]} />
      </Added>
      <Part steps={[PLACE_STEP]} until={SPLIT_STEP}>
        <OnStep at={[PLACE_STEP]}>
          <Travel from={layout.note} to={layout.card}>
            <Sheet {...layout.card} width={CARD_WIDTH} height={CARD_HEIGHT} owner='project' />
            <FigureText x={cardText.x} y={card.y + CARD_TITLE}>
              Sign-in & account
            </FigureText>
            <PlainIdeas {...cardText} />
          </Travel>
        </OnStep>
        <Part steps={[COLD_STEP]}>
          <Sheet {...layout.card} width={CARD_WIDTH} height={CARD_HEIGHT} owner='project' />
          <FigureText x={cardText.x} y={card.y + CARD_TITLE}>
            Sign-in & account
          </FigureText>
          <Part steps={[COLD_STEP]} until={FRAME_STEP}>
            <PlainIdeas {...cardText} />
          </Part>
          <Part steps={[FRAME_STEP]}>
            <Added step={FRAME_STEP} box={{ ...card, y: cardText.y - 18, height: ROW_GAP + 26 }} corner={10}>
              <Frame {...cardText} />
            </Added>
          </Part>
        </Part>
      </Part>
      <OnArrival actor={COLD} stop={AT_CARD}>
        <ReadSweep {...card} corner={20} />
      </OnArrival>
      <OnStep at={[CROWD_STEP]}>
        <Flash {...card} corner={22} />
      </OnStep>
      <Added step={SPLIT_STEP} box={capsuleOf(layout, 'website')} corner={CAPSULE_CORNER}>
        <PlanTree plans={[plan('website'), plan('signIn'), plan('account')]} delay={200} steps={[SPLIT_STEP]} />
      </Added>
      <Added step={RESULT_STEP} box={capsuleOf(layout, 'payments')} corner={CAPSULE_CORNER}>
        <PlanTree plans={[plan('payments')]} delay={200} steps={[RESULT_STEP]} />
      </Added>
      <RestCycle
        everyMs={REST_TURN_MS}
        items={RING_PAIRS.map(pair => (
          <g key={pair.plan}>
            <ScopeRing box={grow(capsuleOf(layout, pair.plan), RING_ROOM)} corner={CAPSULE_CORNER + RING_ROOM} />
            <ScopeRing box={grow(pair.part(layout), RING_ROOM)} corner={pair.corner + RING_ROOM} />
          </g>
        ))}
      />
      <Actor
        id={WRITER}
        route={writerRoute(layout)}
        stepStops={WRITER_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <Actor
        id={COLD}
        route={coldRoute(layout)}
        stepStops={COLD_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['3c9e']}
      />
      <Actor
        id={RETURNER}
        route={returnerRoute(layout)}
        stepStops={RETURNER_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
    </>
  );
};

export const WhyPlanFolders = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
