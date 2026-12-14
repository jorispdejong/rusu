import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Figure } from '@/figure/figure';
import { Commit, type LabelSide } from '@/figure/history';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';

import { BEAD_AFTER_MS, CarryWork, EditDots } from './marks';
import { MAIN_Y, type Scene, SceneBase, TALL_SCENE, WIDE_SCENE } from './scene';

const LABEL =
  'A project with a website, holding sign-in and account, and payments, holding refunds. Its plan folders stand beside it, and its history, main, runs below both. Agent a7f2 works on account and agent 3c9e on refunds, at the same time, in the same project. a7f2 commits by naming its paths, so only account and the plan of account travel into a commit on main. The work of 3c9e stays where it is. A plain commit would carry whatever else is staged, the work of 3c9e too.';

const SUMMARY = 'each agent commits only the paths it names, so the work of another agent stays where it is';

const STEPS: FigureStep[] = [
  { text: 'the project, its plans, and the history main' },
  { text: 'two agents at once: a7f2 on account, 3c9e on refunds' },
  { agent: 'a7f2', text: 'commits only the paths it names; the work of 3c9e stays' },
];

const WORK_STEP = 2;
const COMMIT_STEP = 3;

const WORK_STOP = 0;
const COMMIT_STOP = 1;

const COMMITTER = 'account-agent';
const WORKER = 'refunds-agent';

type Layout = {
  scene: Scene;
  width: number;
  height: number;
  bead: { at: Point; side: LabelSide };
  committer: Route;
  worker: Route;
};

const WIDE: Layout = {
  scene: WIDE_SCENE,
  width: 940,
  height: 352,
  bead: { at: { x: 300, y: MAIN_Y.wide }, side: 'below' },
  committer: {
    from: { x: -40, y: 102 },
    legs: [
      { to: { x: 316, y: 102 }, via: { x: 150, y: 20 } },
      { to: { x: 300, y: MAIN_Y.wide - 36 }, via: { x: 330, y: 170 } },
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
  committer: {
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

const drawingOf = (layout: Layout) => (
  <>
    <SceneBase scene={layout.scene} />
    <Part steps={[WORK_STEP]} until={COMMIT_STEP}>
      <EditDots scene={layout.scene} leaf='account' />
    </Part>
    <Part steps={[WORK_STEP]}>
      <EditDots scene={layout.scene} leaf='refunds' />
    </Part>
    <Part steps={[COMMIT_STEP]}>
      <Commit x={layout.bead.at.x} y={layout.bead.at.y} label='account' side={layout.bead.side} delay={BEAD_AFTER_MS} />
      <OnArrival actor={COMMITTER} stop={COMMIT_STOP}>
        <CarryWork scene={layout.scene} leaf='account' bead={layout.bead.at} />
      </OnArrival>
    </Part>
    <Actor
      id={COMMITTER}
      route={layout.committer}
      stepStops={[ABSENT, WORK_STOP, COMMIT_STOP]}
      names={['a7f2', 'd36a', '51fa']}
    />
    <Actor id={WORKER} route={layout.worker} stepStops={[ABSENT, WORK_STOP, WORK_STOP]} rest='stay' names={['3c9e']} />
  </>
);

export const NamedPaths = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
