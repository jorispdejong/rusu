import { Actor } from '@/figure/actor';
import { Agent } from '@/figure/agent';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import { type Plan, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Subagent } from '@/figure/subagent';
import { monoWidth } from '@/figure/text-width';

import { Added } from './added';
import { OpenRow } from './open-row';

const LABEL =
  'A project that grows. It starts as a new, empty project. Rusu is added: the _rusu folder appears inside it, with AGENTS.md as the door. Inside the folder stand the engine, the manuals of Rusu that are the same in every project; the project instructions, PROJECT.md and a conventions folder that is still empty; the user instructions, which the engine leaves open; and the plans, one root plan with nothing under it. Then agents come in one after another. Each arrives knowing nothing, enters through AGENTS.md and reads the folder. One adds sign-in, and its plan joins the tree. The next adds payments, with its plan and a testing convention. The next adds a design convention, which requires paper.design, so a tool outside the project comes in. The next adds refunds and an issues convention that uses linear.app. Beside it all stands self-maintenance: an agent at work hands the upkeep of _rusu to a subagent, which keeps the folder true while the project grows.';

const SUMMARY = 'a project grows as agents work in it, and _rusu/ grows with it and stays true';

const STEPS: FigureStep[] = [
  { text: 'a new project, still empty' },
  { text: 'Rusu is added: _rusu/, with AGENTS.md as the door' },
  { text: 'the engine: the manuals of Rusu, the same in every project' },
  { text: 'the project instructions: PROJECT.md, and no conventions yet' },
  { text: 'the user instructions, left open by the engine for now' },
  { text: 'the plans: one root plan, with nothing under it yet' },
  { agent: 'a7f2', text: 'arrived knowing nothing, entered by AGENTS.md, read _rusu/' },
  { agent: 'a7f2', text: 'added sign-in, and its plan joined the tree' },
  { agent: '3c9e', text: 'added payments, with its plan and a testing convention' },
  { agent: 'e41b', text: 'added a design convention, which requires paper.design' },
  { agent: '9b05', text: 'added refunds, and an issues convention that uses linear.app' },
  { agent: '5d10', text: 'follows self-maintenance and keeps _rusu/ true as it grows' },
];

const PROJECT_STEP = 1;
const FOLDER_STEP = 2;
const ENGINE_STEP = 3;
const INSTRUCTIONS_STEP = 4;
const USER_STEP = 5;
const PLANS_STEP = 6;
const READ_STEP = 7;
const SIGN_IN_STEP = 8;
const PAYMENTS_STEP = 9;
const DESIGN_STEP = 10;
const REFUNDS_STEP = 11;
const UPKEEP_STEP = 12;

const READ_STOP = 1;
const WORK_STOP = 2;
const WRITE_STOP = 3;

const stopsOf = (atSteps: Record<number, number>): number[] => STEPS.map((_, index) => atSteps[index + 1] ?? ABSENT);

type Worker = { id: string; name: string; stops: number[]; spot: 'signIn' | 'payments' | 'design' | 'refunds' };

const WORKERS: Worker[] = [
  { id: 'first', name: 'a7f2', stops: stopsOf({ [READ_STEP]: READ_STOP, [SIGN_IN_STEP]: WORK_STOP }), spot: 'signIn' },
  { id: 'second', name: '3c9e', stops: stopsOf({ [PAYMENTS_STEP]: WORK_STOP }), spot: 'payments' },
  { id: 'third', name: 'e41b', stops: stopsOf({ [DESIGN_STEP]: WORK_STOP }), spot: 'design' },
  { id: 'fourth', name: '9b05', stops: stopsOf({ [REFUNDS_STEP]: WORK_STOP }), spot: 'refunds' },
];

const VISITOR = 'visitor';

const VISITOR_NAMES = ['c2d7', '51fa', '0e8c', 'd36a', '7a31', 'b4e9'];

const CARD_HEIGHT = 44;
const CAPSULE_HEIGHT = 30;
const CAPSULE_NAME = 14;
const CAPSULE_ROOM = 30;

type Box = { x: number; y: number; width: number; height: number };

type Row = { x: number; y: number; width: number };

type Spots = Record<Worker['spot'], Point>;

type Layout = {
  width: number;
  height: number;
  project: Box;
  agents: Point;
  cards: { signIn: Point; payments: Point; refunds: Point };
  folder: Box;
  user: { caps: Point; noteEnd: number; row: Row };
  instructions: { caps: Point; noteEnd: number; project: Row; empty: Row; testing: Row; design: Row; issues: Row };
  engine: { caps: Point; noteEnd: number; row: Row };
  plans: { caps: Point; box: Box };
  tree: { root: Point; signIn: Point; payments: Point; refunds: Point };
  outside: Box;
  paper: { at: Point; flow: { from: Point; to: Point; via: Point } };
  linear: { at: Point; flow: { from: Point; to: Point; via: Point } };
  upkeep: {
    box: Box;
    note: Point;
    worker: Point;
    workerNote: Point;
    helper: Point;
    helperNote: Point;
    flow: { from: Point; to: Point; via: Point } | null;
  };
  read: Box;
  door: Point;
  readAt: Point;
  entry: { from: Point; via: Point; readVia: Point };
  spots: Spots;
  visitor: { write: Point; exit: Point };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 540,
  project: { x: 14, y: 14, width: 620, height: 512 },
  agents: { x: 494, y: 28 },
  cards: { signIn: { x: 130, y: 28 }, payments: { x: 248, y: 28 }, refunds: { x: 374, y: 28 } },
  folder: { x: 34, y: 100, width: 580, height: 400 },
  user: { caps: { x: 56, y: 178 }, noteEnd: 356, row: { x: 56, y: 188, width: 300 } },
  instructions: {
    caps: { x: 56, y: 258 },
    noteEnd: 356,
    project: { x: 56, y: 268, width: 300 },
    empty: { x: 56, y: 314, width: 300 },
    testing: { x: 56, y: 314, width: 145 },
    design: { x: 211, y: 314, width: 145 },
    issues: { x: 56, y: 360, width: 145 },
  },
  engine: { caps: { x: 56, y: 428 }, noteEnd: 356, row: { x: 56, y: 438, width: 300 } },
  plans: { caps: { x: 384, y: 178 }, box: { x: 380, y: 190, width: 226, height: 184 } },
  tree: {
    root: { x: 490, y: 200 },
    signIn: { x: 430, y: 266 },
    payments: { x: 550, y: 266 },
    refunds: { x: 550, y: 332 },
  },
  outside: { x: 654, y: 296, width: 272, height: 230 },
  paper: {
    at: { x: 676, y: 356 },
    flow: { from: { x: 356, y: 336 }, to: { x: 676, y: 378 }, via: { x: 520, y: 450 } },
  },
  linear: {
    at: { x: 676, y: 426 },
    flow: { from: { x: 201, y: 382 }, to: { x: 676, y: 448 }, via: { x: 430, y: 540 } },
  },
  upkeep: {
    box: { x: 654, y: 14, width: 272, height: 262 },
    note: { x: 678, y: 72 },
    worker: { x: 700, y: 124 },
    workerNote: { x: 726, y: 129 },
    helper: { x: 700, y: 208 },
    helperNote: { x: 720, y: 213 },
    flow: { from: { x: 654, y: 236 }, to: { x: 614, y: 260 }, via: { x: 630, y: 240 } },
  },
  read: { x: 52, y: 166, width: 308, height: 316 },
  door: { x: 556, y: 88 },
  readAt: { x: 368, y: 236 },
  entry: { from: { x: 720, y: -40 }, via: { x: 620, y: 40 }, readVia: { x: 470, y: 130 } },
  spots: {
    signIn: { x: 183, y: 86 },
    payments: { x: 306, y: 86 },
    design: { x: 368, y: 340 },
    refunds: { x: 427, y: 86 },
  },
  visitor: { write: { x: 372, y: 304 }, exit: { x: 372, y: 600 } },
  pools: [
    { at: { x: 320, y: 300 }, r: 300, colour: 'mint' },
    { at: { x: 790, y: 410 }, r: 170, colour: 'cyan' },
    { at: { x: 790, y: 150 }, r: 170, colour: 'blue' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 1160,
  project: { x: 6, y: 6, width: 348, height: 804 },
  agents: { x: 222, y: 18 },
  cards: { signIn: { x: 26, y: 74 }, payments: { x: 143, y: 74 }, refunds: { x: 143, y: 126 } },
  folder: { x: 16, y: 186, width: 328, height: 604 },
  user: { caps: { x: 36, y: 264 }, noteEnd: 324, row: { x: 36, y: 274, width: 288 } },
  instructions: {
    caps: { x: 36, y: 344 },
    noteEnd: 324,
    project: { x: 36, y: 354, width: 288 },
    empty: { x: 36, y: 400, width: 288 },
    testing: { x: 36, y: 400, width: 140 },
    design: { x: 184, y: 400, width: 140 },
    issues: { x: 36, y: 446, width: 140 },
  },
  engine: { caps: { x: 36, y: 516 }, noteEnd: 324, row: { x: 36, y: 526, width: 288 } },
  plans: { caps: { x: 36, y: 606 }, box: { x: 30, y: 612, width: 300, height: 166 } },
  tree: {
    root: { x: 180, y: 620 },
    signIn: { x: 110, y: 680 },
    payments: { x: 250, y: 680 },
    refunds: { x: 250, y: 740 },
  },
  outside: { x: 6, y: 830, width: 348, height: 130 },
  paper: {
    at: { x: 176, y: 886 },
    flow: { from: { x: 324, y: 420 }, to: { x: 326, y: 908 }, via: { x: 376, y: 700 } },
  },
  linear: {
    at: { x: 26, y: 886 },
    flow: { from: { x: 36, y: 466 }, to: { x: 26, y: 908 }, via: { x: -16, y: 700 } },
  },
  upkeep: {
    box: { x: 6, y: 980, width: 348, height: 170 },
    note: { x: 30, y: 1038 },
    worker: { x: 48, y: 1072 },
    workerNote: { x: 74, y: 1077 },
    helper: { x: 48, y: 1118 },
    helperNote: { x: 68, y: 1123 },
    flow: null,
  },
  read: { x: 32, y: 252, width: 296, height: 316 },
  door: { x: 200, y: 42 },
  readAt: { x: 300, y: 240 },
  entry: { from: { x: 420, y: -30 }, via: { x: 330, y: 0 }, readVia: { x: 340, y: 140 } },
  spots: {
    signIn: { x: 80, y: 124 },
    payments: { x: 284, y: 96 },
    design: { x: 260, y: 466 },
    refunds: { x: 284, y: 148 },
  },
  visitor: { write: { x: 330, y: 640 }, exit: { x: 420, y: 700 } },
  pools: [
    { at: { x: 180, y: 480 }, r: 300, colour: 'mint' },
    { at: { x: 180, y: 895 }, r: 160, colour: 'cyan' },
    { at: { x: 180, y: 1055 }, r: 160, colour: 'blue' },
  ],
};

const routeTo = (layout: Layout, work: Point, tail: Route['legs'] = []): Route => ({
  from: layout.entry.from,
  legs: [
    { to: layout.door, via: layout.entry.via, tag: 'left' },
    { to: layout.readAt, via: layout.entry.readVia },
    { to: work, tag: work.y < layout.folder.y ? 'below' : 'right' },
    ...tail,
  ],
});

const visitorRoute = (layout: Layout): Route => ({
  ...routeTo(layout, layout.spots.payments, [{ to: layout.visitor.write }]),
  exit: layout.visitor.exit,
});

const treeOf = (layout: Layout) => {
  const plan = (id: keyof Layout['tree'], label: string, parent?: string): Plan => ({
    id,
    label,
    ...layout.tree[id],
    state: 'open',
    parent,
  });
  const root = plan('root', 'README');
  const payments = plan('payments', 'payments', 'root');
  return [
    { steps: [PLANS_STEP], plans: [root] },
    { steps: [SIGN_IN_STEP], plans: [root, plan('signIn', 'sign-in', 'root')] },
    { steps: [PAYMENTS_STEP], plans: [root, payments] },
    { steps: [REFUNDS_STEP], plans: [payments, plan('refunds', 'refunds', 'payments')] },
  ];
};

interface BandHeadProps {
  caps: Point;
  noteEnd: number;
  title: string;
  note: string;
}

const BandHead = ({ caps, noteEnd, title, note }: BandHeadProps) => (
  <>
    <FigureText x={caps.x} y={caps.y} kind='caps' delay={200}>
      {title}
    </FigureText>
    <FigureText x={noteEnd} y={caps.y} kind='note' anchor='end' delay={200}>
      {note}
    </FigureText>
  </>
);

const cardBox = (at: Point, name: string): Box => ({ ...at, width: fileWidth(name), height: CARD_HEIGHT });

const rowBox = (row: Row): Box => ({ ...row, height: ROW_HEIGHT });

const capsuleBox = (plan: Plan): Box => {
  const width = Math.round(monoWidth(plan.label, CAPSULE_NAME) + CAPSULE_ROOM);
  return { x: plan.x - width / 2, y: plan.y, width, height: CAPSULE_HEIGHT };
};

const drawingOf = (layout: Layout) => {
  const { instructions, upkeep } = layout;
  const workBoxes: Record<Worker['spot'], Box> = {
    signIn: cardBox(layout.cards.signIn, 'sign-in'),
    payments: cardBox(layout.cards.payments, 'payments'),
    design: rowBox(instructions.design),
    refunds: cardBox(layout.cards.refunds, 'refunds'),
  };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <Added step={SIGN_IN_STEP} box={workBoxes.signIn}>
        <FileCard {...layout.cards.signIn} name='sign-in' owner='project' delay={200} steps={[SIGN_IN_STEP]} />
      </Added>
      <Added step={PAYMENTS_STEP} box={workBoxes.payments}>
        <FileCard {...layout.cards.payments} name='payments' owner='project' delay={200} steps={[PAYMENTS_STEP]} />
      </Added>
      <Added step={REFUNDS_STEP} box={workBoxes.refunds}>
        <FileCard {...layout.cards.refunds} name='refunds' owner='project' delay={200} steps={[REFUNDS_STEP]} />
      </Added>
      <FolderCard {...layout.folder} name='_rusu/' delay={200} steps={[FOLDER_STEP]}>
        <Part steps={[ENGINE_STEP]}>
          <BandHead {...layout.engine} title='engine' note='every project' />
          <FolderRow {...layout.engine.row} name='the manuals of Rusu' nameKind='thing' owner='engine' delay={350} />
        </Part>
        <Part steps={[INSTRUCTIONS_STEP]}>
          <BandHead {...instructions} title='project instructions' note='this project' />
          <FolderRow {...instructions.project} name='PROJECT.md' owner='project' delay={350} />
        </Part>
        <Part steps={[INSTRUCTIONS_STEP]} until={PAYMENTS_STEP}>
          <OpenRow {...instructions.empty} text='conventions/, empty' />
        </Part>
        <Added step={PAYMENTS_STEP} box={rowBox(instructions.testing)} corner={12}>
          <FolderRow {...instructions.testing} name='testing.md' owner='project' delay={300} steps={[PAYMENTS_STEP]} />
        </Added>
        <Added step={DESIGN_STEP} box={rowBox(instructions.design)} corner={12}>
          <FolderRow {...instructions.design} name='design.md' owner='project' delay={300} steps={[DESIGN_STEP]} />
        </Added>
        <Added step={REFUNDS_STEP} box={rowBox(instructions.issues)} corner={12}>
          <FolderRow {...instructions.issues} name='issues.md' owner='project' delay={300} steps={[REFUNDS_STEP]} />
        </Added>
        <Part steps={[USER_STEP]}>
          <BandHead {...layout.user} title='user instructions' note='open for now' />
          <OpenRow {...layout.user.row} text='TBD' />
        </Part>
        <Part steps={[PLANS_STEP]}>
          <FigureText x={layout.plans.caps.x} y={layout.plans.caps.y} kind='caps' delay={200}>
            plans
          </FigureText>
        </Part>
        {treeOf(layout).map(({ steps, plans }) => {
          const added = plans.at(-1);
          const tree = <PlanTree key={steps.join()} plans={plans} delay={300} steps={steps} />;
          if (!added || !added.parent) return tree;
          return (
            <Added key={steps.join()} step={steps[0] ?? 0} box={capsuleBox(added)} corner={15}>
              {tree}
            </Added>
          );
        })}
      </FolderCard>
      <FileCard {...layout.agents} name='AGENTS.md' owner='engine' delay={300} steps={[FOLDER_STEP]} />
      <Added step={DESIGN_STEP} box={layout.outside} corner={26}>
        <Place {...layout.outside} name='outside' isOutside delay={100} steps={[DESIGN_STEP]} />
      </Added>
      <Part steps={[DESIGN_STEP]}>
        <Added step={DESIGN_STEP} box={cardBox(layout.paper.at, 'paper.design')}>
          <FileCard {...layout.paper.at} name='paper.design' owner='outside' delay={300} />
        </Added>
        <Flow {...layout.paper.flow} owner='project' delay={600} />
      </Part>
      <Part steps={[REFUNDS_STEP]}>
        <Added step={REFUNDS_STEP} box={cardBox(layout.linear.at, 'linear.app')}>
          <FileCard {...layout.linear.at} name='linear.app' owner='outside' delay={300} />
        </Added>
        <Flow {...layout.linear.flow} owner='project' delay={600} />
      </Part>
      <Added step={UPKEEP_STEP} box={upkeep.box} corner={26}>
        <Place {...upkeep.box} name='self-maintenance' delay={100} steps={[UPKEEP_STEP]} />
      </Added>
      <Part steps={[UPKEEP_STEP]}>
        <FigureText x={upkeep.note.x} y={upkeep.note.y} kind='note' delay={200}>
          a manual of the engine
        </FigureText>
        <Agent {...upkeep.worker} delay={300} />
        <FigureText x={upkeep.workerNote.x} y={upkeep.workerNote.y} kind='note' delay={400}>
          an agent at work
        </FigureText>
        <Subagent {...upkeep.helper} spawnedBy={upkeep.worker} delay={600} />
        <FigureText x={upkeep.helperNote.x} y={upkeep.helperNote.y} kind='note' delay={900}>
          keeps _rusu/ true
        </FigureText>
        {upkeep.flow && <Flow {...upkeep.flow} owner='agent' delay={1100} />}
      </Part>
      {WORKERS.map(worker => (
        <g key={worker.id}>
          <OnArrival actor={worker.id} stop={READ_STOP}>
            <ReadSweep {...layout.read} />
          </OnArrival>
          <Actor
            id={worker.id}
            route={routeTo(layout, layout.spots[worker.spot])}
            stepStops={worker.stops}
            rest='stay'
            restStop={ABSENT}
            names={[worker.name]}
          />
        </g>
      ))}
      <OnArrival actor={VISITOR} stop={READ_STOP}>
        <ReadSweep {...layout.read} />
      </OnArrival>
      <OnArrival actor={VISITOR} stop={WORK_STOP}>
        <Flash {...workBoxes.payments} />
      </OnArrival>
      <OnArrival actor={VISITOR} stop={WRITE_STOP}>
        <WriteMark
          {...layout.plans.box}
          check={{ x: layout.plans.box.x + layout.plans.box.width - 16, y: layout.plans.box.y + 16 }}
        />
      </OnArrival>
      <Actor id={VISITOR} route={visitorRoute(layout)} stepStops={stopsOf({})} names={VISITOR_NAMES} />
    </>
  );
};

export const ProjectGrows = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
