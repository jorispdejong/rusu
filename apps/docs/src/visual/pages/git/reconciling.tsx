import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { CommandChip } from '@/figure/command-chip';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Commit, Landing, Rail } from '@/figure/history';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { RestRepeat } from '@/figure/rest-loop';
import type { Route } from '@/figure/route';
import { Sheet, type SheetLine } from '@/figure/sheet';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { TypedLine } from '@/figure/typed-line';

import { COMPATIBLE, CONTRARY, ConflictRows, ReconciledRows, conflictHeight } from './conflict';
import { GhostCommit } from './replaced';

const LABEL =
  'Branch size-limit is merged into main with git merge, and upload.md conflicts: one side retries a failed upload, the other refuses an upload over 50 MB. Agent a7f2 reconciles the merge. It takes either side of the generated coverage.json and writes it again with rusu coverage add. It reads both sides and rewrites upload.md so that both changes hold: uploads up to 50 MB retry 3 times. It commits the merge and stamps last. When the two intents cannot both hold, such as chunks kept on the server to resume and uploads straight to storage, the agent runs git merge --abort and writes the question to QUESTIONS.md for the user, recommending neither.';

const SUMMARY = 'a merge is reconciled into one text that is true with both changes, and stamped again';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'merged size-limit into main with git merge; upload.md conflicts' },
  { agent: 'a7f2', text: 'took either side of coverage.json and wrote it again' },
  { agent: 'a7f2', text: 'read both sides and rewrote upload.md so both changes hold' },
  { agent: 'a7f2', text: 'committed the merge and stamped last' },
  { agent: 'a7f2', text: 'when both intents cannot hold: git merge --abort, and a question for the user' },
];

const ABORT = 5;

const STEP_STOPS = [0, 1, 2, 3, 4];

const NAMES = ['a7f2', '9b05', 'e41b', '0e8c'];

const GENERATED = 'coverage.json';

const QUESTION_LINES: SheetLine[] = [
  { text: 'chunks kept on the server, or uploads straight to storage?', kind: 'rule' },
  { text: 'recommends neither', kind: 'note' },
];

const CARD_HEIGHT = 44;

type Box = { x: number; y: number; width: number };

type Layout = {
  width: number;
  height: number;
  main: string;
  mainLabel: Point;
  lane: string;
  laneLabel: Point;
  merge: Point;
  stamp: Point;
  generated: Point;
  typed: Point;
  plan: Box;
  abortChip: Point;
  abortPlan: Box;
  questions: Box;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 440,
  main: 'M 30 110 H 910',
  mainLabel: { x: 30, y: 140 },
  lane: 'M 30 40 H 130 C 180 40, 170 110, 220 110',
  laneLabel: { x: 30, y: 26 },
  merge: { x: 220, y: 110 },
  stamp: { x: 780, y: 110 },
  generated: { x: 30, y: 190 },
  typed: { x: 34, y: 268 },
  plan: { x: 320, y: 170, width: 460 },
  abortChip: { x: 20, y: 176 },
  abortPlan: { x: 320, y: 170, width: 460 },
  questions: { x: 20, y: 252, width: 262 },
  route: {
    from: { x: -40, y: 300 },
    legs: [
      { to: { x: 240, y: 158 }, via: { x: 120, y: 330 } },
      { to: { x: 246, y: 214 }, via: { x: 280, y: 190 } },
      { to: { x: 290, y: 300 }, via: { x: 240, y: 280 } },
      { to: { x: 780, y: 162 }, via: { x: 740, y: 360 } },
      { to: { x: 246, y: 214 }, via: { x: 520, y: 400 } },
    ],
    exit: { x: 810, y: -40 },
    exitVia: { x: 850, y: 80 },
  },
  pools: [
    { at: { x: 500, y: 260 }, r: 280, colour: 'cyan' },
    { at: { x: 820, y: 140 }, r: 200, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 556,
  main: 'M 20 96 H 340',
  mainLabel: { x: 20, y: 126 },
  lane: 'M 20 34 H 90 C 140 34, 130 96, 180 96',
  laneLabel: { x: 20, y: 20 },
  merge: { x: 180, y: 96 },
  stamp: { x: 304, y: 96 },
  generated: { x: 20, y: 150 },
  typed: { x: 24, y: 222 },
  plan: { x: 12, y: 246, width: 336 },
  abortChip: { x: 96, y: 120 },
  abortPlan: { x: 12, y: 176, width: 336 },
  questions: { x: 12, y: 392, width: 336 },
  route: {
    from: { x: 400, y: 200 },
    legs: [
      { to: { x: 236, y: 140 }, via: { x: 320, y: 190 } },
      { to: { x: 252, y: 196 }, via: { x: 260, y: 170 } },
      { to: { x: 316, y: 224 }, via: { x: 270, y: 236 } },
      { to: { x: 304, y: 144 }, via: { x: 350, y: 190 } },
      { to: { x: 330, y: 138 }, via: { x: 350, y: 150 }, tag: 'above' },
    ],
    exit: { x: 400, y: 120 },
    exitVia: { x: 350, y: 120 },
  },
  pools: [
    { at: { x: 180, y: 330 }, r: 230, colour: 'cyan' },
    { at: { x: 280, y: 110 }, r: 170, colour: 'mint' },
  ],
};

interface OutcomeProps {
  layout: Layout;
}

const Reconciled = ({ layout }: OutcomeProps) => {
  const { plan } = layout;

  return (
    <>
      <Part steps={[1]}>
        <Commit x={layout.merge.x} y={layout.merge.y} kind='merge' delay={200} />
      </Part>
      <Part steps={[2]}>
        <FileCard
          x={layout.generated.x}
          y={layout.generated.y}
          name={GENERATED}
          owner='project'
          state='holds'
          delay={100}
        />
        <TypedLine x={layout.typed.x} y={layout.typed.y} text='$ rusu coverage add' delay={300} />
      </Part>
      <Sheet
        x={plan.x}
        y={plan.y}
        width={plan.width}
        height={conflictHeight()}
        owner='project'
        name='upload.md'
        delay={300}
        steps={[1]}
      >
        <StepGate from={3} otherwise={<ConflictRows box={plan} sides={COMPATIBLE} delay={500} />}>
          <Part steps={[3]}>
            <RestRepeat everyMs={8000}>
              <ReconciledRows box={plan} sides={COMPATIBLE} delay={200} />
            </RestRepeat>
          </Part>
        </StepGate>
      </Sheet>
      <Commit x={layout.stamp.x} y={layout.stamp.y} kind='stamp' label='stamp' side='above' delay={300} steps={[4]} />
    </>
  );
};

const Aborted = ({ layout }: OutcomeProps) => {
  const { abortPlan: plan, questions } = layout;

  return (
    <Part steps={[ABORT]}>
      <GhostCommit x={layout.merge.x} y={layout.merge.y} />
      <CommandChip x={layout.abortChip.x} y={layout.abortChip.y} command='git merge --abort' delay={200} />
      <Sheet x={plan.x} y={plan.y} width={plan.width} height={conflictHeight()} owner='project' name='upload.md'>
        <ConflictRows box={plan} sides={CONTRARY} isPulsing={false} delay={200} />
      </Sheet>
      <Sheet
        x={questions.x}
        y={questions.y}
        width={questions.width}
        owner='project'
        name='QUESTIONS.md'
        lines={QUESTION_LINES}
        delay={600}
      />
      <Call x={questions.x + questions.width - 26} y={questions.y + 25} delay={1100} />
    </Part>
  );
};

const drawingOf = (layout: Layout) => {
  const { plan } = layout;
  const generatedWidth = fileWidth(GENERATED, 'holds');
  const stampStop = layout.route.legs[3]?.to;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} strength={0.7} />
      ))}
      <Rail d={layout.main} comets={2} periodMs={8000} delay={100} />
      <FigureText x={layout.mainLabel.x} y={layout.mainLabel.y} kind='mono' className='fill-ink/60' delay={200}>
        main
      </FigureText>
      <Rail d={layout.lane} comets={1} periodMs={5000} delay={200} />
      <FigureText x={layout.laneLabel.x} y={layout.laneLabel.y} kind='mono' className='fill-ink/60' delay={300}>
        size-limit
      </FigureText>
      <StepGate at={[ABORT]} otherwise={<Reconciled layout={layout} />}>
        <Aborted layout={layout} />
      </StepGate>
      <StepGate
        at={[ABORT]}
        otherwise={
          <OnArrival actor='agent' stop={1}>
            <Flash x={layout.generated.x} y={layout.generated.y} width={generatedWidth} height={CARD_HEIGHT} />
          </OnArrival>
        }
      >
        {null}
      </StepGate>
      <OnArrival actor='agent' stop={2}>
        <ReadSweep x={plan.x} y={plan.y} width={plan.width} height={conflictHeight()} corner={20} />
      </OnArrival>
      {stampStop && (
        <OnArrival actor='agent' stop={3}>
          <Landing from={stampStop} to={layout.stamp} isStamp />
        </OnArrival>
      )}
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const Reconciling = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
