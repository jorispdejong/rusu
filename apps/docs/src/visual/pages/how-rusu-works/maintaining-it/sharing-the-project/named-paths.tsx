import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { CommandChip } from '@/figure/drawings/command-chip';
import { Commit, type LabelSide } from '@/figure/drawings/history';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { BEAD_AFTER_MS, CarryWork, EditDots, StruckCommand, StruckCommit } from './marks';
import { MAIN_Y, type Scene, SceneBase, TALL_SCENE, WIDE_SCENE } from './scene';

const LABEL =
  'A project with a website, holding sign-in and account, and payments, holding refunds. Its plan folders stand beside it, and its history, main, runs below both. Agent a7f2 works on account and agent 3c9e on refunds, at the same time, in the same project. A plain git commit, faded and struck through, would carry whatever else is staged: account and refunds with their plans would both travel into one struck commit, the work of 3c9e too. a7f2 runs git commit -- account instead, naming its paths, so only account and the plan of account travel into a commit on main. The work of 3c9e stays where it is.';

const SUMMARY = 'each agent commits only the paths it names, so the work of another agent stays where it is';

const STEPS: FigureStep[] = [
  { text: 'the project, its plans, and the history main' },
  { text: 'two agents at once: a7f2 on account, 3c9e on refunds' },
  { text: 'a plain commit would carry whatever is staged, the work of 3c9e too' },
  { agent: 'a7f2', text: 'commits only the paths it names; the work of 3c9e stays' },
];

const WORK_STEP = 2;
const PLAIN_STEP = 3;
const COMMIT_STEP = 4;

const PLAIN_COMMAND = 'git commit';
const NAMED_COMMAND = 'git commit -- account';
const CARRY_STAGGER = 220;
const STRUCK_POPS_AFTER = BEAD_AFTER_MS + CARRY_STAGGER;
const STRUCK_LABEL_GAP = 48;

const WORK_STOP = 0;
const COMMIT_STOP = 1;

const COMMITTER = 'account-agent';
const WORKER = 'refunds-agent';

type Layout = {
  scene: Scene;
  width: number;
  height: number;
  bead: { at: Point; side: LabelSide };
  plain: Point;
  named: Point;
  committer: Route;
  worker: Route;
};

const WIDE: Layout = {
  scene: WIDE_SCENE,
  width: 940,
  height: 352,
  bead: { at: { x: 300, y: MAIN_Y.wide }, side: 'below' },
  plain: { x: 226, y: 35 },
  named: { x: 148, y: 35 },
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
  plain: { x: 176, y: 11 },
  named: { x: 98, y: 11 },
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
    <Part steps={[PLAIN_STEP]} until={COMMIT_STEP}>
      <StruckCommand at={layout.plain} command={PLAIN_COMMAND} />
      <CarryWork scene={layout.scene} leaf='account' bead={layout.bead.at} />
      <CarryWork scene={layout.scene} leaf='refunds' bead={layout.bead.at} delay={CARRY_STAGGER} />
      <g
        data-act=''
        className='origin-center [transform-box:fill-box]'
        style={{ animation: `figure-pop 700ms var(--ease-spring) ${STRUCK_POPS_AFTER}ms both` }}
      >
        <StruckCommit {...layout.bead.at} />
      </g>
      <FigureText
        x={layout.bead.at.x}
        y={layout.bead.at.y + STRUCK_LABEL_GAP}
        kind='mono'
        anchor='middle'
        className='fill-ink/55 line-through'
        delay={STRUCK_POPS_AFTER}
      >
        account, refunds
      </FigureText>
    </Part>
    <Part steps={[COMMIT_STEP]}>
      <CommandChip {...layout.named} command={NAMED_COMMAND} delay={300} />
      <Commit x={layout.bead.at.x} y={layout.bead.at.y} label='account' side={layout.bead.side} delay={BEAD_AFTER_MS} />
      <OnArrival actor={COMMITTER} stop={COMMIT_STOP}>
        <CarryWork scene={layout.scene} leaf='account' bead={layout.bead.at} />
      </OnArrival>
    </Part>
    <Actor
      id={COMMITTER}
      route={layout.committer}
      stepStops={[ABSENT, WORK_STOP, WORK_STOP, COMMIT_STOP]}
      names={['a7f2', 'd36a', '51fa']}
    />
    <Actor
      id={WORKER}
      route={layout.worker}
      stepStops={[ABSENT, WORK_STOP, WORK_STOP, WORK_STOP]}
      rest='stay'
      names={['3c9e']}
    />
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
