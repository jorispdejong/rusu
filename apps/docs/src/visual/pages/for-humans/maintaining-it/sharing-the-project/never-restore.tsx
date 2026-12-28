import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { Commit } from '@/figure/drawings/history';
import { PlanTree, capsuleBox } from '@/figure/drawings/plan-tree';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { exampleLabel } from '@/visual/pages/for-humans/example';
import { openPlan } from '@/visual/pages/for-humans/parts';

import { type AccountScene, TALL_ACCOUNT, WIDE_ACCOUNT } from './account-scene';
import { PLAN_ABOVE_BEAD } from './carry-work';
import { EditDots } from './edit-dots';
import { MAIN_Y, PROJECT_STEP } from './scene';
import { SceneBase } from './scene-base';
import { StruckCommand } from './struck-command';
import { StruckReturn, type WriteBack } from './struck-return';

const LABEL =
  'A project. Its code holds a website, with sign-in and account, and payments, with refunds. Its plan folders stand beside the code, inside the project, and its history, main, runs below the project and already holds a commit of account. Agent 3c9e works on refunds and has not committed yet. Agent a7f2 never restores the project, because a restore reverts every edit not yet committed under its path, whoever made it, so it would undo the work of 3c9e. The command git restore stands faded and struck through, while the work of 3c9e stays on refunds. a7f2 reads the committed version of the plan of account from the history instead: a copy rises out of the commit of account and is read. A dashed way from that copy back to the plan of account is struck through, because the copy is never written back.';

const SUMMARY = 'no agent restores the project, because a restore undoes work it cannot see';

const STEPS: FigureStep[] = [
  { text: 'the project, its plans, and the history main' },
  { agent: '3c9e', text: 'works on refunds, and has not committed yet' },
  { agent: 'a7f2', text: 'never restores: a restore would undo the work of 3c9e too' },
  { agent: 'a7f2', text: 'reads the committed version, and never writes it back' },
];

const WORK_STEP = 2;
const RESTORE_STEP = 3;

const ACCOUNT_STOP = 0;
const READ_STOP = 1;

const READER = 'reading-agent';
const WORKER = 'refunds-agent';

const READ_MS = 1500;

type Layout = AccountScene & { readAt: Point; back: WriteBack; reader: Route };

const WIDE: Layout = {
  ...WIDE_ACCOUNT,
  readAt: { x: 420, y: 276 },
  back: {
    d: 'M 470 291 C 546 292, 628 274, 640 240',
    end: { x: 640, y: 240 },
    cross: { x: 578, y: 278 },
  },
  reader: {
    from: { x: -40, y: 140 },
    legs: [
      { to: { x: 316, y: 140 }, via: { x: 150, y: 58 } },
      { to: { x: 300, y: MAIN_Y.wide - 36 }, via: { x: 330, y: 208 }, tag: 'left' },
    ],
    exit: { x: -40, y: MAIN_Y.wide - 26 },
  },
};

const TALL: Layout = {
  ...TALL_ACCOUNT,
  readAt: { x: 230, y: 476 },
  back: {
    d: 'M 226 470 C 222 450, 186 444, 180 426',
    end: { x: 180, y: 426 },
    cross: { x: 203, y: 449 },
  },
  reader: {
    from: { x: 400, y: 120 },
    legs: [
      { to: { x: 306, y: 120 }, tag: 'below' },
      { to: { x: 110, y: MAIN_Y.tall - 34 }, via: { x: 0, y: 344 }, tag: 'left' },
    ],
    exit: { x: -40, y: MAIN_Y.tall - 34 },
  },
};

interface ReadCopyProps {
  from: Point;
  to: Point;
  back: WriteBack;
}

const ReadCopy = ({ from, to, back }: ReadCopyProps) => {
  const name = exampleLabel('account');
  const plan = openPlan('account-read', name, to);
  const box = capsuleBox(plan);

  return (
    <>
      <Travel from={from} to={to}>
        <PlanTree plans={[plan]} />
        <ReadSweep {...box} corner={box.height / 2} delay={TRAVEL_MS} />
      </Travel>
      <StruckReturn {...back} delay={TRAVEL_MS + READ_MS} />
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { bead } = layout;

  return (
    <>
      <SceneBase scene={layout.scene} />
      <Commit x={bead.at.x} y={bead.at.y} label='account' side={bead.side} delay={600} steps={[PROJECT_STEP]} />
      <Part steps={[WORK_STEP]}>
        <EditDots scene={layout.scene} leaf='refunds' />
      </Part>
      <Part steps={[RESTORE_STEP]}>
        <StruckCommand at={layout.struckCommand} command='git restore' />
      </Part>
      <OnArrival actor={READER} stop={READ_STOP}>
        <ReadCopy from={{ x: bead.at.x, y: bead.at.y - PLAN_ABOVE_BEAD }} to={layout.readAt} back={layout.back} />
      </OnArrival>
      <Actor id={WORKER} route={layout.worker} stepStops={[ABSENT, 0, 0, 0]} rest='stay' names={['3c9e']} />
      <Actor
        id={READER}
        route={layout.reader}
        stepStops={[ABSENT, ABSENT, ACCOUNT_STOP, READ_STOP]}
        names={['a7f2', 'd36a', '51fa']}
      />
    </>
  );
};

export const NeverRestore = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
