import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Call } from '@/figure/drawings/call';
import { Flash, PopCheck, ReadSweep, Toast } from '@/figure/drawings/effects';
import { CARD_CORNER, FileCard, cardBox } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { HoldsCheck } from '@/figure/drawings/holds-check';
import { Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Wall } from '@/figure/drawings/wall';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';

import { CrossroadMark } from './crossroad-mark';
import { type Layout, type Note, QUESTION, TALL, WIDE } from './who-decides-scene';

const LABEL =
  'A field where the agent decides, a boundary, and the user beyond it. The boundary names a kind of decision, not a list of cases. The agent comes to a crossroad, such as whether a feature is one module or several, and takes the call itself. It does the same at the next. Then it meets a choice whose right outcome the work itself cannot show. That kind of decision lies across the boundary. The agent raises the question q-7f3a, which sits on the boundary, holds the question as open and blocks the work. The user answers it, and the question holds. A later agent reads the answer to q-7f3a, and resumes the work from it at the choice, in the direction the user chose.';

const SUMMARY = 'the agent decides by default; one boundary marks what goes to the user';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'came to a crossroad, and took the call itself' },
  { agent: 'a7f2', text: 'came to another, and took that call too' },
  { agent: 'a7f2', text: 'met a choice whose right outcome the work cannot show' },
  { agent: 'a7f2', text: 'raised the question q-7f3a, and the work waits' },
  { text: 'the user answered the question q-7f3a' },
  { agent: 'e41b', text: 'read the answer to q-7f3a' },
  { agent: 'e41b', text: 'resumed the work from the answer, at the choice' },
];

const WORKER_STOPS = [0, 1, 2, 3, ABSENT, ABSENT, ABSENT];

const LATER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, 0, 2];

interface NoteRowsProps {
  note: Note;
  delay: number;
}

const NoteRows = ({ note, delay }: NoteRowsProps) => (
  <>
    {note.rows.map((row, index) => (
      <FigureText key={row} x={note.at.x} y={note.at.y + index * 20} kind='note' anchor={note.anchor} delay={delay}>
        {row}
      </FigureText>
    ))}
  </>
);

const drawingOf = (layout: Layout) => {
  const { boundary, card } = layout;
  const { width } = cardBox(card, QUESTION);
  const question = cardBox({ x: card.x - width / 2, y: card.y }, QUESTION);
  const badge = { x: question.x + question.width - 4, y: question.y };

  return (
    <>
      <Pools pools={layout.pools} />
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
        <CrossroadMark crossroad={layout.choice} isDown={boundary.isAcross} delay={0} />
      </Part>
      <FileCard x={question.x} y={question.y} name={QUESTION} owner='project' delay={900} steps={[4, 5, 6]} />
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
        <Flash {...question} corner={CARD_CORNER} />
      </OnArrival>
      <OnArrival actor='later' stop={0}>
        <ReadSweep {...question} corner={CARD_CORNER} />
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
