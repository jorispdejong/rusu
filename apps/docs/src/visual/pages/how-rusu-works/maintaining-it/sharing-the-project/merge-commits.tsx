import type { ReactNode } from 'react';

import { Mark } from '@/figure/acts/flip';
import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Ping, PopCheck } from '@/figure/drawings/effects';
import { Commit, HoldsRing, type LabelSide, Landing, Pointer, Rail } from '@/figure/drawings/history';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestRepeat } from '@/figure/player/rest-loop';
import { StepGate } from '@/figure/player/step-gate';
import { markOf } from '@/visual/pages/how-rusu-works/parts';

import { BEAD_AFTER_MS, CarryWork, EditDots, GhostRail, LostLink, StruckCommit } from './marks';
import { MAIN_Y, type Scene, SceneBase, TALL_SCENE, WIDE_SCENE, capsuleOf } from './scene';

const LABEL =
  'A project with a website, holding sign-in and account, and payments, holding refunds. Its plan folders stand beside it, and its history, main, runs below both. Agent 3c9e works on refunds on a branch that leaves main. It commits refunds and its plan on the branch, and stamps last, so the stamp records the commit of refunds. A rebase or a squash would replace those commits with one new commit. The stamp would then point at a commit that no longer exists, and the whole change would read as drift. So 3c9e joins the branch to main with a merge commit instead. Every commit of the branch stays, and the stamp still holds.';

const SUMMARY = 'a branch joins main in a merge commit, so every stamp still points at a commit that exists';

const STEPS: FigureStep[] = [
  { text: 'the project, its plans, and the history main' },
  { agent: '3c9e', text: 'works on refunds, on a branch' },
  { agent: '3c9e', text: 'commits refunds and its plan on the branch' },
  { agent: '3c9e', text: 'stamps last: the stamp records the commit of refunds' },
  { text: 'a rebase or a squash would replace these commits with a new one' },
  { text: 'the stamp would point at a commit that is gone, and all of it reads as drift' },
  { agent: '3c9e', text: 'joins the branch to main with a merge commit instead' },
  { text: 'every commit of the branch stays, and the stamp still holds' },
];

const BRANCH_STEP = 2;
const COMMIT_STEP = 3;
const STAMP_STEP = 4;
const SQUASH_STEP = 5;
const LOST_STEP = 6;
const MERGE_STEP = 7;
const HOLDS_STEP = 8;

const REPLACED = [SQUASH_STEP, LOST_STEP];

const WORK_STOP = 0;
const COMMIT_STOP = 1;
const STAMP_STOP = 2;
const MERGE_STOP = 3;

const AGENT = 'branch-agent';

const TRAVEL_STAGGER = 140;
const SQUASH_POPS_AFTER = TRAVEL_MS + 280;
const TRAVELLER = 8;

type Bead = { at: Point; side: LabelSide };

type Layout = {
  scene: Scene;
  width: number;
  height: number;
  branch: string;
  branchLabel: Point;
  work: Bead;
  stamp: Bead;
  squash: Bead;
  merge: Bead;
  pointer: { from: Point; to: Point; via: Point };
  lost: string;
  route: Route;
};

const BRANCH_Y = { wide: 352, tall: 564 };

const WIDE: Layout = {
  scene: WIDE_SCENE,
  width: 940,
  height: 420,
  branch: `M 120 ${MAIN_Y.wide} C 170 ${MAIN_Y.wide}, 160 ${BRANCH_Y.wide}, 210 ${BRANCH_Y.wide} H 650 C 700 ${BRANCH_Y.wide}, 690 ${MAIN_Y.wide}, 740 ${MAIN_Y.wide}`,
  branchLabel: { x: 214, y: 392 },
  work: { at: { x: 360, y: BRANCH_Y.wide }, side: 'below' },
  stamp: { at: { x: 520, y: BRANCH_Y.wide }, side: 'below' },
  squash: { at: { x: 600, y: MAIN_Y.wide }, side: 'above' },
  merge: { at: { x: 740, y: MAIN_Y.wide }, side: 'above' },
  pointer: { from: { x: 504, y: 334 }, to: { x: 376, y: 334 }, via: { x: 440, y: 306 } },
  lost: 'M 586 296 C 540 328, 420 316, 376 336',
  route: {
    from: { x: -40, y: 158 },
    legs: [
      { to: { x: 237, y: 158 }, via: { x: 100, y: 196 } },
      { to: { x: 330, y: 316 }, via: { x: 300, y: 240 }, tag: 'left' },
      { to: { x: 528, y: 314 }, via: { x: 450, y: 266 } },
      { to: { x: 790, y: 316 }, via: { x: 680, y: 316 } },
    ],
    exit: { x: 980, y: 356 },
  },
};

const TALL: Layout = {
  scene: TALL_SCENE,
  width: 360,
  height: 634,
  branch: `M 46 ${MAIN_Y.tall} C 76 ${MAIN_Y.tall}, 66 ${BRANCH_Y.tall}, 96 ${BRANCH_Y.tall} H 250 C 280 ${BRANCH_Y.tall}, 270 ${MAIN_Y.tall}, 300 ${MAIN_Y.tall}`,
  branchLabel: { x: 20, y: 614 },
  work: { at: { x: 140, y: BRANCH_Y.tall }, side: 'below' },
  stamp: { at: { x: 220, y: BRANCH_Y.tall }, side: 'below' },
  squash: { at: { x: 200, y: MAIN_Y.tall }, side: 'above' },
  merge: { at: { x: 300, y: MAIN_Y.tall }, side: 'above' },
  pointer: { from: { x: 208, y: 546 }, to: { x: 152, y: 546 }, via: { x: 180, y: 524 } },
  lost: 'M 192 492 C 182 522, 162 532, 150 547',
  route: {
    from: { x: 400, y: 132 },
    legs: [
      { to: { x: 227, y: 132 }, tag: 'below' },
      { to: { x: 104, y: 522 }, via: { x: 0, y: 340 }, tag: 'left' },
      { to: { x: 254, y: 524 }, via: { x: 180, y: 494 }, tag: 'right' },
      { to: { x: 322, y: 524 }, tag: 'below' },
    ],
    exit: { x: 400, y: 584 },
  },
};

interface TravellersProps {
  from: Point[];
  to: Point;
}

const Travellers = ({ from, to }: TravellersProps) => (
  <>
    {from.map((start, order) => (
      <Travel key={`${start.x}-${start.y}`} from={start} to={to} delay={order * TRAVEL_STAGGER}>
        <circle cx={to.x} cy={to.y} r={TRAVELLER} className='fill-cyan' />
      </Travel>
    ))}
  </>
);

const PopIn = ({ children }: { children: ReactNode }) => (
  <g
    data-act=''
    className='origin-center [transform-box:fill-box]'
    style={{ animation: `figure-pop 700ms var(--ease-spring) ${SQUASH_POPS_AFTER}ms both` }}
  >
    {children}
  </g>
);

const drawingOf = (layout: Layout) => {
  const { work, stamp, squash, merge } = layout;
  const refunds = markOf(capsuleOf(layout.scene, 'refunds'));
  const landingOf = (stop: number): Point => layout.route.legs[stop]?.to ?? layout.route.from;

  return (
    <>
      <SceneBase scene={layout.scene} />
      <Part steps={[BRANCH_STEP]}>
        <StepGate at={REPLACED} otherwise={<Rail d={layout.branch} comets={1} periodMs={6000} delay={100} />}>
          <GhostRail d={layout.branch} />
        </StepGate>
        <FigureText x={layout.branchLabel.x} y={layout.branchLabel.y} kind='mono' className='fill-ink/60' delay={300}>
          branch
        </FigureText>
      </Part>
      <Part steps={[BRANCH_STEP]} until={COMMIT_STEP}>
        <EditDots scene={layout.scene} leaf='refunds' />
      </Part>
      <Part steps={[COMMIT_STEP]}>
        <StepGate
          at={REPLACED}
          otherwise={<Commit x={work.at.x} y={work.at.y} label='refunds' side={work.side} delay={BEAD_AFTER_MS} />}
        >
          <StruckCommit {...work.at} />
        </StepGate>
        <OnArrival actor={AGENT} stop={COMMIT_STOP}>
          <CarryWork scene={layout.scene} leaf='refunds' bead={work.at} />
        </OnArrival>
      </Part>
      <Part steps={[STAMP_STEP]}>
        <StepGate
          at={REPLACED}
          otherwise={
            <>
              <Commit x={stamp.at.x} y={stamp.at.y} kind='stamp' label='stamp' side={stamp.side} delay={300} />
              <Pointer {...layout.pointer} delay={900} />
            </>
          }
        >
          <StruckCommit {...stamp.at} />
        </StepGate>
        <OnArrival actor={AGENT} stop={STAMP_STOP}>
          <Landing from={landingOf(STAMP_STOP)} to={stamp.at} isStamp />
        </OnArrival>
      </Part>
      <Part steps={REPLACED} until={MERGE_STEP}>
        <Travellers from={[work.at, stamp.at]} to={squash.at} />
        <PopIn>
          <Commit x={squash.at.x} y={squash.at.y} label='squash' side={squash.side} />
        </PopIn>
      </Part>
      <Part steps={[LOST_STEP]} until={MERGE_STEP}>
        <LostLink d={layout.lost} />
        <g
          data-act=''
          className='origin-center [transform-box:fill-box]'
          style={{ animation: 'figure-pop 600ms var(--ease-spring) 500ms both' }}
        >
          <Mark {...refunds} kind='stale' />
        </g>
      </Part>
      <Part steps={[MERGE_STEP]}>
        <Commit x={merge.at.x} y={merge.at.y} kind='merge' label='merge' side={merge.side} delay={300} />
        <OnArrival actor={AGENT} stop={MERGE_STOP}>
          <Landing from={landingOf(MERGE_STOP)} to={merge.at} />
        </OnArrival>
      </Part>
      <HoldsRing x={stamp.at.x} y={stamp.at.y} delay={500} steps={[HOLDS_STEP]} />
      <Part steps={[HOLDS_STEP]}>
        <PopCheck {...refunds} delay={700} />
        <RestRepeat everyMs={5200}>
          <Ping x={stamp.at.x} y={stamp.at.y} r={24} colour='holds' delay={400} />
        </RestRepeat>
      </Part>
      <Actor
        id={AGENT}
        route={layout.route}
        stepStops={[ABSENT, WORK_STOP, COMMIT_STOP, STAMP_STOP, STAMP_STOP, STAMP_STOP, MERGE_STOP, MERGE_STOP]}
        names={['3c9e', '0e8c', 'c2d7']}
      />
    </>
  );
};

export const MergeCommits = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
