import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { Commit, type LabelSide } from '@/figure/drawings/history';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { exampleLabel } from '@/visual/pages/how-rusu-works/example';
import { capsuleBox, openPlan } from '@/visual/pages/how-rusu-works/parts';

import { EditDots, StruckCommand, StruckReturn } from './marks';
import { MAIN_Y, PROJECT_STEP, type Scene, SceneBase, TALL_SCENE, WIDE_SCENE } from './scene';

const LABEL =
  'A project with a website, holding sign-in and account, and payments, holding refunds. Its plan folders stand beside it, and its history, main, runs below both and already holds a commit of account. Agent 3c9e works on refunds and has not committed yet. Agent a7f2 never restores the project, because a restore reverts every edit not yet committed under its path, whoever made it, so it would undo the work of 3c9e. The command git restore stands faded and struck through, while the work of 3c9e stays on refunds. a7f2 reads the committed version of the plan of account from the history instead: a copy rises out of the commit of account and is read. A dashed way from that copy back to the plan of account is struck through, because the copy is never written back.';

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
const PLAN_ABOVE_BEAD = 15;

type WriteBack = { d: string; end: Point; cross: Point };

type Layout = {
  scene: Scene;
  width: number;
  height: number;
  bead: { at: Point; side: LabelSide };
  restore: Point;
  readAt: Point;
  back: WriteBack;
  reader: Route;
  worker: Route;
};

const WIDE: Layout = {
  scene: WIDE_SCENE,
  width: 940,
  height: 352,
  bead: { at: { x: 300, y: MAIN_Y.wide }, side: 'below' },
  restore: { x: 226, y: 35 },
  readAt: { x: 420, y: 238 },
  back: {
    d: 'M 470 253 C 546 254, 628 236, 640 202',
    end: { x: 640, y: 202 },
    cross: { x: 578, y: 240 },
  },
  reader: {
    from: { x: -40, y: 102 },
    legs: [
      { to: { x: 316, y: 102 }, via: { x: 150, y: 20 } },
      { to: { x: 300, y: MAIN_Y.wide - 36 }, via: { x: 330, y: 170 }, tag: 'left' },
    ],
    exit: { x: -40, y: MAIN_Y.wide - 26 },
  },
  worker: {
    from: { x: -40, y: 158 },
    legs: [{ to: { x: 237, y: 158 }, via: { x: 100, y: 196 }, orbit: { x: 250, y: 158 } }],
  },
};

const TALL: Layout = {
  scene: TALL_SCENE,
  width: 360,
  height: 544,
  bead: { at: { x: 110, y: MAIN_Y.tall }, side: 'below' },
  restore: { x: 176, y: 11 },
  readAt: { x: 230, y: 432 },
  back: {
    d: 'M 226 426 C 222 406, 186 400, 180 382',
    end: { x: 180, y: 382 },
    cross: { x: 203, y: 405 },
  },
  reader: {
    from: { x: 400, y: 76 },
    legs: [
      { to: { x: 306, y: 76 }, tag: 'below' },
      { to: { x: 110, y: MAIN_Y.tall - 34 }, via: { x: 0, y: 300 }, tag: 'left' },
    ],
    exit: { x: -40, y: MAIN_Y.tall - 34 },
  },
  worker: {
    from: { x: 400, y: 132 },
    legs: [{ to: { x: 227, y: 132 }, tag: 'below', orbit: { x: 240, y: 132 } }],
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
        <StruckCommand at={layout.restore} command='git restore' />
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
