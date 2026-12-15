import { Rewrite } from '@/figure/acts/rewrite';
import { TypedLine } from '@/figure/acts/typed-line';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { type PlanState, PlanTree } from '@/figure/drawings/plan-tree';
import { Sheet } from '@/figure/drawings/sheet';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { monoWidth, textWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { EXAMPLE_GROUPS, EXAMPLE_LEAVES, type ExamplePlanId } from '@/visual/pages/how-rusu-works/example';
import { type Box, chipBox } from '@/visual/pages/how-rusu-works/parts';
import { CHIP_HEIGHT, CHIP_TEXT_SIZE, WorkChip, WorkGroup, chipWidth } from '@/visual/pages/how-rusu-works/work-group';

import { MARKED, type Scene, SceneBase, TREE_ORDER, capsuleOf, sceneOf, treeOf } from './scene';

const LABEL =
  'The life of a plan. It starts from the plan folders, a tree of plans beside the project, with payments/ open beside it, holding README.md, MEMORY.md and refunds.md. refunds.md goes through three states. Framed, it holds What and why, the problem that customers want their money back, its Approach reads TBD, and it has no steps yet. In progress, the Approach and the steps grow together: pay back to the card, then send a receipt, and refunds turns in progress in the tree. Finished, every step is done, and refunds turns done. A finished plan is its own documentation: if the code of refunds vanished from the project, an agent could write it again from the plan. Agent after agent reads refunds.md and writes refunds from it.';

const SUMMARY = 'a plan grows from a problem to a finished plan that the code can be written from';

const STEPS: FigureStep[] = [
  { text: 'framed: refunds.md holds the problem, its Approach reads TBD, and it has no steps' },
  { text: 'in progress: the Approach and the steps grow together' },
  { text: 'finished: every step is done' },
  { text: 'if the code of refunds vanished from the project' },
  { agent: 'a7f2', text: 'wrote the code of refunds again from its plan' },
];

const FRAMED_STEP = 1;
const FLIGHT_STEP = 2;
const FINISHED_STEP = 3;
const VANISHED_STEP = 4;
const WRITTEN_STEP = 5;

const ALL_STEPS = STEPS.map((_, index) => index + 1);
const FROM_FLIGHT = ALL_STEPS.filter(step => step >= FLIGHT_STEP);
const FROM_FINISHED = ALL_STEPS.filter(step => step >= FINISHED_STEP);

const AGENT = 'writer';

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const PLAN_STOP = 0;
const CODE_STOP = 1;

const STEP_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, CODE_STOP];

const FRAMED: Partial<Record<ExamplePlanId, PlanState>> = { ...MARKED, payments: 'open', refunds: 'open' };
const IN_FLIGHT: Partial<Record<ExamplePlanId, PlanState>> = { payments: 'started', refunds: 'started' };
const FINISHED: Partial<Record<ExamplePlanId, PlanState>> = { payments: 'done', refunds: 'done' };

const PROBLEM = 'customers want money back';
const SOLUTION = 'pay back to the card';
const FIRST_STEP = 'pay back';
const SECOND_STEP = 'send a receipt';

const SECTION_INSET = 26;
const LINE_INSET = 40;
const LINE_SIZE = 14;
const CHIP_NAME_INSET = 18;
const CHIP_STRIKE_DROP = 15.5;

const SECTIONS = {
  whatWhy: 78,
  problem: 101,
  approach: 130,
  solution: 153,
  steps: 182,
  emptyTop: 192,
  first: 207,
  second: 230,
};

const SHEET_HEIGHT = 246;
const EMPTY_HEIGHT = 46;

const STATES = [
  { name: 'framed', step: FRAMED_STEP, steps: [FRAMED_STEP], until: FLIGHT_STEP },
  { name: 'in progress', step: FLIGHT_STEP, steps: [FLIGHT_STEP], until: FINISHED_STEP },
  { name: 'finished', step: FINISHED_STEP, steps: FROM_FINISHED },
];

const STATE_BASELINE = 31;
const STATE_SIZE = 14;
const NOTE_GAP = 10;
const NOTE_DROP = 20;
const VANISHED = 'vanished';
const WRITTEN = 'written again from the plan';

type Layout = {
  width: number;
  height: number;
  scene: Scene;
  folder: Box;
  readme: Box;
  memory: Box;
  sheet: Box;
  rewrite: { from: Point; via: Point; to: Point };
  writtenNote: Point & { anchor: 'start' | 'end' };
  route: Route;
};

const rowAt = (x: number, y: number, width: number): Box => ({ x, y, width, height: ROW_HEIGHT });

const WIDE_SCENE = sceneOf('wide', { x: 14, y: 92 }, { x: 640, y: 104 });

const WIDE_CHIP = WIDE_SCENE.work.chips.refunds;

const WIDE: Layout = {
  width: 940,
  height: 380,
  scene: WIDE_SCENE,
  folder: { x: 350, y: 14, width: 276, height: 352 },
  readme: rowAt(364, 60, 120),
  memory: rowAt(492, 60, 120),
  sheet: { x: 364, y: 110, width: 248, height: SHEET_HEIGHT },
  rewrite: {
    from: { x: 612, y: 320 },
    via: { x: 740, y: 350 },
    to: { x: WIDE_CHIP.x + 40, y: WIDE_CHIP.y + CHIP_HEIGHT + 2 },
  },
  writtenNote: { x: 680, y: 354, anchor: 'start' },
  route: {
    from: { x: 636, y: -40 },
    legs: [
      { to: { x: 636, y: 233 }, via: { x: 644, y: 100 }, tag: 'above' },
      { to: { x: WIDE_CHIP.x + 92, y: WIDE_CHIP.y + 15 }, via: { x: 760, y: 300 }, tag: 'right' },
    ],
    exit: { x: 980, y: 330 },
  },
};

const TALL_SCENE = sceneOf('tall', { x: 6, y: 18 }, { x: 6, y: 632 });

const TALL_CHIP = TALL_SCENE.work.chips.refunds;

const TALL: Layout = {
  width: 360,
  height: 804,
  scene: TALL_SCENE,
  folder: { x: 6, y: 232, width: 348, height: 360 },
  readme: rowAt(22, 278, 154),
  memory: rowAt(184, 278, 154),
  sheet: { x: 22, y: 328, width: 316, height: SHEET_HEIGHT },
  rewrite: {
    from: { x: 300, y: 574 },
    via: { x: 280, y: 744 },
    to: { x: TALL_CHIP.x + 80, y: TALL_CHIP.y + 15 },
  },
  writtenNote: { x: 282, y: 617, anchor: 'end' },
  route: {
    from: { x: 400, y: 380 },
    legs: [
      { to: { x: 346, y: 451 }, via: { x: 380, y: 420 }, tag: 'above' },
      { to: { x: TALL_CHIP.x + 92, y: TALL_CHIP.y + 15 }, via: { x: 330, y: 724 }, tag: 'right' },
    ],
    exit: { x: 400, y: 844 },
  },
};

interface StepLineProps {
  x: number;
  y: number;
  marker: string;
  text: string;
}

const StepLine = ({ x, y, marker, text }: StepLineProps) => (
  <text x={x} y={y} className='fill-ink font-code font-medium' style={{ fontSize: LINE_SIZE }}>
    {marker} {text}
  </text>
);

interface PlanSectionsProps {
  sheet: Box;
}

const PlanSections = ({ sheet }: PlanSectionsProps) => {
  const left = sheet.x + SECTION_INSET;
  const right = sheet.x + sheet.width - SECTION_INSET;
  const line = sheet.x + LINE_INSET;
  const row = (key: keyof typeof SECTIONS) => sheet.y + SECTIONS[key];

  return (
    <>
      <FigureText x={left} y={row('whatWhy')}>
        What &amp; why
      </FigureText>
      <FigureText x={line} y={row('problem')} kind='note'>
        {PROBLEM}
      </FigureText>
      <FigureText x={left} y={row('approach')}>
        Approach
      </FigureText>
      <StepGate until={FLIGHT_STEP}>
        <text
          x={line}
          y={row('solution')}
          className='fill-ink/60 font-code font-medium'
          style={{ fontSize: LINE_SIZE }}
        >
          TBD
        </text>
      </StepGate>
      <Part steps={FROM_FLIGHT}>
        <Rewrite x={line} y={row('solution')} before='TBD' after={SOLUTION} look='text' delay={300} />
      </Part>
      <FigureText x={left} y={row('steps')}>
        Steps
      </FigureText>
      <Part steps={[FRAMED_STEP]} until={FLIGHT_STEP}>
        <rect
          x={left}
          y={row('emptyTop')}
          width={right - left}
          height={EMPTY_HEIGHT}
          rx='10'
          fill='none'
          strokeWidth='1.4'
          strokeDasharray='3 5'
          strokeLinecap='round'
          className='stroke-ink/25'
        />
      </Part>
      <Part steps={FROM_FLIGHT}>
        <TypedLine x={line} y={row('first')} text={`[x] ${FIRST_STEP}`} delay={1500} hasCaret={false} />
      </Part>
      <Part steps={[FLIGHT_STEP]} until={FINISHED_STEP}>
        <TypedLine x={line} y={row('second')} text={`[ ] ${SECOND_STEP}`} delay={1900} hasCaret={false} />
      </Part>
      <Part steps={FROM_FINISHED}>
        <Added step={FINISHED_STEP} box={{ x: line - 6, y: row('second') - 17, width: 150, height: 24 }} corner={8}>
          <StepLine x={line} y={row('second')} marker='[x]' text={SECOND_STEP} />
        </Added>
      </Part>
    </>
  );
};

interface StruckChipProps {
  at: Point;
  name: string;
}

const StruckChip = ({ at, name }: StruckChipProps) => (
  <g opacity='0.45'>
    <WorkChip {...at} name={name} />
    <line
      x1={at.x + CHIP_NAME_INSET - 2}
      x2={at.x + CHIP_NAME_INSET + monoWidth(name, CHIP_TEXT_SIZE) + 2}
      y1={at.y + CHIP_STRIKE_DROP}
      y2={at.y + CHIP_STRIKE_DROP}
      strokeWidth='1.5'
      className='stroke-ink'
    />
  </g>
);

interface ProjectWorkProps {
  scene: Scene;
}

const ProjectWork = ({ scene }: ProjectWorkProps) => {
  const refunds = scene.work.chips.refunds;

  return (
    <>
      {EXAMPLE_GROUPS.map((group, index) => (
        <WorkGroup key={group.id} {...scene.work.groups[group.id]} name={group.name} delay={200 + index * 100} />
      ))}
      {EXAMPLE_LEAVES.filter(leaf => leaf.id !== 'refunds').map((leaf, index) => (
        <WorkChip key={leaf.id} {...scene.work.chips[leaf.id]} name={leaf.name} delay={400 + index * 100} />
      ))}
      <StepGate
        at={[VANISHED_STEP]}
        otherwise={
          <Added step={WRITTEN_STEP} box={chipBox(refunds, 'refunds')} corner={9}>
            <WorkChip {...refunds} name='refunds' delay={600} />
          </Added>
        }
      >
        <StruckChip at={refunds} name='refunds' />
      </StepGate>
    </>
  );
};

interface PlanStateTagProps {
  sheet: Box;
}

const PlanStateTag = ({ sheet }: PlanStateTagProps) => {
  const right = sheet.x + sheet.width - SECTION_INSET;
  const baseline = sheet.y + STATE_BASELINE;

  return (
    <>
      {STATES.map(state => {
        const width = textWidth(state.name, STATE_SIZE);
        const box = { x: right - width - 6, y: baseline - 17, width: width + 12, height: 24 };

        return (
          <Part key={state.name} steps={state.steps} until={state.until}>
            <Added step={state.step} box={box} corner={8}>
              <FigureText x={right} y={baseline} kind='note' anchor='end'>
                {state.name}
              </FigureText>
            </Added>
          </Part>
        );
      })}
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { scene, sheet, writtenNote } = layout;
  const growing = ['payments', 'refunds'] as const;
  const refunds = scene.work.chips.refunds;

  return (
    <>
      <SceneBase scene={scene} folder={layout.folder} hasWork={false} />
      <ProjectWork scene={scene} />
      <PlanTree plans={treeOf(scene, TREE_ORDER, FRAMED)} delay={300} />
      {growing.map(id => (
        <Part key={`flight-${id}`} steps={[FLIGHT_STEP]} until={FINISHED_STEP}>
          <Added step={FLIGHT_STEP} box={capsuleOf(scene, id)} corner={15}>
            <PlanTree plans={treeOf(scene, [id], IN_FLIGHT)} />
          </Added>
        </Part>
      ))}
      {growing.map(id => (
        <Added key={`done-${id}`} step={FINISHED_STEP} box={capsuleOf(scene, id)} corner={15}>
          <PlanTree plans={treeOf(scene, [id], FINISHED)} steps={FROM_FINISHED} />
        </Added>
      ))}
      <FolderCard {...layout.folder} name='payments/' delay={100}>
        <FolderRow {...layout.readme} name='README.md' owner='project' delay={250} />
        <FolderRow {...layout.memory} name='MEMORY.md' owner='project' delay={300} />
        <Sheet {...sheet} name='refunds.md' owner='project' delay={350}>
          <PlanSections sheet={sheet} />
          <PlanStateTag sheet={sheet} />
        </Sheet>
      </FolderCard>
      <Flow {...layout.rewrite} owner='project' delay={200} steps={[WRITTEN_STEP]} />
      <Part steps={[VANISHED_STEP]} until={WRITTEN_STEP}>
        <FigureText x={refunds.x + chipWidth('refunds') + NOTE_GAP} y={refunds.y + NOTE_DROP} kind='note'>
          {VANISHED}
        </FigureText>
      </Part>
      <Part steps={[WRITTEN_STEP]}>
        <FigureText {...writtenNote} kind='note' delay={400}>
          {WRITTEN}
        </FigureText>
      </Part>
      <OnArrival actor={AGENT} stop={PLAN_STOP}>
        <ReadSweep {...sheet} corner={20} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={CODE_STOP}>
        <Flash {...chipBox(scene.work.chips.refunds, 'refunds')} corner={9} />
      </OnArrival>
      <Actor id={AGENT} route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const TheLifeOfAPlan = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
