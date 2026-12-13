import type { ReactNode } from 'react';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { Flash, Ping, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard } from '@/figure/file-card';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { RestCycle } from '@/figure/rest-loop';
import type { Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { TypedLine } from '@/figure/typed-line';
import { User } from '@/figure/user';

import { Answer, type Said } from './answer';
import { TRIGGER_HEIGHT, TriggerRow } from './trigger-row';

const LABEL =
  'The repository on the left holds Python code, and its FastAPI routes are struck through, gone. The _rusu folder still holds python-fastapi.md with its line in PROJECT.md. An agent finds the convention, looks for FastAPI code in the repository and finds none. It asks the user one question: remove python-fastapi.md and its line, yes or no. On a yes the file and its line are struck. On a no the convention stays as it is.';

const SUMMARY = 'a convention whose part is gone goes, with its line, after a yes';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'found python-fastapi.md in conventions/' },
  { agent: 'a7f2', text: 'looked for FastAPI code in the repository, and found none' },
  { agent: 'a7f2', text: 'asked the user whether to remove it, yes or no' },
  { agent: 'a7f2', text: 'on a yes, removed the file and its line' },
  { agent: 'a7f2', text: 'on a no, it left the convention as it stands' },
];

const STEP_STOPS = [0, 1, 2, 3, 2];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const ASK_STEP = 3;
const YES_STEP = 4;
const NO_STEP = 5;
const TURN_MS = 6000;

const QUESTION = 'Remove python-fastapi.md and its line?';
const OUTCOME: Record<'yes' | 'no', string> = {
  yes: 'yes: the file and its line go',
  no: 'no: the convention stays',
};

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  folder: Box;
  lines: { x: number; width: number; caps: Point; ys: [number, number] };
  files: { x: number; width: number; caps: Point; ys: [number, number] };
  call: Point;
  repository: Box;
  code: Array<{ name: string; at: Point }>;
  gone: Point;
  goneNote: Point;
  question: { x: number; y: number; width: number };
  user: Point;
  answer: Point;
  outcome: Point;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue' }>;
};

const QUESTION_HEIGHT = 76;

const WIDE: Layout = {
  width: 940,
  height: 424,
  folder: { x: 352, y: 20, width: 574, height: 222 },
  lines: { x: 372, width: 252, caps: { x: 378, y: 100 }, ys: [116, 166] },
  files: { x: 644, width: 266, caps: { x: 650, y: 100 }, ys: [116, 166] },
  call: { x: 890, y: 186 },
  repository: { x: 18, y: 20, width: 304, height: 400 },
  code: [
    { name: 'src/main.py', at: { x: 46, y: 86 } },
    { name: 'src/models.py', at: { x: 46, y: 140 } },
    { name: 'src/cli.py', at: { x: 46, y: 194 } },
    { name: 'tests/', at: { x: 46, y: 248 } },
  ],
  gone: { x: 46, y: 316 },
  goneNote: { x: 170, y: 388 },
  question: { x: 352, y: 268, width: 380 },
  user: { x: 820, y: 290 },
  answer: { x: 774, y: 346 },
  outcome: { x: 382, y: 380 },
  route: {
    from: { x: 560, y: 222 },
    legs: [
      { to: { x: 634, y: 186 }, via: { x: 600, y: 220 }, tag: 'above' },
      { to: { x: 256, y: 338 }, via: { x: 440, y: 260 } },
      { to: { x: 760, y: 290 }, via: { x: 540, y: 430 } },
      { to: { x: 634, y: 186 }, via: { x: 720, y: 230 }, tag: 'above' },
    ],
  },
  pools: [
    { at: { x: 170, y: 240 }, r: 260, colour: 'cyan' },
    { at: { x: 640, y: 260 }, r: 300, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 752,
  folder: { x: 4, y: 8, width: 352, height: 296 },
  lines: { x: 16, width: 328, caps: { x: 24, y: 70 }, ys: [84, 128] },
  files: { x: 16, width: 328, caps: { x: 24, y: 196 }, ys: [208, 252] },
  call: { x: 324, y: 272 },
  repository: { x: 4, y: 322, width: 352, height: 228 },
  code: [
    { name: 'src/main.py', at: { x: 20, y: 376 } },
    { name: 'src/models.py', at: { x: 184, y: 376 } },
    { name: 'tests/', at: { x: 20, y: 428 } },
    { name: 'src/cli.py', at: { x: 132, y: 428 } },
  ],
  gone: { x: 20, y: 480 },
  goneNote: { x: 180, y: 540 },
  question: { x: 4, y: 568, width: 352 },
  user: { x: 40, y: 686 },
  answer: { x: 78, y: 670 },
  outcome: { x: 80, y: 730 },
  route: {
    from: { x: 200, y: 292 },
    legs: [
      { to: { x: 290, y: 272 }, via: { x: 250, y: 300 }, tag: 'left' },
      { to: { x: 230, y: 502 }, via: { x: 330, y: 400 } },
      { to: { x: 206, y: 686 }, via: { x: 330, y: 620 } },
      { to: { x: 290, y: 272 }, via: { x: 352, y: 480 }, tag: 'left' },
    ],
  },
  pools: [
    { at: { x: 180, y: 180 }, r: 240, colour: 'mint' },
    { at: { x: 180, y: 520 }, r: 240, colour: 'cyan' },
  ],
};

const FastapiRows = ({ layout, isStruck }: { layout: Layout; isStruck: boolean }) => (
  <>
    <TriggerRow
      x={layout.lines.x}
      y={layout.lines.ys[1]}
      width={layout.lines.width}
      text='when adding a FastAPI route'
      isStruck={isStruck}
      delay={isStruck ? 150 : 480}
    />
    <FolderRow
      x={layout.files.x}
      y={layout.files.ys[1]}
      width={layout.files.width}
      name='python-fastapi.md'
      owner='project'
      state={isStruck ? 'struck' : 'standing'}
      delay={isStruck ? 150 : 560}
    />
  </>
);

interface ResolvedProps {
  layout: Layout;
  said: 'yes' | 'no';
}

const Folded = ({ layout, said }: ResolvedProps) => <FastapiRows layout={layout} isStruck={said === 'yes'} />;

const Spoken = ({ layout, said }: ResolvedProps) => (
  <>
    <Answer x={layout.answer.x} y={layout.answer.y} said={said} />
    <TypedLine
      x={layout.outcome.x}
      y={layout.outcome.y}
      text={OUTCOME[said]}
      size={14}
      look='text'
      delay={500}
      className='fill-ink/70 font-medium'
    />
  </>
);

interface ByAnswerProps {
  layout: Layout;
  view: (props: ResolvedProps) => ReactNode;
  waiting: ReactNode;
}

const ByAnswer = ({ layout, view, waiting }: ByAnswerProps) => (
  <>
    <StepGate at={[1, 2, ASK_STEP]}>{waiting}</StepGate>
    <StepGate at={[YES_STEP]}>{view({ layout, said: 'yes' })}</StepGate>
    <StepGate at={[NO_STEP]}>{view({ layout, said: 'no' })}</StepGate>
    <RestCycle
      everyMs={TURN_MS}
      items={[<g key='yes'>{view({ layout, said: 'yes' })}</g>, <g key='no'>{view({ layout, said: 'no' })}</g>]}
    />
  </>
);

const unanswered = (layout: Layout, said: Said) => <Answer x={layout.answer.x} y={layout.answer.y} said={said} />;

const drawingOf = (layout: Layout) => {
  const { lines, files, repository, question } = layout;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Part steps={[2]}>
        <Place {...repository} name='repository' delay={100} />
        {layout.code.map((file, order) => (
          <FileCard
            key={file.name}
            x={file.at.x}
            y={file.at.y}
            name={file.name}
            owner='project'
            delay={200 + order * 90}
          />
        ))}
        <FileCard
          x={layout.gone.x}
          y={layout.gone.y}
          name='src/api/routes.py'
          owner='project'
          state='struck'
          delay={600}
        />
        <FigureText x={layout.goneNote.x} y={layout.goneNote.y} kind='note' anchor='middle' delay={700}>
          no FastAPI code left
        </FigureText>
      </Part>
      <FolderCard {...layout.folder} name='_rusu/' delay={100} steps={[1]}>
        <FigureText x={lines.caps.x} y={lines.caps.y} kind='path' delay={250}>
          PROJECT.md
        </FigureText>
        <FigureText x={files.caps.x} y={files.caps.y} kind='path' delay={250}>
          conventions/
        </FigureText>
        <TriggerRow x={lines.x} y={lines.ys[0]} width={lines.width} text='when writing Python' delay={320} />
        <FolderRow
          x={files.x}
          y={files.ys[0]}
          width={files.width}
          name='python-best-practices.md'
          owner='project'
          delay={400}
        />
        <ByAnswer layout={layout} view={Folded} waiting={<FastapiRows layout={layout} isStruck={false} />} />
        <StepGate at={[1, 2, ASK_STEP]}>
          <Call x={layout.call.x} y={layout.call.y} delay={700} />
        </StepGate>
      </FolderCard>
      <Part steps={[ASK_STEP]}>
        <Sheet {...question} height={QUESTION_HEIGHT} owner='agent' caps='one question' delay={100}>
          <TypedLine
            x={question.x + 30}
            y={question.y + 56}
            text={QUESTION}
            size={15}
            look='text'
            delay={500}
            className='fill-ink font-semibold'
          />
        </Sheet>
        <User x={layout.user.x} y={layout.user.y} label='the user' delay={200} />
        <ByAnswer layout={layout} view={Spoken} waiting={unanswered(layout, 'unsaid')} />
      </Part>
      <OnArrival actor='agent' stop={0}>
        <ReadSweep x={files.x} y={files.ys[1]} width={files.width} height={ROW_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <ReadSweep
          x={repository.x + 14}
          y={repository.y + 54}
          width={repository.width - 28}
          height={repository.height - 68}
          corner={18}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={2}>
        <Ping x={layout.answer.x + 46} y={layout.answer.y + 16} r={26} colour='holds' />
      </OnArrival>
      <OnArrival actor='agent' stop={3}>
        <Flash x={lines.x} y={lines.ys[1]} width={lines.width} height={TRIGGER_HEIGHT} />
        <Flash x={files.x} y={files.ys[1]} width={files.width} height={ROW_HEIGHT} />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const StackGone = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
