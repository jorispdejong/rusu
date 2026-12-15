import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { FileCard } from '@/figure/drawings/file-card';
import { Flow, Track, flowPath } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { Place } from '@/figure/drawings/place';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { OWNER_COLOUR } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { type ExamplePlanId, ExampleWork, examplePlan } from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { blockBox, capsuleBox, cardBox, chipBox, standBy } from '@/visual/pages/how-rusu-works/parts';

import { SCENES, type Scene } from './scene';

const LABEL =
  'Everything goes through the instructions. A project holds its own code, website/ with sign-in and account and payments/ with refunds. Inside the project stands the folder _rusu/, which holds the instructions and the plan folders. AGENTS.md, the front door, stands in the project outside _rusu/. Agent a7f2 arrives knowing nothing and reads the front door. The door sends it into _rusu/, to recursive planning in the Rusu engine, to PROJECT.md and to USER.md. Recursive planning stands in the engine with self-maintenance. From PROJECT.md the agent learns what the project is, and may go on to a convention, by a dotted way. From recursive planning it goes to the plan folders, and from the plan folders to the code of the project. From USER.md it learns what holds for its own user only. No line runs from PROJECT.md or USER.md to the code. Agent after agent takes the same way in.';

const SUMMARY =
  'an agent enters by AGENTS.md, reads recursive planning, PROJECT.md and USER.md inside _rusu/, and reaches the code through the plan folders';

const STEPS: FigureStep[] = [
  { text: 'a project with its code, and _rusu/ inside it, holding the plan folders' },
  { agent: 'a7f2', text: 'arrives knowing nothing and reads the front door, AGENTS.md, outside _rusu/' },
  { agent: 'a7f2', text: 'is sent into _rusu/, to recursive planning in the Rusu engine' },
  { agent: 'a7f2', text: 'and to PROJECT.md, where it learns what the project is' },
  { text: 'from PROJECT.md a way leads on to the conventions, taken only when one applies' },
  { agent: 'a7f2', text: 'and to USER.md, where it learns what holds for its own user only' },
  { agent: 'a7f2', text: 'goes from recursive planning to the plan folders' },
  { agent: 'a7f2', text: 'goes from the plan folders to the code of the project' },
];

const PROJECT_STEP = 1;
const DOOR_STEP = 2;
const ENGINE_STEP = 3;
const OURS_STEP = 4;
const CONVENTIONS_STEP = 5;
const USER_STEP = 6;
const PLANS_STEP = 7;
const WORK_STEP = 8;

const READER = 'reader';
const READER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05', '5d10'];

const AT_DOOR = 0;
const AT_PLANNING = 1;
const AT_OURS = 2;
const AT_USER = 3;
const AT_PLANS = 4;
const AT_WORK = 5;

const READER_STOPS = [ABSENT, AT_DOOR, AT_PLANNING, AT_OURS, AT_OURS, AT_USER, AT_PLANS, AT_WORK];

const DOOR_NAME = 'AGENTS.md';
const TREE: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

const WORK_CORNER = 18;
const OUTLINE_CORNER = 14;
const CARD_CORNER = 13;
const BLOCK_CORNER = 10;
const CHIP_CORNER = 9;

const readerRoute = (scene: Scene): Route => ({
  from: scene.reader.from,
  legs: [
    scene.reader.door,
    scene.reader.planning,
    scene.reader.ours,
    scene.reader.user,
    { to: standBy(capsuleBox(examplePlan('root', scene.plans.tree))), tag: 'right' },
    { to: standBy(chipBox(scene.work.chips.refunds, 'refunds')), tag: 'right' },
  ],
  exit: scene.reader.exit,
});

const drawingOf = (scene: Scene) => {
  const { door, engine, ours, yours, flows, work, plans } = scene;

  return (
    <>
      {scene.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Place {...scene.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <Part steps={[PROJECT_STEP]}>
        <rect {...work.box} rx={WORK_CORNER} className='fill-surface' />
        <rect
          {...work.box}
          rx={WORK_CORNER}
          fill={OWNER_COLOUR.project}
          fillOpacity='0.05'
          stroke={OWNER_COLOUR.project}
          strokeOpacity='0.4'
          strokeWidth='1.2'
        />
      </Part>
      <ExampleWork layout={work} groupSteps={[PROJECT_STEP]} leafSteps={[PROJECT_STEP]} delay={200} />
      <FolderCard {...scene.folder} name='_rusu/' delay={200} steps={[PROJECT_STEP]}>
        <OwnerOutline {...plans.outline} owner='plans' label='plan folders' delay={300} steps={[PROJECT_STEP]} />
        <PlanTree plans={TREE.map(id => examplePlan(id, plans.tree))} delay={500} steps={[PROJECT_STEP]} />
        <Added step={ENGINE_STEP} box={engine.outline} corner={OUTLINE_CORNER}>
          <OwnerOutline {...engine.outline} owner='engine' label='Rusu engine' steps={[ENGINE_STEP]} />
          <Block
            {...engine.planning}
            name='recursive planning'
            nameKind='thing'
            owner='engine'
            delay={150}
            steps={[ENGINE_STEP]}
          />
          <Block
            {...engine.upkeep}
            name='self-maintenance'
            nameKind='thing'
            owner='engine'
            delay={300}
            steps={[ENGINE_STEP]}
          />
        </Added>
        <Added step={OURS_STEP} box={ours.outline} corner={OUTLINE_CORNER}>
          <OwnerOutline {...ours.outline} owner='project' label='project' steps={[OURS_STEP]} />
          <Block {...ours.project} name='PROJECT.md' owner='project' delay={150} steps={[OURS_STEP]} />
        </Added>
        <Added step={USER_STEP} box={yours.outline} corner={OUTLINE_CORNER}>
          <OwnerOutline {...yours.outline} owner='user' label='user' steps={[USER_STEP]} />
          <Block {...yours.user} name='USER.md' owner='user' delay={150} steps={[USER_STEP]} />
        </Added>
        <Track
          d={flowPath(ours.way.from, ours.way.to, ours.way.via)}
          owner='project'
          comets={1}
          isDashed
          steps={[CONVENTIONS_STEP]}
        />
        <Added step={CONVENTIONS_STEP} box={blockBox(ours.conventions)} corner={BLOCK_CORNER}>
          <Block {...ours.conventions} name='conventions' nameKind='thing' owner='project' steps={[CONVENTIONS_STEP]} />
        </Added>
      </FolderCard>
      <Added step={DOOR_STEP} box={door.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...door.outline} owner='engine' label='front door' steps={[DOOR_STEP]} />
        <FileCard {...door.card} name={DOOR_NAME} owner='engine' delay={150} steps={[DOOR_STEP]} />
      </Added>
      <Flow {...flows.doorToPlanning} owner='engine' delay={500} steps={[ENGINE_STEP]} />
      <Flow {...flows.doorToOurs} owner='project' delay={500} steps={[OURS_STEP]} />
      <Flow {...flows.doorToUser} owner='user' delay={500} steps={[USER_STEP]} />
      <Flow {...flows.planningToPlans} owner='engine' delay={200} steps={[PLANS_STEP]} />
      <Flow {...flows.plansToWork} owner='project' delay={200} steps={[WORK_STEP]} />
      <OnArrival actor={READER} stop={AT_DOOR}>
        <ReadSweep {...cardBox(door.card, DOOR_NAME)} corner={CARD_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_PLANNING}>
        <ReadSweep {...blockBox(engine.planning)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_OURS}>
        <ReadSweep {...blockBox(ours.project)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_USER}>
        <ReadSweep {...blockBox(yours.user)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_PLANS}>
        <ReadSweep {...plans.outline} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_WORK}>
        <Flash {...chipBox(work.chips.refunds, 'refunds')} corner={CHIP_CORNER} />
      </OnArrival>
      <Actor id={READER} route={readerRoute(scene)} stepStops={READER_STOPS} names={READER_NAMES} />
    </>
  );
};

export const EverythingGoesThrough = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: SCENES.wide.width, height: SCENES.wide.height, drawing: drawingOf(SCENES.wide) }}
    tall={{ width: SCENES.tall.width, height: SCENES.tall.height, drawing: drawingOf(SCENES.tall) }}
    isNarrated={false}
  />
);
