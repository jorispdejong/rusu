import { Actor } from '@/figure/actor';
import { Agent } from '@/figure/agent';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { OWNER_COLOUR } from '@/figure/owner';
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
import { BLOCK_HEIGHT, Block } from './block';
import { OwnerOutline } from './owner-outline';

const LABEL =
  'A project that grows. It starts as a new, empty project, with a box for its own work that holds nothing yet. Rusu is added: the _rusu folder appears inside it, with AGENTS.md below it as the door. Inside the folder the instructions stand as flat building blocks, each inside a dotted line that says whose it is. The block of Rusu, the manuals of the engine, is at the bottom. PROJECT.md, the first block of this project, stands on top of it. Above that is room for the blocks of the user, still empty. Beside them, inside a dotted line of their own, stand the plan folders, one root plan with nothing under it. Then agents come in one after another. Each arrives knowing nothing, enters through AGENTS.md and reads the folder. One adds sign-in to the own work of the project, and its plan joins the tree. The next adds payments, with its plan and a testing block for the project. The next adds design.md to the user instructions, and it requires paper.design, a tool outside the project. The next adds refunds and an issues block for the project that uses linear.app. Beside it all stands self-maintenance: an agent at work hands the upkeep of _rusu to a subagent, which keeps the folder true while the project grows.';

const SUMMARY = 'a project grows as agents work in it, and _rusu/ grows with it and stays true';

const STEPS: FigureStep[] = [
  { text: 'a new project, still empty' },
  { text: 'Rusu is added: _rusu/, with AGENTS.md as the door' },
  { text: 'the bottom block is Rusu: its manuals, the same in every project' },
  { text: 'PROJECT.md stands on top: the first block of this project' },
  { text: 'above it, room for the blocks of the user, still empty' },
  { text: 'the plan folders: one root plan, with nothing under it yet' },
  { agent: 'a7f2', text: 'arrived knowing nothing, entered by AGENTS.md, read _rusu/' },
  { agent: 'a7f2', text: 'added sign-in, and its plan joined the tree' },
  { agent: '3c9e', text: 'added payments, with its plan and a testing block' },
  { agent: 'e41b', text: 'added design.md for the user; it requires paper.design' },
  { agent: '9b05', text: 'added refunds, and an issues block that uses linear.app' },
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

type Bend = { from: Point; to: Point; via: Point };

type Layout = {
  width: number;
  height: number;
  project: Box;
  agents: Point;
  rest: { box: Box; caps: Array<Point & { text: string }>; empty: Point };
  cards: { signIn: Point; payments: Point; refunds: Point };
  folder: Box;
  engine: { outline: Box; manuals: Row };
  ours: { outline: Box; project: Row; testing: Row; issues: Row };
  user: { outline: Box; design: Row };
  plans: { outline: Box; box: Box };
  tree: { root: Point; signIn: Point; payments: Point; refunds: Point };
  outside: Box;
  paper: { at: Point; flow: Bend };
  linear: { at: Point; flow: Bend };
  upkeep: {
    box: Box;
    note: Point;
    worker: Point;
    workerNote: Point;
    helper: Point;
    helperNote: Point;
    flow: Bend | null;
  };
  read: Box;
  door: Point;
  readAt: Point;
  entry: { from: Point; via: Point; readVia: Point };
  spots: Record<Worker['spot'], Point>;
  visitor: { write: Point; exit: Point };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 500,
  project: { x: 14, y: 14, width: 660, height: 470 },
  agents: { x: 34, y: 424 },
  rest: {
    box: { x: 126, y: 22, width: 528, height: 64 },
    caps: [
      { x: 142, y: 50, text: 'the project’s' },
      { x: 142, y: 68, text: 'own work' },
    ],
    empty: { x: 290, y: 59 },
  },
  cards: { signIn: { x: 290, y: 32 }, payments: { x: 405, y: 32 }, refunds: { x: 529, y: 32 } },
  folder: { x: 34, y: 106, width: 620, height: 306 },
  user: { outline: { x: 298, y: 156, width: 340, height: 56 }, design: { x: 306, y: 166, width: 158 } },
  ours: {
    outline: { x: 298, y: 226, width: 340, height: 100 },
    testing: { x: 306, y: 236, width: 158 },
    issues: { x: 472, y: 236, width: 158 },
    project: { x: 306, y: 280, width: 324 },
  },
  engine: { outline: { x: 298, y: 340, width: 340, height: 56 }, manuals: { x: 306, y: 350, width: 324 } },
  plans: {
    outline: { x: 48, y: 156, width: 236, height: 240 },
    box: { x: 50, y: 164, width: 232, height: 224 },
  },
  tree: {
    root: { x: 166, y: 178 },
    signIn: { x: 106, y: 244 },
    payments: { x: 226, y: 244 },
    refunds: { x: 226, y: 310 },
  },
  outside: { x: 690, y: 14, width: 236, height: 214 },
  paper: {
    at: { x: 708, y: 74 },
    flow: { from: { x: 464, y: 184 }, to: { x: 708, y: 96 }, via: { x: 600, y: 112 } },
  },
  linear: {
    at: { x: 708, y: 144 },
    flow: { from: { x: 630, y: 254 }, to: { x: 708, y: 166 }, via: { x: 676, y: 244 } },
  },
  upkeep: {
    box: { x: 690, y: 244, width: 236, height: 240 },
    note: { x: 712, y: 300 },
    worker: { x: 732, y: 346 },
    workerNote: { x: 758, y: 351 },
    helper: { x: 732, y: 424 },
    helperNote: { x: 752, y: 429 },
    flow: { from: { x: 690, y: 450 }, to: { x: 654, y: 390 }, via: { x: 672, y: 450 } },
  },
  read: { x: 40, y: 148, width: 604, height: 256 },
  door: { x: 180, y: 446 },
  readAt: { x: 291, y: 132 },
  entry: { from: { x: -40, y: 540 }, via: { x: 80, y: 520 }, readVia: { x: 291, y: 420 } },
  spots: {
    signIn: { x: 343, y: 94 },
    payments: { x: 463, y: 94 },
    design: { x: 482, y: 184 },
    refunds: { x: 582, y: 94 },
  },
  visitor: { write: { x: 291, y: 300 }, exit: { x: -40, y: 300 } },
  pools: [
    { at: { x: 330, y: 260 }, r: 280, colour: 'mint' },
    { at: { x: 808, y: 120 }, r: 150, colour: 'cyan' },
    { at: { x: 808, y: 370 }, r: 150, colour: 'blue' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 1110,
  project: { x: 6, y: 6, width: 348, height: 782 },
  agents: { x: 16, y: 728 },
  rest: {
    box: { x: 16, y: 54, width: 328, height: 140 },
    caps: [{ x: 30, y: 80, text: 'the project’s own work' }],
    empty: { x: 30, y: 118 },
  },
  cards: { signIn: { x: 30, y: 92 }, payments: { x: 145, y: 92 }, refunds: { x: 145, y: 142 } },
  folder: { x: 16, y: 210, width: 328, height: 506 },
  user: { outline: { x: 28, y: 260, width: 304, height: 56 }, design: { x: 36, y: 270, width: 144 } },
  ours: {
    outline: { x: 28, y: 330, width: 304, height: 100 },
    issues: { x: 36, y: 340, width: 140 },
    testing: { x: 184, y: 340, width: 140 },
    project: { x: 36, y: 384, width: 288 },
  },
  engine: { outline: { x: 28, y: 444, width: 304, height: 56 }, manuals: { x: 36, y: 454, width: 288 } },
  plans: {
    outline: { x: 28, y: 516, width: 304, height: 184 },
    box: { x: 30, y: 524, width: 300, height: 170 },
  },
  tree: {
    root: { x: 180, y: 534 },
    signIn: { x: 110, y: 594 },
    payments: { x: 250, y: 594 },
    refunds: { x: 250, y: 654 },
  },
  outside: { x: 6, y: 804, width: 348, height: 110 },
  paper: {
    at: { x: 176, y: 852 },
    flow: { from: { x: 180, y: 288 }, to: { x: 326, y: 874 }, via: { x: 440, y: 300 } },
  },
  linear: {
    at: { x: 26, y: 852 },
    flow: { from: { x: 36, y: 358 }, to: { x: 26, y: 874 }, via: { x: -20, y: 620 } },
  },
  upkeep: {
    box: { x: 6, y: 930, width: 348, height: 170 },
    note: { x: 30, y: 988 },
    worker: { x: 48, y: 1022 },
    workerNote: { x: 74, y: 1027 },
    helper: { x: 48, y: 1068 },
    helperNote: { x: 68, y: 1073 },
    flow: null,
  },
  read: { x: 20, y: 250, width: 320, height: 456 },
  door: { x: 170, y: 750 },
  readAt: { x: 300, y: 238 },
  entry: { from: { x: -40, y: 860 }, via: { x: 40, y: 820 }, readVia: { x: 346, y: 500 } },
  spots: {
    signIn: { x: 83, y: 150 },
    payments: { x: 290, y: 114 },
    design: { x: 200, y: 288 },
    refunds: { x: 290, y: 164 },
  },
  visitor: { write: { x: 300, y: 600 }, exit: { x: 420, y: 640 } },
  pools: [
    { at: { x: 180, y: 450 }, r: 300, colour: 'mint' },
    { at: { x: 180, y: 860 }, r: 160, colour: 'cyan' },
    { at: { x: 180, y: 1015 }, r: 160, colour: 'blue' },
  ],
};

const routeTo = (layout: Layout, work: Point, tail: Route['legs'] = []): Route => ({
  from: layout.entry.from,
  legs: [
    { to: layout.door, via: layout.entry.via, tag: 'right' },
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

const cardBox = (at: Point, name: string): Box => ({ ...at, width: fileWidth(name), height: CARD_HEIGHT });

const blockBox = (row: Row): Box => ({ ...row, height: BLOCK_HEIGHT });

const capsuleBox = (plan: Plan): Box => {
  const width = Math.round(monoWidth(plan.label, CAPSULE_NAME) + CAPSULE_ROOM);
  return { x: plan.x - width / 2, y: plan.y, width, height: CAPSULE_HEIGHT };
};

const drawingOf = (layout: Layout) => {
  const { ours, user, engine, upkeep } = layout;
  const workBoxes: Record<Worker['spot'], Box> = {
    signIn: cardBox(layout.cards.signIn, 'sign-in'),
    payments: cardBox(layout.cards.payments, 'payments'),
    design: blockBox(user.design),
    refunds: cardBox(layout.cards.refunds, 'refunds'),
  };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <Part steps={[PROJECT_STEP]}>
        <rect {...layout.rest.box} rx='18' className='fill-surface' />
        <rect
          {...layout.rest.box}
          rx='18'
          fill={OWNER_COLOUR.project}
          fillOpacity='0.07'
          stroke={OWNER_COLOUR.project}
          strokeOpacity='0.45'
          strokeWidth='1.2'
        />
        {layout.rest.caps.map(line => (
          <FigureText key={line.text} x={line.x} y={line.y} kind='caps' delay={200}>
            {line.text}
          </FigureText>
        ))}
      </Part>
      <Part steps={[PROJECT_STEP]} until={SIGN_IN_STEP}>
        <FigureText x={layout.rest.empty.x} y={layout.rest.empty.y} kind='note' delay={300}>
          nothing yet
        </FigureText>
      </Part>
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
        <OwnerOutline {...engine.outline} owner='engine' label='Rusu' delay={200} steps={[ENGINE_STEP]} />
        <Block
          {...engine.manuals}
          name='the manuals of Rusu'
          nameKind='thing'
          owner='engine'
          delay={350}
          steps={[ENGINE_STEP]}
        />
        <OwnerOutline {...ours.outline} owner='project' label='project' delay={200} steps={[INSTRUCTIONS_STEP]} />
        <Block {...ours.project} name='PROJECT.md' owner='project' delay={350} steps={[INSTRUCTIONS_STEP]} />
        <Added step={PAYMENTS_STEP} box={blockBox(ours.testing)} corner={12}>
          <Block {...ours.testing} name='testing.md' owner='project' delay={300} steps={[PAYMENTS_STEP]} />
        </Added>
        <Added step={REFUNDS_STEP} box={blockBox(ours.issues)} corner={12}>
          <Block {...ours.issues} name='issues.md' owner='project' delay={300} steps={[REFUNDS_STEP]} />
        </Added>
        <OwnerOutline {...user.outline} owner='user' label='user' delay={200} steps={[USER_STEP]} />
        <Added step={DESIGN_STEP} box={blockBox(user.design)} corner={12}>
          <Block {...user.design} name='design.md' owner='user' delay={300} steps={[DESIGN_STEP]} />
        </Added>
        <OwnerOutline {...layout.plans.outline} owner='plans' label='plan folders' delay={200} steps={[PLANS_STEP]} />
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
        <Flow {...layout.paper.flow} owner='user' delay={600} />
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
