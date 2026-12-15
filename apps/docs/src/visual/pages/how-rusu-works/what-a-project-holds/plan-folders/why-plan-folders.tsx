import type { ReactNode } from 'react';

import { DiffLines } from '@/figure/acts/diff-lines';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { FileCard, fileWidth } from '@/figure/drawings/file-card';
import { Track } from '@/figure/drawings/flow';
import { type Plan, PlanTree } from '@/figure/drawings/plan-tree';
import { Pool } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { noteHeight, sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep } from '@/figure/player/step-gate';
import { FigureTurns } from '@/figure/together/figure-turns';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { KeptMark } from '@/visual/pages/how-rusu-works/kept-mark';
import { type Box, capsuleBox, markOf, openPlan } from '@/visual/pages/how-rusu-works/parts';

const WIDTH = 400;
const CAPSULE_CORNER = 15;
const SHEET_CORNER = 20;
const LINE_HEIGHT = 22;
const NOTE_FIRST_LINE = 30;
const SHEET_FIRST_LINE = 60;
const TRAIL: Array<{ share: number; r: number }> = [
  { share: 0.3, r: 2.5 },
  { share: 0.58, r: 3.5 },
  { share: 0.86, r: 4.5 },
];

const sheetBox = (at: Point, width: number, lines: SheetLine[], isNote = false): Box => ({
  ...at,
  width,
  height: isNote ? noteHeight(lines.length) : sheetHeight({ ...at, width }, lines),
});

const lineBox = (sheet: Box, index: number, isNote = false): Box => ({
  x: sheet.x + 10,
  y: sheet.y + (isNote ? NOTE_FIRST_LINE : SHEET_FIRST_LINE) + index * LINE_HEIGHT,
  width: sheet.width - 20,
  height: LINE_HEIGHT,
});

interface MarkedLineProps {
  box: Box;
}

const ClashMark = ({ box }: MarkedLineProps) => (
  <rect
    x={box.x}
    y={box.y}
    width={box.width}
    height={box.height}
    rx='8'
    strokeWidth='1.6'
    className='fill-coral/10 stroke-coral'
  />
);

const QUESTION = 'How do users sign in?';

const THINKING: SheetLine[] = [
  { text: QUESTION, kind: 'name' },
  { text: 'one form for both', kind: 'note', state: 'struck', steps: [2] },
  { text: 'a magic link by email', kind: 'note', state: 'struck', steps: [2] },
  { text: 'sign-in first, then account', kind: 'note', steps: [2] },
];

const WRITTEN: SheetLine[] = [
  { text: QUESTION, kind: 'name' },
  { text: 'one form for both', kind: 'note', state: 'struck' },
  { text: 'a magic link by email', kind: 'note', state: 'struck' },
  { text: 'sign-in first, then account', kind: 'note' },
];

const THINK = {
  height: 214,
  writer: { x: 54, y: 124 },
  session: { x: 14, y: 34, width: 372, height: 166 },
  thought: { x: 120, y: 48 },
  plan: { x: 100, y: 34 },
  sheetWidth: 256,
};

const ThinkDrawing = () => {
  const thought = sheetBox(THINK.thought, THINK.sheetWidth, THINKING, true);
  const plan = sheetBox(THINK.plan, THINK.sheetWidth, WRITTEN);
  return (
    <>
      <Pool cx={200} cy={110} r={200} colour='cyan' />
      <Part steps={[1]} until={3}>
        <rect
          {...THINK.session}
          rx='24'
          strokeWidth='1.6'
          strokeDasharray='5 6'
          className='fill-coral/[0.04] stroke-coral/55'
        />
        <FigureText x={THINK.session.x + 18} y={THINK.session.y - 10} kind='caps' className='fill-coral/80'>
          one session
        </FigureText>
        {TRAIL.map(dot => (
          <circle
            key={dot.share}
            cx={THINK.writer.x + (thought.x - 8 - THINK.writer.x) * dot.share}
            cy={THINK.writer.y + (thought.y + thought.height / 2 - THINK.writer.y) * dot.share}
            r={dot.r}
            className='fill-coral/55'
          />
        ))}
        <Sheet {...thought} owner='agent' lines={THINKING} delay={200} />
      </Part>
      <Part steps={[3]} until={4}>
        <rect
          {...thought}
          rx={SHEET_CORNER}
          strokeWidth='1.4'
          strokeDasharray='5 6'
          className='fill-none stroke-ink/25'
        />
        <FigureText
          x={thought.x + thought.width / 2}
          y={thought.y + thought.height / 2 + 5}
          kind='note'
          anchor='middle'
        >
          gone with the session
        </FigureText>
      </Part>
      <Part steps={[4]}>
        <Added step={4} box={plan} corner={SHEET_CORNER}>
          <Sheet {...plan} owner='project' name='sign-in' note='plan' lines={WRITTEN} />
        </Added>
      </Part>
      <Actor
        id='writer'
        route={{
          from: { x: -30, y: THINK.writer.y },
          legs: [
            { to: THINK.writer, tag: 'below' },
            { to: { x: THINK.writer.x + 2, y: THINK.writer.y }, tag: 'below' },
          ],
          exit: { x: -30, y: THINK.writer.y },
        }}
        stepStops={[0, 0, ABSENT, 1]}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
    </>
  );
};

const LOOSE: SheetLine[] = [
  { text: 'tried one form for both, dropped it', kind: 'note' },
  { text: 'magic link? maybe later', kind: 'note' },
  { text: 'did the login form today', kind: 'note' },
  { text: 'account next, I think', kind: 'note' },
];

const FRAMED: SheetLine[] = [
  { text: 'What & why', kind: 'name' },
  { text: 'users sign in to their account', kind: 'note' },
  { text: 'Approach', kind: 'name' },
  { text: 'sign-in first, then account', kind: 'note' },
  { text: 'Where it stands', kind: 'name' },
  { text: 'sign-in done, account next', kind: 'note' },
];

const COLD = {
  height: 236,
  plan: { x: 108, y: 14 },
  sheetWidth: 280,
  reader: { x: 64, y: 70 },
  goingOn: { x: 64, y: 196 },
};

const ColdDrawing = () => {
  const loose = sheetBox(COLD.plan, COLD.sheetWidth, LOOSE);
  const framed = sheetBox(COLD.plan, COLD.sheetWidth, FRAMED);
  return (
    <>
      <Pool cx={220} cy={120} r={200} colour='mint' />
      <Part steps={[1]} until={2}>
        <Sheet {...loose} owner='project' name='sign-in' note='plan' lines={LOOSE} />
        <OnArrival actor='reader' stop={0}>
          <FigureText x={COLD.reader.x + 18} y={COLD.reader.y - 18} kind='title' className='fill-coral' delay={900}>
            ?
          </FigureText>
        </OnArrival>
      </Part>
      <Part steps={[2]}>
        <Added step={2} box={framed} corner={SHEET_CORNER}>
          <Sheet {...framed} owner='project' name='sign-in' note='plan' lines={FRAMED} />
        </Added>
      </Part>
      <OnArrival actor='reader' stop={0}>
        <ReadSweep {...loose} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor='reader' stop={1}>
        <Flash {...lineBox(framed, 5)} corner={8} />
      </OnArrival>
      <Actor
        id='reader'
        route={{
          from: { x: -30, y: COLD.reader.y },
          legs: [
            { to: COLD.reader, tag: 'below' },
            { to: COLD.goingOn, tag: 'below' },
          ],
          exit: { x: -30, y: COLD.goingOn.y },
        }}
        stepStops={[0, 0, 1]}
        rest='stay'
        restStop={1}
        names={['3c9e']}
      />
    </>
  );
};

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

const SplitDrawing = () => {
  const shared = sheetBox(SPLIT.shared, SPLIT.sharedWidth, CROWDED);
  const signInCard = sheetBox(SPLIT.signInCard, SPLIT.cardWidth, SIGN_IN_PLAN, true);
  const accountCard = sheetBox(SPLIT.accountCard, SPLIT.cardWidth, ACCOUNT_PLAN, true);
  const pointer = lineBox(accountCard, 1, true);
  const fact = lineBox(signInCard, 1, true);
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
        <ClashMark box={lineBox(shared, 2)} />
        <ClashMark box={lineBox(shared, 3)} />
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
          from: { x: WIDTH + 30, y: 70 },
          legs: RIGHT_LEGS,
          exit: { x: WIDTH + 30, y: 93 },
        }}
        stepStops={[0, 1, 2, 2]}
        rest='stay'
        restStop={2}
        names={['3c9e']}
      />
    </>
  );
};

const SYNC = {
  height: 238,
  plans: { signIn: { x: 88, y: 40 }, account: { x: 88, y: 130 } },
  code: { signIn: { x: 226, y: 33 }, account: { x: 226, y: 123 } },
  diff: { x: 226, y: 178 },
};

const SIGN_IN_CODE = 'src/sign-in/';
const ACCOUNT_CODE = 'src/account/';

const SyncDrawing = () => {
  const signIn = capsuleBox({ ...SYNC.plans.signIn, label: 'sign-in' });
  const account = capsuleBox({ ...SYNC.plans.account, label: 'account' });
  const codeWidth = fileWidth(SIGN_IN_CODE);
  const linkOf = (plan: Box, code: Point) =>
    `M ${plan.x + plan.width} ${plan.y + plan.height / 2} L ${code.x} ${plan.y + plan.height / 2}`;
  return (
    <>
      <Pool cx={200} cy={120} r={200} colour='mint' />
      <Part steps={[1]}>
        <FigureText x={signIn.x + signIn.width / 2} y={20} kind='caps' anchor='middle' className='fill-ink/55'>
          plans
        </FigureText>
        <FigureText x={SYNC.code.signIn.x + codeWidth / 2} y={20} kind='caps' anchor='middle' className='fill-ink/55'>
          code
        </FigureText>
        <Track
          d={linkOf(signIn, SYNC.code.signIn)}
          owner='project'
          comets={1}
          periodMs={3600}
          delay={300}
          steps={[1]}
        />
        <Track
          d={linkOf(account, SYNC.code.account)}
          owner='project'
          comets={1}
          periodMs={3600}
          delay={500}
          steps={[1]}
        />
        <PlanTree
          plans={[openPlan('signIn', 'sign-in', SYNC.plans.signIn), openPlan('account', 'account', SYNC.plans.account)]}
          delay={100}
        />
        <FileCard {...SYNC.code.signIn} name={SIGN_IN_CODE} owner='project' delay={200} />
        <FileCard {...SYNC.code.account} name={ACCOUNT_CODE} owner='project' delay={300} />
      </Part>
      <Part steps={[2]}>
        <DiffLines
          {...SYNC.diff}
          width={codeWidth}
          lines={[
            { kind: 'remove', text: 'name only' },
            { kind: 'add', text: 'name and photo' },
          ]}
        />
      </Part>
      <OnArrival actor='keeper' stop={0}>
        <Flash {...SYNC.code.account} width={codeWidth} height={44} corner={14} />
      </OnArrival>
      <Part steps={[2]}>
        <KeptMark actor='keeper' stop={1} behindAt={0} box={account} corner={CAPSULE_CORNER} mark={markOf(account)} />
      </Part>
      <Actor
        id='keeper'
        route={{
          from: { x: WIDTH + 30, y: 145 },
          legs: [
            { to: { x: SYNC.code.account.x + codeWidth + 14, y: 145 }, tag: 'above' },
            { to: { x: account.x - 16, y: 145 }, tag: 'above' },
          ],
          exit: { x: WIDTH + 30, y: 145 },
        }}
        stepStops={[ABSENT, 0, 1]}
        names={['e41b', '9b05', '5d10', '7a3c']}
      />
    </>
  );
};

type IdeaPart = {
  name: string;
  label: string;
  summary: string;
  steps: FigureStep[];
  height: number;
  Drawing: () => ReactNode;
};

const IDEA_PARTS: IdeaPart[] = [
  {
    name: 'A place to plan',
    label:
      'A place to plan. Agent a7f2 starts on a question, how do users sign in, inside one session. It thinks it through: one form for both is tried and struck, a magic link by email is tried and struck, and sign-in first, then account holds. The session ends, and the thinking is gone with it. With a place to plan, the same thinking is written down in a plan, sign-in, and the plan stays after the agent has left.',
    summary: 'every agent needs a place to plan, one that outlives the session',
    steps: [
      { agent: 'a7f2', text: 'starts on a question, inside one session' },
      { agent: 'a7f2', text: 'thinks it through: ideas tried, two dropped, one holds' },
      { text: 'the session ends, and the thinking is gone with it' },
      { agent: 'a7f2', text: 'writes the thinking down in a plan, and the plan stays' },
    ],
    height: THINK.height,
    Drawing: ThinkDrawing,
  },
  {
    name: 'A cold agent continues',
    label:
      'A cold agent continues. Agent 3c9e arrives knowing nothing and finds the plan sign-in as loose notes: tried one form for both, dropped it; magic link, maybe later; did the login form today; account next, I think. It cannot tell what holds. The notes take a frame, written as what is true now: What & why, users sign in to their account; Approach, sign-in first, then account; Where it stands, sign-in done, account next. 3c9e reads it and goes on where the work stands.',
    summary: 'a stranger needs the plan to say what and why, the approach and where the work stands',
    steps: [
      { agent: '3c9e', text: 'arrives knowing nothing, and finds loose notes it cannot follow' },
      { text: 'the notes take a frame, written as what is true now' },
      { agent: '3c9e', text: 'reads where the work stands, and goes on from there' },
    ],
    height: COLD.height,
    Drawing: ColdDrawing,
  },
  {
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
  },
  {
    name: 'Kept in sync with the code',
    label:
      'Kept in sync with the code. The plans sign-in and account each have a line to their code, src/sign-in/ and src/account/. An agent changes the code of account from name only to name and photo, and the plan account is flagged as out of sync. The agent brings the plan back in line and the flag turns to a check, again and again as the code changes.',
    summary: 'each plan file is linked to its code, and is brought back in line when the code changes',
    steps: [
      { text: 'each plan file is linked to the code it describes' },
      { agent: 'e41b', text: 'changes the code of account, and the plan linked to it is flagged' },
      { agent: 'e41b', text: 'brings the plan back in line' },
    ],
    height: SYNC.height,
    Drawing: SyncDrawing,
  },
];

export const WhyPlanFolders = () => (
  <FigureTurns
    turns={IDEA_PARTS.map(({ name, label, summary, steps, height, Drawing }) => ({
      name,
      figure: (
        <Figure
          label={label}
          summary={summary}
          steps={steps}
          wide={{ width: WIDTH, height, drawing: <Drawing /> }}
          tall={{ width: WIDTH, height, drawing: <Drawing /> }}
          isNarrated={false}
        />
      ),
    }))}
  />
);
