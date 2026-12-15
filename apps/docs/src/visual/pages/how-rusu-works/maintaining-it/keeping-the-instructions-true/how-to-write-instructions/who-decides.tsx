import { cn } from '@rusu/ui/class-names';

import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Call } from '@/figure/drawings/call';
import { Flash, PopCheck, ReadSweep, Toast } from '@/figure/drawings/effects';
import { FileCard, fileWidth } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { HoldsCheck } from '@/figure/drawings/folder-row';
import { Pool } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Wall } from '@/figure/drawings/wall';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { DRAW, FADE, at, drawable } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';

const LABEL =
  'A field where the agent decides, a boundary, and the user beyond it. The boundary names a kind of decision, not a list of cases. The agent comes to a crossroad, such as whether a feature is one module or several, and takes the call itself. It does the same at the next. Then it meets a choice whose right outcome the work itself cannot show. That kind of decision lies across the boundary. The agent parks the question in QUESTIONS.md, which sits on the boundary, holds the question as open and blocks the work. The user answers there, and the question holds. A later agent reads the answer in QUESTIONS.md, and resumes the work from it at the choice, in the direction the user chose.';

const SUMMARY = 'the agent decides by default; one boundary marks what goes to the user';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'came to a crossroad, and took the call itself' },
  { agent: 'a7f2', text: 'came to another, and took that call too' },
  { agent: 'a7f2', text: 'met a choice whose right outcome the work cannot show' },
  { agent: 'a7f2', text: 'parked the question in QUESTIONS.md, and the work waits' },
  { text: 'the user answered the question in QUESTIONS.md' },
  { agent: 'e41b', text: 'read the answer in QUESTIONS.md' },
  { agent: 'e41b', text: 'resumed the work from the answer, at the choice' },
];

const WORKER_STOPS = [0, 1, 2, 3, ABSENT, ABSENT, ABSENT];

const LATER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, 0, 2];

const QUESTIONS = 'QUESTIONS.md';

const CARD_HEIGHT = 44;

const BRANCH = 46;

const KIND_ROWS = ['a kind of decision,', 'not a list of cases'];

type Note = { at: Point; rows: string[]; anchor: 'start' | 'middle' | 'end' };

type Crossroad = { at: Point; taken: 'up' | 'down'; note: Note };

type Layout = {
  width: number;
  height: number;
  fieldCaps: Point;
  crossroads: Crossroad[];
  choice: { at: Point; note: Note; taken: 'up' | 'down'; toast: Point };
  boundary: { at: Point; length: number; isAcross: boolean };
  boundaryCaps: { at: Point; anchor: 'start' | 'end' };
  boundaryNote: Note;
  card: Point;
  cardNote: Note;
  user: Point;
  answer: { from: Point; to: Point; via: Point };
  answerNote: Note;
  toasts: Point[];
  worker: Route;
  later: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

interface NoteRowsProps {
  note: Note;
  kind?: 'note' | 'caps';
  delay: number;
}

const NoteRows = ({ note, kind = 'note', delay }: NoteRowsProps) => (
  <>
    {note.rows.map((row, index) => (
      <FigureText key={row} x={note.at.x} y={note.at.y + index * 20} kind={kind} anchor={note.anchor} delay={delay}>
        {row}
      </FigureText>
    ))}
  </>
);

interface CrossroadMarkProps {
  crossroad: Crossroad;
  isDown: boolean;
  delay: number;
}

const CrossroadMark = ({ crossroad, isDown, delay }: CrossroadMarkProps) => {
  const { x, y } = crossroad.at;
  const ends = isDown
    ? { up: { x: x - BRANCH * 0.75, y: y + BRANCH }, down: { x: x + BRANCH * 0.75, y: y + BRANCH } }
    : { up: { x: x + BRANCH, y: y - BRANCH * 0.75 }, down: { x: x + BRANCH, y: y + BRANCH * 0.75 } };
  const left = crossroad.taken === 'up' ? ends.down : ends.up;
  const taken = crossroad.taken === 'up' ? ends.up : ends.down;

  return (
    <g>
      <path
        d={`M ${x} ${y} L ${left.x} ${left.y}`}
        fill='none'
        strokeWidth='2'
        strokeDasharray='2 6'
        strokeLinecap='round'
        className={cn('stroke-ink/40', FADE)}
        style={at(delay + 200)}
      />
      <path
        d={`M ${x} ${y} L ${taken.x} ${taken.y}`}
        fill='none'
        strokeWidth='10'
        strokeLinecap='round'
        className='stroke-coral/10'
      />
      <path
        d={`M ${x} ${y} L ${taken.x} ${taken.y}`}
        {...drawable}
        fill='none'
        strokeWidth='2.5'
        strokeLinecap='round'
        className={cn('stroke-coral/70', DRAW)}
        style={at(delay + 200)}
      />
      <g className={FADE} style={at(delay)}>
        <circle cx={x} cy={y} r='11' className='fill-ink/6' />
        <circle cx={x} cy={y} r='6' strokeWidth='2' className='fill-surface stroke-ink/55' />
      </g>
    </g>
  );
};

const WIDE_CARD = { x: 600, y: 300 };

const WIDE_DOCK = { x: WIDE_CARD.x - fileWidth(QUESTIONS) / 2 - 26, y: WIDE_CARD.y + CARD_HEIGHT / 2 };

const WIDE: Layout = {
  width: 940,
  height: 440,
  fieldCaps: { x: 36, y: 40 },
  crossroads: [
    {
      at: { x: 120, y: 200 },
      taken: 'up',
      note: { at: { x: 120, y: 160 }, rows: ['one module or several?'], anchor: 'middle' },
    },
    {
      at: { x: 300, y: 150 },
      taken: 'down',
      note: { at: { x: 300, y: 110 }, rows: ['how a folder is restructured'], anchor: 'middle' },
    },
  ],
  choice: {
    at: { x: 500, y: 196 },
    note: { at: { x: 500, y: 150 }, rows: ['two directions', 'that truly diverge'], anchor: 'middle' },
    taken: 'down',
    toast: { x: 556, y: 250 },
  },
  boundary: { at: { x: 600, y: 32 }, length: 370, isAcross: false },
  boundaryCaps: { at: { x: 616, y: 52 }, anchor: 'start' },
  boundaryNote: { at: { x: 616, y: 76 }, rows: KIND_ROWS, anchor: 'start' },
  card: WIDE_CARD,
  cardNote: {
    at: { x: WIDE_CARD.x, y: WIDE_CARD.y + CARD_HEIGHT + 24 },
    rows: ['holds the question, blocks the work'],
    anchor: 'middle',
  },
  user: { x: 836, y: 190 },
  answer: {
    from: { x: 820, y: 214 },
    to: { x: WIDE_CARD.x + fileWidth(QUESTIONS) / 2 + 10, y: WIDE_CARD.y + CARD_HEIGHT / 2 },
    via: { x: 820, y: 322 },
  },
  answerNote: { at: { x: 836, y: 350 }, rows: ['the answer'], anchor: 'middle' },
  toasts: [
    { x: 120, y: 262 },
    { x: 300, y: 222 },
  ],
  worker: {
    from: { x: -60, y: 220 },
    legs: [
      { to: { x: 120, y: 200 }, via: { x: 40, y: 220 } },
      { to: { x: 300, y: 150 }, via: { x: 200, y: 110 } },
      { to: { x: 500, y: 196 }, via: { x: 400, y: 240 } },
      { to: WIDE_DOCK, via: { x: 470, y: 300 } },
    ],
    exit: { x: -60, y: 380 },
    exitVia: { x: 300, y: 400 },
  },
  later: {
    from: { x: -60, y: 400 },
    legs: [
      { to: WIDE_DOCK, via: { x: 260, y: 400 } },
      { to: { x: 500, y: 196 }, via: { x: 430, y: 270 } },
      { to: { x: 546, y: 230 }, via: { x: 520, y: 222 } },
    ],
  },
  pools: [
    { at: { x: 290, y: 220 }, r: 330, colour: 'mint', strength: 1 },
    { at: { x: 820, y: 220 }, r: 190, colour: 'blue', strength: 0.22 },
  ],
};

const TALL_CARD = { x: 236, y: 500 };

const TALL_DOCK = { x: TALL_CARD.x - fileWidth(QUESTIONS) / 2 - 24, y: TALL_CARD.y + CARD_HEIGHT / 2 };

const TALL: Layout = {
  width: 360,
  height: 790,
  fieldCaps: { x: 16, y: 30 },
  crossroads: [
    {
      at: { x: 90, y: 110 },
      taken: 'down',
      note: { at: { x: 116, y: 104 }, rows: ['one module or several?'], anchor: 'start' },
    },
    {
      at: { x: 250, y: 230 },
      taken: 'up',
      note: { at: { x: 226, y: 224 }, rows: ['how a folder', 'is restructured'], anchor: 'end' },
    },
  ],
  choice: {
    at: { x: 110, y: 360 },
    note: { at: { x: 136, y: 354 }, rows: ['two directions', 'that truly diverge'], anchor: 'start' },
    taken: 'up',
    toast: { x: 84, y: 428 },
  },
  boundary: { at: { x: 4, y: 522 }, length: 352, isAcross: true },
  boundaryCaps: { at: { x: 344, y: 424 }, anchor: 'end' },
  boundaryNote: { at: { x: 344, y: 446 }, rows: KIND_ROWS, anchor: 'end' },
  card: TALL_CARD,
  cardNote: { at: { x: 16, y: 560 }, rows: ['holds the question,', 'blocks the work'], anchor: 'start' },
  user: { x: 236, y: 698 },
  answer: {
    from: { x: 236, y: 670 },
    to: { x: TALL_CARD.x, y: TALL_CARD.y + CARD_HEIGHT + 10 },
    via: { x: 300, y: 620 },
  },
  answerNote: { at: { x: 214, y: 626 }, rows: ['the answer'], anchor: 'end' },
  toasts: [
    { x: 90, y: 182 },
    { x: 250, y: 302 },
  ],
  worker: {
    from: { x: 40, y: -50 },
    legs: [
      { to: { x: 90, y: 110 }, via: { x: 40, y: 40 } },
      { to: { x: 250, y: 230 }, via: { x: 250, y: 130 } },
      { to: { x: 110, y: 360 }, via: { x: 230, y: 350 }, tag: 'left' },
      { to: TALL_DOCK, via: { x: 60, y: 440 } },
    ],
    exit: { x: -50, y: 450 },
    exitVia: { x: 60, y: 500 },
  },
  later: {
    from: { x: -50, y: 470 },
    legs: [
      { to: TALL_DOCK, via: { x: 40, y: 510 } },
      { to: { x: 110, y: 360 }, via: { x: 160, y: 420 }, tag: 'left' },
      { to: { x: 76, y: 406 }, via: { x: 84, y: 378 } },
    ],
  },
  pools: [
    { at: { x: 180, y: 230 }, r: 300, colour: 'mint', strength: 1 },
    { at: { x: 236, y: 700 }, r: 150, colour: 'blue', strength: 0.22 },
  ],
};

const drawingOf = (layout: Layout) => {
  const { boundary, card } = layout;
  const cardWidth = fileWidth(QUESTIONS);
  const cardLeft = card.x - cardWidth / 2;
  const badge = { x: cardLeft + cardWidth - 4, y: card.y };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={pool.colour}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <FigureText x={layout.fieldCaps.x} y={layout.fieldCaps.y} kind='caps' className='fill-ink/60' delay={300}>
        the agent decides
      </FigureText>
      {layout.crossroads.map((crossroad, order) => (
        <Part key={crossroad.note.rows.join(' ')} steps={[order + 1]}>
          <CrossroadMark crossroad={crossroad} isDown={boundary.isAcross} delay={400 + order * 150} />
          <NoteRows note={crossroad.note} delay={500 + order * 150} />
        </Part>
      ))}
      <Part steps={[3]}>
        <Call x={layout.choice.at.x} y={layout.choice.at.y} delay={800} />
        <NoteRows note={layout.choice.note} delay={900} />
      </Part>
      <Part steps={[3, 4]}>
        <g transform={boundary.isAcross ? `rotate(-90 ${boundary.at.x} ${boundary.at.y})` : undefined}>
          <Wall x={boundary.at.x} top={boundary.at.y} bottom={boundary.at.y + boundary.length} delay={600} />
        </g>
        <FigureText
          x={layout.boundaryCaps.at.x}
          y={layout.boundaryCaps.at.y}
          kind='caps'
          anchor={layout.boundaryCaps.anchor}
          className='fill-ink/60'
          delay={700}
        >
          one boundary
        </FigureText>
        <NoteRows note={layout.boundaryNote} delay={750} />
      </Part>
      <Part steps={[7]}>
        <CrossroadMark
          crossroad={{ at: layout.choice.at, taken: layout.choice.taken, note: layout.choice.note }}
          isDown={boundary.isAcross}
          delay={0}
        />
      </Part>
      <FileCard x={cardLeft} y={card.y} name={QUESTIONS} owner='project' delay={900} steps={[4, 5, 6]} />
      <Part steps={[4, 5, 6]}>
        <NoteRows note={layout.cardNote} delay={1000} />
        <StepGate from={0} until={6}>
          <Call x={badge.x} y={badge.y} delay={1100} />
        </StepGate>
        <OnStep at={[5]}>
          <PopCheck x={badge.x} y={badge.y} delay={1900} />
        </OnStep>
        <StepGate from={6}>
          <HoldsCheck x={badge.x} y={badge.y} />
        </StepGate>
      </Part>
      <User x={layout.user.x} y={layout.user.y} label='the user' delay={500} steps={[5]} />
      <StepGate from={5}>
        <Part steps={[5]}>
          <Flow {...layout.answer} owner='user' delay={1200} />
          <NoteRows note={layout.answerNote} delay={1300} />
        </Part>
      </StepGate>
      {layout.toasts.map((toast, order) => (
        <OnArrival key={`${toast.x}-${toast.y}`} actor='worker' stop={order}>
          <Toast x={toast.x} y={toast.y} anchor='middle'>
            its own call
          </Toast>
        </OnArrival>
      ))}
      <OnArrival actor='worker' stop={3}>
        <Flash x={cardLeft} y={card.y} width={cardWidth} height={CARD_HEIGHT} />
      </OnArrival>
      <OnArrival actor='later' stop={0}>
        <ReadSweep x={cardLeft} y={card.y} width={cardWidth} height={CARD_HEIGHT} />
      </OnArrival>
      <OnArrival actor='later' stop={2}>
        <Toast x={layout.choice.toast.x} y={layout.choice.toast.y} anchor='middle'>
          the user&apos;s call
        </Toast>
      </OnArrival>
      <Actor id='worker' route={layout.worker} stepStops={WORKER_STOPS} names={['a7f2']} />
      <Actor id='later' route={layout.later} stepStops={LATER_STOPS} restStop={ABSENT} rest='stay' names={['e41b']} />
    </>
  );
};

export const WhoDecides = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
