import { PopIn } from '@/figure/acts/pop-in';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { CommandChip } from '@/figure/drawings/command-chip';
import { Commit } from '@/figure/drawings/history';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { type AccountScene, TALL_ACCOUNT, WIDE_ACCOUNT } from './account-scene';
import { BEAD_AFTER_MS, CarryWork } from './carry-work';
import { EditDots } from './edit-dots';
import { MAIN_Y } from './scene';
import { SceneBase } from './scene-base';
import { StruckCommand } from './struck-command';
import { StruckCommit } from './struck-commit';

const LABEL =
  'A project. Its code holds a website, with sign-in and account, and payments, with refunds. Its plan folders stand beside the code, inside the project, and its history, main, runs below the project. Agent a7f2 works on account and agent 3c9e on refunds, at the same time, in the same project. A plain git commit, faded and struck through, would carry whatever else is staged: account and refunds with their plans would both travel into one struck commit, the work of 3c9e too. a7f2 runs git commit -- account instead, naming its paths, so only account and the plan of account travel into a commit on main. The work of 3c9e stays where it is.';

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

type Layout = AccountScene & { named: Point; committer: Route };

const WIDE: Layout = {
  ...WIDE_ACCOUNT,
  named: { x: 130, y: 14 },
  committer: {
    from: { x: -40, y: 140 },
    legs: [
      { to: { x: 316, y: 140 }, via: { x: 150, y: 58 } },
      { to: { x: 300, y: MAIN_Y.wide - 36 }, via: { x: 330, y: 208 } },
    ],
    exit: { x: -40, y: MAIN_Y.wide - 26 },
  },
};

const TALL: Layout = {
  ...TALL_ACCOUNT,
  named: { x: 98, y: 7 },
  committer: {
    from: { x: 400, y: 120 },
    legs: [
      { to: { x: 306, y: 120 }, tag: 'below' },
      { to: { x: 110, y: MAIN_Y.tall - 34 }, via: { x: 0, y: 344 }, tag: 'left' },
    ],
    exit: { x: -40, y: MAIN_Y.tall - 34 },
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
      <StruckCommand at={layout.struckCommand} command={PLAIN_COMMAND} />
      <CarryWork scene={layout.scene} leaf='account' bead={layout.bead.at} />
      <CarryWork scene={layout.scene} leaf='refunds' bead={layout.bead.at} delay={CARRY_STAGGER} />
      <PopIn delay={STRUCK_POPS_AFTER}>
        <StruckCommit {...layout.bead.at} />
      </PopIn>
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
