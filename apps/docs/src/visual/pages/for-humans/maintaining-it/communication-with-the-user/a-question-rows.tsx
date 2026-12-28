import { Travel } from '@/figure/acts/travel';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { RestRepeat } from '@/figure/player/rest-loop';
import { Added } from '@/visual/pages/for-humans/added';

import { LINE, type QuestionScene, answerY, idY, placedOf, slotOf, slotTextOf } from './a-question-scene';
import { ANSWER_STEP, ID_STEP, WRITE_STEP } from './a-question-story';
import { viewOptionAt } from './a-question-view';
import { EmptySlot } from './empty-slot';
import { PER_REFUND, QUESTION_ID } from './refund-question';

const STAGGER = 120;

const REPEAT_MS = 6400;

interface RowProps {
  layout: QuestionScene;
}

export const FieldRows = ({ layout }: RowProps) => {
  const keyX = layout.card.x + layout.keyInset;
  const valueX = layout.card.x + layout.valueInset;

  return (
    <>
      {placedOf(layout).map((field, order) => (
        <Part key={field.key} steps={[field.step]}>
          <FigureText x={keyX} y={field.y} kind='mono' className='fill-ink/50' delay={order * STAGGER}>
            {field.key}
          </FigureText>
          {field.lines.map((line, index) => (
            <FigureText
              key={line.text}
              x={valueX}
              y={field.y + index * LINE}
              kind={line.kind}
              delay={order * STAGGER + (index + 1) * 60}
            >
              {line.text}
            </FigureText>
          ))}
        </Part>
      ))}
    </>
  );
};

export const IdRow = ({ layout }: RowProps) => {
  const y = idY(layout);
  const valueX = layout.card.x + layout.valueInset;

  return (
    <>
      <Part steps={[WRITE_STEP]}>
        <FigureText x={layout.card.x + layout.keyInset} y={y} kind='mono' className='fill-ink/50'>
          id
        </FigureText>
      </Part>
      <Part steps={[ID_STEP]}>
        <Added step={ID_STEP} box={{ x: valueX - 8, y: y - 18, width: 76, height: 26 }} corner={8}>
          <FigureText x={valueX} y={y} kind='mono' className='fill-coral font-semibold'>
            {QUESTION_ID}
          </FigureText>
        </Added>
      </Part>
    </>
  );
};

const AnswerText = ({ layout }: RowProps) => (
  <FigureText {...slotTextOf(layout)} className='fill-ink'>
    {PER_REFUND}
  </FigureText>
);

const AnswerTravels = ({ layout }: RowProps) => (
  <Travel from={viewOptionAt(layout.view, 'second')} to={slotTextOf(layout)} delay={500}>
    <AnswerText layout={layout} />
  </Travel>
);

export const AnswerRow = ({ layout }: RowProps) => (
  <Part steps={[WRITE_STEP]}>
    <FigureText x={layout.card.x + layout.keyInset} y={answerY(layout)} kind='mono' className='fill-ink/50'>
      answer
    </FigureText>
    <EmptySlot box={slotOf(layout)} />
    <Part steps={[ANSWER_STEP]}>
      <RestRepeat everyMs={REPEAT_MS}>
        <AnswerTravels layout={layout} />
      </RestRepeat>
    </Part>
  </Part>
);
