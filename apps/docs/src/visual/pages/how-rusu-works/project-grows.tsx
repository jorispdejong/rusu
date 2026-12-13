import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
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
import { monoWidth } from '@/figure/text-width';

import { Added } from './added';
import { BLOCK_HEIGHT, Block } from './block';
import { KeptMark } from './kept-mark';
import { OwnerOutline } from './owner-outline';
import { CHIP_HEIGHT, WorkChip, WorkGroup, chipWidth } from './work-group';

const LABEL =
  'A project that grows. It starts as a new, empty project, with an empty box for its own work. Rusu is added: the _rusu folder appears inside it, with AGENTS.md below it as the door. Inside the folder the instructions stand as flat building blocks, each inside a dotted line that says whose it is. The block of Rusu, the manuals of the engine, is at the bottom. PROJECT.md, the first block of this project, stands on top of it. Above that is room for the blocks of the user, still empty. Beside them, inside a dotted line of their own, stand the plan folders, one root plan with nothing under it. Then agents come in one after another. Each arrives knowing nothing, enters through AGENTS.md and reads the folder. One adds a website with sign-in in it, and their plans join the tree, one inside the other. The next adds payments, with its plan and a testing block for the project. The next adds an account page to the website, and design.md to the user instructions, which requires paper.design, a tool outside the project. The next adds refunds inside payments, and an issues block for the project that uses linear.app. Beside it all stands self-maintenance, with its manual SELF_MAINTENANCE.md. It keeps the instructions true, and leaves the plan folders alone. While the next agent works on payments, an instruction block falls behind and is marked out of date. A subagent leaves the self-maintenance box with the manual, goes into _rusu, and brings the block back to true, and its mark turns to a check. It goes home, reads the manual again, and does the same for other blocks in turn, again and again as the project grows.';

const SUMMARY = 'a project grows as agents work in it, and _rusu/ grows with it and stays true';

const STEPS: FigureStep[] = [
  { text: 'a new project, still empty' },
  { text: 'Rusu is added: _rusu/, with AGENTS.md as the door' },
  { text: 'the bottom block is Rusu: its manuals, the same in every project' },
  { text: 'PROJECT.md stands on top: the first block of this project' },
  { text: 'above it, room for the blocks of the user, still empty' },
  { text: 'the plan folders: one root plan, with nothing under it yet' },
  { agent: 'a7f2', text: 'arrived knowing nothing, entered by AGENTS.md, read _rusu/' },
  { agent: 'a7f2', text: 'added a website with sign-in, and their plans joined the tree' },
  { agent: '3c9e', text: 'added payments, with its plan and a testing block' },
  { agent: 'e41b', text: 'added an account page, and design.md for the user, which requires paper.design' },
  { agent: '9b05', text: 'added refunds inside payments, and an issues block that uses linear.app' },
  { agent: '5d10', text: 'works on payments while a subagent brings what fell behind back to true' },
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

const stopsOf = (atSteps: Record<number, number>): number[] => STEPS.map((_, index) => atSteps[index + 1] ?? ABSENT);

type Worker = { id: string; name: string; stops: number[]; spot: 'signIn' | 'payments' | 'design' | 'refunds' };

const WORKERS: Worker[] = [
  { id: 'first', name: 'a7f2', stops: stopsOf({ [READ_STEP]: READ_STOP, [SIGN_IN_STEP]: WORK_STOP }), spot: 'signIn' },
  { id: 'second', name: '3c9e', stops: stopsOf({ [PAYMENTS_STEP]: WORK_STOP }), spot: 'payments' },
  { id: 'third', name: 'e41b', stops: stopsOf({ [DESIGN_STEP]: WORK_STOP }), spot: 'design' },
  { id: 'fourth', name: '9b05', stops: stopsOf({ [REFUNDS_STEP]: WORK_STOP }), spot: 'refunds' },
  { id: 'fifth', name: '5d10', stops: stopsOf({ [UPKEEP_STEP]: WORK_STOP }), spot: 'payments' },
];

const KEEPER = 'keeper';

const KEEPER_NAMES = ['8c21', '4fa0', 'e7b3'];

const VISITOR = 'visitor';

const VISITOR_NAMES = ['c2d7', '51fa', '0e8c', 'd36a', '7a31', 'b4e9'];

const CARD_HEIGHT = 44;
const CAPSULE_HEIGHT = 30;
const CAPSULE_NAME = 14;
const CAPSULE_ROOM = 30;

type Box = { x: number; y: number; width: number; height: number };

type Row = { x: number; y: number; width: number };

type Bend = { from: Point; to: Point; via: Point };

type KeptPart = 'design' | 'testing' | 'issues' | 'project';

type Layout = {
  width: number;
  height: number;
  project: Box;
  agents: Point;
  work: { box: Box; website: Box; payments: Box; signIn: Point; account: Point; refunds: Point };
  folder: Box;
  engine: { outline: Box; manuals: Row };
  ours: { outline: Box; project: Row; testing: Row; issues: Row };
  user: { outline: Box; design: Row };
  plans: { outline: Box };
  tree: { root: Point; website: Point; signIn: Point; account: Point; payments: Point; refunds: Point };
  outside: Box;
  paper: { at: Point; flow: Bend };
  linear: { at: Point; flow: Bend };
  upkeep: { box: Box; manual: Point; home: Point; kept: KeptPart[] };
  read: Box;
  door: Point;
  readAt: Point;
  entry: { from: Point; via: Point; readVia: Point };
  spots: Record<Worker['spot'], Point>;
  visitor: { exit: Point };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 500,
  project: { x: 14, y: 14, width: 660, height: 470 },
  agents: { x: 34, y: 424 },
  work: {
    box: { x: 126, y: 22, width: 528, height: 64 },
    website: { x: 140, y: 32, width: 258, height: 44 },
    payments: { x: 410, y: 32, width: 179, height: 44 },
    signIn: { x: 222, y: 39 },
    account: { x: 309, y: 39 },
    refunds: { x: 500, y: 39 },
  },
  folder: { x: 34, y: 106, width: 620, height: 306 },
  user: { outline: { x: 362, y: 156, width: 278, height: 56 }, design: { x: 370, y: 166, width: 128 } },
  ours: {
    outline: { x: 362, y: 226, width: 278, height: 100 },
    testing: { x: 370, y: 236, width: 128 },
    issues: { x: 504, y: 236, width: 128 },
    project: { x: 370, y: 280, width: 262 },
  },
  engine: { outline: { x: 362, y: 340, width: 278, height: 56 }, manuals: { x: 370, y: 350, width: 262 } },
  plans: { outline: { x: 48, y: 156, width: 300, height: 240 } },
  tree: {
    root: { x: 198, y: 176 },
    website: { x: 148, y: 240 },
    payments: { x: 292, y: 240 },
    signIn: { x: 100, y: 306 },
    account: { x: 196, y: 306 },
    refunds: { x: 292, y: 306 },
  },
  outside: { x: 690, y: 14, width: 236, height: 256 },
  paper: {
    at: { x: 708, y: 74 },
    flow: { from: { x: 498, y: 184 }, to: { x: 708, y: 96 }, via: { x: 620, y: 112 } },
  },
  linear: {
    at: { x: 708, y: 144 },
    flow: { from: { x: 632, y: 254 }, to: { x: 708, y: 166 }, via: { x: 676, y: 244 } },
  },
  upkeep: {
    box: { x: 690, y: 290, width: 236, height: 194 },
    manual: { x: 704, y: 344 },
    home: { x: 808, y: 434 },
    kept: ['project', 'design', 'issues'],
  },
  read: { x: 40, y: 148, width: 604, height: 256 },
  door: { x: 180, y: 446 },
  readAt: { x: 355, y: 132 },
  entry: { from: { x: -40, y: 540 }, via: { x: 80, y: 520 }, readVia: { x: 355, y: 420 } },
  spots: {
    signIn: { x: 261, y: 92 },
    payments: { x: 450, y: 92 },
    design: { x: 516, y: 184 },
    refunds: { x: 540, y: 92 },
  },
  visitor: { exit: { x: 420, y: -40 } },
  pools: [
    { at: { x: 330, y: 260 }, r: 280, colour: 'mint' },
    { at: { x: 808, y: 120 }, r: 150, colour: 'cyan' },
    { at: { x: 808, y: 370 }, r: 150, colour: 'blue' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 1070,
  project: { x: 6, y: 6, width: 348, height: 782 },
  agents: { x: 16, y: 728 },
  work: {
    box: { x: 16, y: 54, width: 328, height: 140 },
    website: { x: 26, y: 70, width: 308, height: 44 },
    payments: { x: 26, y: 126, width: 308, height: 44 },
    signIn: { x: 118, y: 77 },
    account: { x: 205, y: 77 },
    refunds: { x: 118, y: 133 },
  },
  folder: { x: 16, y: 210, width: 328, height: 506 },
  user: { outline: { x: 28, y: 260, width: 304, height: 56 }, design: { x: 36, y: 270, width: 144 } },
  ours: {
    outline: { x: 28, y: 330, width: 304, height: 100 },
    issues: { x: 36, y: 340, width: 140 },
    testing: { x: 184, y: 340, width: 140 },
    project: { x: 36, y: 384, width: 288 },
  },
  engine: { outline: { x: 28, y: 444, width: 304, height: 56 }, manuals: { x: 36, y: 454, width: 288 } },
  plans: { outline: { x: 28, y: 516, width: 304, height: 184 } },
  tree: {
    root: { x: 180, y: 530 },
    website: { x: 130, y: 588 },
    payments: { x: 274, y: 588 },
    signIn: { x: 82, y: 650 },
    account: { x: 178, y: 650 },
    refunds: { x: 274, y: 650 },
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
    box: { x: 6, y: 930, width: 348, height: 130 },
    manual: { x: 24, y: 984 },
    home: { x: 290, y: 1006 },
    kept: ['testing', 'design', 'project'],
  },
  read: { x: 20, y: 250, width: 320, height: 456 },
  door: { x: 170, y: 750 },
  readAt: { x: 300, y: 238 },
  entry: { from: { x: -40, y: 860 }, via: { x: 40, y: 820 }, readVia: { x: 346, y: 500 } },
  spots: {
    signIn: { x: 310, y: 92 },
    payments: { x: 310, y: 148 },
    design: { x: 200, y: 288 },
    refunds: { x: 310, y: 148 },
  },
  visitor: { exit: { x: 420, y: 60 } },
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
  ...routeTo(layout, layout.spots.payments),
  exit: layout.visitor.exit,
});

const KEEP_GAP = 14;

const keptBoxOf = (layout: Layout, part: KeptPart): Box => {
  if (part === 'design') return blockBox(layout.user.design);
  if (part === 'testing') return blockBox(layout.ours.testing);
  if (part === 'issues') return blockBox(layout.ours.issues);
  return blockBox(layout.ours.project);
};

const standBy = (box: Box): Point => ({ x: box.x + box.width + KEEP_GAP, y: box.y + box.height / 2 });

const keeperRoute = (layout: Layout): Route => ({
  from: layout.upkeep.home,
  legs: layout.upkeep.kept.flatMap(part => [
    { to: standBy(keptBoxOf(layout, part)), tag: 'right' as const },
    { to: layout.upkeep.home },
  ]),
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
  const website = plan('website', 'website', 'root');
  const payments = plan('payments', 'payments', 'root');
  return [
    { steps: [PLANS_STEP], plans: [root] },
    { steps: [SIGN_IN_STEP], plans: [root, website, plan('signIn', 'sign-in', 'website')] },
    { steps: [PAYMENTS_STEP], plans: [root, payments] },
    { steps: [DESIGN_STEP], plans: [website, plan('account', 'account', 'website')] },
    { steps: [REFUNDS_STEP], plans: [payments, plan('refunds', 'refunds', 'payments')] },
  ];
};

const cardBox = (at: Point, name: string): Box => ({ ...at, width: fileWidth(name), height: CARD_HEIGHT });

const chipBox = (at: Point, name: string): Box => ({ ...at, width: chipWidth(name), height: CHIP_HEIGHT });

const blockBox = (row: Row): Box => ({ ...row, height: BLOCK_HEIGHT });

const capsuleBox = (plan: Plan): Box => {
  const width = Math.round(monoWidth(plan.label, CAPSULE_NAME) + CAPSULE_ROOM);
  return { x: plan.x - width / 2, y: plan.y, width, height: CAPSULE_HEIGHT };
};

const drawingOf = (layout: Layout) => {
  const { ours, user, engine, upkeep, work } = layout;
  const workBoxes: Record<Worker['spot'], Box> = {
    signIn: chipBox(work.signIn, 'sign-in'),
    payments: work.payments,
    design: blockBox(user.design),
    refunds: chipBox(work.refunds, 'refunds'),
  };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <Part steps={[PROJECT_STEP]}>
        <rect {...work.box} rx='18' className='fill-surface' />
        <rect
          {...work.box}
          rx='18'
          fill={OWNER_COLOUR.project}
          fillOpacity='0.05'
          stroke={OWNER_COLOUR.project}
          strokeOpacity='0.4'
          strokeWidth='1.2'
        />
      </Part>
      <Added step={SIGN_IN_STEP} box={work.website} corner={12}>
        <WorkGroup {...work.website} name='website' delay={200} steps={[SIGN_IN_STEP]} />
      </Added>
      <Added step={PAYMENTS_STEP} box={work.payments} corner={12}>
        <WorkGroup {...work.payments} name='payments' delay={200} steps={[PAYMENTS_STEP]} />
      </Added>
      <WorkChip {...work.signIn} name='sign-in' delay={350} steps={[SIGN_IN_STEP]} />
      <Added step={DESIGN_STEP} box={chipBox(work.account, 'account')} corner={9}>
        <WorkChip {...work.account} name='account' delay={250} steps={[DESIGN_STEP]} />
      </Added>
      <Added step={REFUNDS_STEP} box={workBoxes.refunds} corner={9}>
        <WorkChip {...work.refunds} name='refunds' delay={250} steps={[REFUNDS_STEP]} />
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
        <FileCard {...upkeep.manual} name='SELF_MAINTENANCE.md' owner='engine' delay={300} />
        <circle
          cx={upkeep.home.x}
          cy={upkeep.home.y}
          r='13'
          fill='none'
          strokeWidth='1.4'
          strokeDasharray='3 4'
          className='stroke-coral/50'
        />
        {upkeep.kept.map((part, index) => {
          const box = keptBoxOf(layout, part);
          const stop = index * 2;
          return (
            <KeptMark
              key={part}
              actor={KEEPER}
              stop={stop}
              behindAt={stop === 0 ? upkeep.kept.length * 2 - 1 : stop - 1}
              isLapStart={stop === 0}
              box={box}
              corner={10}
              mark={{ x: box.x + box.width - 2, y: box.y + 2 }}
            />
          );
        })}
      </Part>
      {upkeep.kept.map((_, index) => (
        <OnArrival key={index} actor={KEEPER} stop={index * 2 + 1}>
          <ReadSweep {...cardBox(upkeep.manual, 'SELF_MAINTENANCE.md')} />
        </OnArrival>
      ))}
      <Actor
        id={KEEPER}
        route={keeperRoute(layout)}
        stepStops={stopsOf({ [UPKEEP_STEP]: 0 })}
        names={KEEPER_NAMES}
        size='subagent'
      />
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
    isNarrated={false}
  />
);
