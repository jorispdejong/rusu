import { Figure } from '@/figure/figure';
import { Track } from '@/figure/flow';
import { Part } from '@/figure/part';
import { PlanTree, edgeOf } from '@/figure/plan-tree';
import { RestCycle } from '@/figure/rest-loop';
import type { FigureStep } from '@/figure/step-rail';
import type { ExamplePlanId } from '@/visual/pages/how-rusu-works/example';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

import {
  FIRST_STEP,
  PlanFolders,
  Pools,
  Project,
  SCENES,
  type Scene,
  ScopeRing,
  Work,
  capsuleOf,
  chipOf,
  codePath,
  grow,
  planOf,
} from './scene';

const LABEL =
  'From the project down to the code. The plan folders hold the tree beside the project, whose own work holds website/ with sign-in and account, and payments/ with refunds. One path runs through the tree. README.md, the root, holds the whole project, and the whole of its own work lights up. payments/, a folder, holds one area, and only payments/ lights up. refunds.md, a plan file, holds the intent and design of one piece, and only refunds lights up. Then a line runs from refunds.md to the code of refunds, the raw implementation. Each level is narrower and more precise. The plan holds the why, which the code cannot show, and the code is the final truth of what the project does.';

const SUMMARY = 'one path runs from the root through a folder and a plan file down to the code, each level narrower';

const STEPS: FigureStep[] = [
  { text: 'README.md holds the whole project' },
  { text: 'payments/ holds one area of it' },
  { text: 'refunds.md holds the intent and design of one piece' },
  { text: 'the code of refunds is the raw implementation, and the final truth' },
];

const ROOT_STEP = 1;
const FOLDER_STEP = 2;
const FILE_STEP = 3;
const CODE_STEP = 4;

const TREE: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

const CAPSULE_CORNER = 15;
const RING_ROOM = 5;
const SCOPE_ROOM = 4;
const REST_TURN_MS = 2400;
const PATH_PERIOD_MS = 4200;
const LANE_ROOM = 16;

const CODE_GAP = 12;
const CODE_WIDTH = 84;
const CODE_INSET = 8;
const CODE_TOP = 5;
const CODE_ROW = 7;
const CODE_BAR = 3;
const CODE_ROWS = [
  { indent: 0, share: 0.85 },
  { indent: 0.14, share: 0.6 },
  { indent: 0.14, share: 0.72 },
  { indent: 0, share: 0.3 },
];

const codeCardOf = (scene: Scene): Box => {
  const chip = chipOf(scene, 'refunds');
  return { x: chip.x - CODE_GAP - CODE_WIDTH, y: chip.y, width: CODE_WIDTH, height: chip.height };
};

interface CodeCardProps {
  box: Box;
}

const CodeCard = ({ box }: CodeCardProps) => {
  const inner = box.width - CODE_INSET * 2;

  return (
    <g
      data-act=''
      className='origin-center [transform-box:fill-box]'
      style={{ animation: 'figure-pop 700ms var(--ease-spring) both' }}
    >
      <rect {...box} rx='8' strokeWidth='1' className='fill-surface stroke-ink/12' />
      {CODE_ROWS.map((row, index) => (
        <rect
          key={index}
          x={box.x + CODE_INSET + row.indent * inner}
          y={box.y + CODE_TOP + index * CODE_ROW}
          width={row.share * inner}
          height={CODE_BAR}
          rx={CODE_BAR / 2}
          className='fill-ink/30'
        />
      ))}
    </g>
  );
};

type Level = { step: number; plan?: ExamplePlanId; scope: Box; corner: number };

const levelsOf = (scene: Scene): Level[] => {
  const chip = chipOf(scene, 'refunds');
  const card = codeCardOf(scene);
  const code = { x: card.x, y: card.y, width: chip.x + chip.width - card.x, height: chip.height };
  return [
    { step: ROOT_STEP, plan: 'root', scope: grow(scene.work, SCOPE_ROOM), corner: 22 },
    { step: FOLDER_STEP, plan: 'payments', scope: grow(scene.groups.payments, SCOPE_ROOM), corner: 16 },
    { step: FILE_STEP, plan: 'refunds', scope: grow(chip, SCOPE_ROOM), corner: 13 },
    { step: CODE_STEP, scope: grow(code, SCOPE_ROOM), corner: 13 },
  ];
};

const heightOf = (scene: Scene): number => Math.max(scene.height, (scene.lanes?.refunds.below ?? 0) + LANE_ROOM);

const drawingOf = (scene: Scene) => {
  const plan = (id: ExamplePlanId) => planOf(scene, id);
  const levels = levelsOf(scene);
  const highlightOf = (level: Level) => (
    <g key={level.step}>
      <ScopeRing box={level.scope} corner={level.corner} />
      {level.plan && (
        <ScopeRing box={grow(capsuleOf(scene, level.plan), RING_ROOM)} corner={CAPSULE_CORNER + RING_ROOM} />
      )}
    </g>
  );

  return (
    <>
      <Pools scene={scene} />
      <Project scene={scene} />
      <PlanFolders scene={scene} />
      <Track d={codePath(scene, 'refunds')} owner='project' comets={1} periodMs={PATH_PERIOD_MS} steps={[CODE_STEP]} />
      <Work scene={scene} />
      <PlanTree plans={TREE.map(plan)} delay={300} steps={[FIRST_STEP]} />
      <Track
        d={edgeOf(plan('root'), plan('payments'))}
        owner='project'
        comets={1}
        periodMs={PATH_PERIOD_MS}
        steps={[FOLDER_STEP]}
      />
      <Track
        d={edgeOf(plan('payments'), plan('refunds'))}
        owner='project'
        comets={1}
        periodMs={PATH_PERIOD_MS}
        steps={[FILE_STEP]}
      />
      <Part steps={[CODE_STEP]}>
        <CodeCard box={codeCardOf(scene)} />
      </Part>
      {levels.map(level => (
        <Part key={level.step} steps={[level.step]} until={level.step + 1}>
          {highlightOf(level)}
        </Part>
      ))}
      <RestCycle everyMs={REST_TURN_MS} items={levels.map(highlightOf)} />
    </>
  );
};

export const ProjectDownToCode = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: SCENES.wide.width, height: heightOf(SCENES.wide), drawing: drawingOf(SCENES.wide) }}
    tall={{ width: SCENES.tall.width, height: heightOf(SCENES.tall), drawing: drawingOf(SCENES.tall) }}
    isNarrated={false}
  />
);
